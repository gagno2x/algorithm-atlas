/**
 * Pyodide in a module worker. Loaded from the CDN the first time the main thread asks,
 * so neither Pyodide nor this worker touches the initial bundle.
 */
import { HARNESS_PY, type HarnessPayload } from "./harness";

const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.28.3/full/pyodide.mjs";

interface PyProxyFn {
  (arg: string): string;
  destroy?: () => void;
}
interface PyodideLike {
  runPython(code: string): unknown;
  globals: { get(name: string): PyProxyFn };
}

export type WorkerIn = { type: "init" } | { type: "run"; id: number; payload: HarnessPayload };
export type WorkerOut =
  | { type: "stage"; stage: "download" | "boot" }
  | { type: "ready" }
  | { type: "init-error"; message: string }
  | { type: "result"; id: number; json: string }
  | { type: "run-error"; id: number; message: string };

const ctx = self as unknown as { postMessage(m: WorkerOut): void; onmessage: ((e: MessageEvent<WorkerIn>) => void) | null };
const post = (m: WorkerOut) => ctx.postMessage(m);

let booting: Promise<PyodideLike> | null = null;

async function boot(): Promise<PyodideLike> {
  post({ type: "stage", stage: "download" });
  const mod = (await import(/* @vite-ignore */ PYODIDE_URL)) as { loadPyodide: () => Promise<PyodideLike> };
  post({ type: "stage", stage: "boot" });
  const py = await mod.loadPyodide();
  py.runPython(HARNESS_PY);
  return py;
}

function ensure(): Promise<PyodideLike> {
  if (!booting) {
    booting = boot();
    booting.catch(() => {
      booting = null;
    });
  }
  return booting;
}

ctx.onmessage = async (e: MessageEvent<WorkerIn>) => {
  const msg = e.data;
  if (msg.type === "init") {
    try {
      await ensure();
      post({ type: "ready" });
    } catch (err) {
      post({ type: "init-error", message: String(err) });
    }
    return;
  }
  if (msg.type === "run") {
    try {
      const py = await ensure();
      const fn = py.globals.get("__atlas_run");
      const json = fn(JSON.stringify(msg.payload));
      fn.destroy?.();
      post({ type: "result", id: msg.id, json });
    } catch (err) {
      post({ type: "run-error", id: msg.id, message: String(err) });
    }
  }
};
