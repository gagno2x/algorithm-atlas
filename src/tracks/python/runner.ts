import { createContext, useContext, useSyncExternalStore } from "react";
import type { HarnessPayload, HarnessResult } from "./harness";
import type { TraceResult } from "./tracer";
import type { WorkerIn, WorkerOut } from "./py.worker";

/**
 * The Python runner seen by the UI. The real one drives Pyodide in a worker;
 * tests inject a fake through <RunnerContext.Provider>.
 */
export type RunnerPhase = "idle" | "download" | "boot" | "ready" | "running" | "error";

export type RunOutcome =
  | ({ kind: "done"; ms: number } & HarnessResult)
  | { kind: "timeout"; ms: number }
  | { kind: "load-error"; message: string };

export interface Runner {
  getPhase(): RunnerPhase;
  subscribe(cb: () => void): () => void;
  /** Start loading Python if it is not loaded yet. Safe to call many times. */
  warm(): void;
  run(payload: HarnessPayload, timeoutMs?: number): Promise<RunOutcome>;
  /** Trace code line by line (code explorer). Optional so test fakes need not implement it. */
  trace?(code: string, limit?: number, timeoutMs?: number): Promise<TraceOutcome>;
}

export type TraceOutcome = ({ kind: "done" } & TraceResult) | { kind: "timeout" } | { kind: "load-error"; message: string };

export const DEFAULT_TIMEOUT_MS = 5000;

class PyodideRunner implements Runner {
  private worker: Worker | null = null;
  private ready: Promise<void> | null = null;
  private phase: RunnerPhase = "idle";
  private listeners = new Set<() => void>();
  private nextId = 1;
  private pending = new Map<number, (m: WorkerOut) => void>();

  getPhase = () => this.phase;

  subscribe = (cb: () => void) => {
    this.listeners.add(cb);
    return () => this.listeners.delete(cb);
  };

  private set(p: RunnerPhase) {
    this.phase = p;
    this.listeners.forEach((l) => l());
  }

  private spawn(): Promise<void> {
    const w = new Worker(new URL("./py.worker.ts", import.meta.url), { type: "module" });
    this.worker = w;
    this.set("download");
    this.ready = new Promise<void>((resolve, reject) => {
      w.onmessage = (e: MessageEvent<WorkerOut>) => {
        const m = e.data;
        if (m.type === "stage") this.set(m.stage);
        else if (m.type === "ready") {
          this.set("ready");
          resolve();
        } else if (m.type === "init-error") {
          this.fail();
          reject(new Error(m.message));
        } else if (m.type === "result" || m.type === "run-error") {
          const cb = this.pending.get(m.id);
          this.pending.delete(m.id);
          cb?.(m);
        }
      };
      w.onerror = (ev) => {
        ev.preventDefault();
        this.fail();
        reject(new Error(ev.message || "worker failed"));
      };
    });
    this.ready.catch(() => undefined);
    w.postMessage({ type: "init" } satisfies WorkerIn);
    return this.ready;
  }

  private fail() {
    this.worker?.terminate();
    this.worker = null;
    this.ready = null;
    this.set("error");
  }

  private ensure(): Promise<void> {
    return this.ready ?? this.spawn();
  }

  warm = () => {
    if (typeof Worker === "undefined") return;
    void this.ensure().catch(() => undefined);
  };

  run = async (payload: HarnessPayload, timeoutMs = DEFAULT_TIMEOUT_MS): Promise<RunOutcome> => {
    if (typeof Worker === "undefined") return { kind: "load-error", message: "Web Workers are not available" };
    try {
      await this.ensure();
    } catch (err) {
      return { kind: "load-error", message: String(err) };
    }
    const w = this.worker!;
    const id = this.nextId++;
    this.set("running");
    const t0 = performance.now();
    return new Promise<RunOutcome>((resolve) => {
      const timer = window.setTimeout(() => {
        // Python cannot be interrupted from outside without cross-origin isolation, so the worker goes.
        this.pending.delete(id);
        w.terminate();
        this.worker = null;
        this.ready = null;
        resolve({ kind: "timeout", ms: performance.now() - t0 });
        this.warm(); // respawn straight away so the next run is ready
      }, timeoutMs);
      this.pending.set(id, (m) => {
        window.clearTimeout(timer);
        this.set("ready");
        const ms = performance.now() - t0;
        if (m.type === "result") resolve({ kind: "done", ms, ...(JSON.parse(m.json) as HarnessResult) });
        else if (m.type === "run-error") resolve({ kind: "load-error", message: m.message });
      });
      w.postMessage({ type: "run", id, payload } satisfies WorkerIn);
    });
  };

  trace = async (code: string, limit = 400, timeoutMs = 6000): Promise<TraceOutcome> => {
    if (typeof Worker === "undefined") return { kind: "load-error", message: "Web Workers are not available" };
    try {
      await this.ensure();
    } catch (err) {
      return { kind: "load-error", message: String(err) };
    }
    const w = this.worker!;
    const id = this.nextId++;
    this.set("running");
    return new Promise<TraceOutcome>((resolve) => {
      const timer = window.setTimeout(() => {
        this.pending.delete(id);
        w.terminate();
        this.worker = null;
        this.ready = null;
        resolve({ kind: "timeout" });
        this.warm();
      }, timeoutMs);
      this.pending.set(id, (m) => {
        window.clearTimeout(timer);
        this.set("ready");
        if (m.type === "result") resolve({ kind: "done", ...(JSON.parse(m.json) as TraceResult) });
        else if (m.type === "run-error") resolve({ kind: "load-error", message: m.message });
      });
      w.postMessage({ type: "trace", id, code, limit } satisfies WorkerIn);
    });
  };
}

let shared: PyodideRunner | null = null;
/** One interpreter for the whole track, created on first use. */
export function getSharedRunner(): Runner {
  return (shared ??= new PyodideRunner());
}

export const RunnerContext = createContext<Runner | null>(null);

export function useRunner(): Runner {
  return useContext(RunnerContext) ?? getSharedRunner();
}

export function useRunnerPhase(r: Runner): RunnerPhase {
  return useSyncExternalStore(r.subscribe, r.getPhase, r.getPhase);
}
