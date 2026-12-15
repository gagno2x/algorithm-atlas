import { Component, type ReactNode } from "react";
import { useI18n } from "../i18n/I18n";
import { SITE } from "../i18n/site";

/** Shown while a section's code downloads: never an empty screen. */
export function PageLoading() {
  const { lang } = useI18n();
  return (
    <div className="page-state" role="status" aria-live="polite">
      <span className="page-spinner" aria-hidden />
      <span>{SITE[lang].loading}</span>
    </div>
  );
}

function LoadFailed() {
  const { lang } = useI18n();
  const s = SITE[lang];
  return (
    <div className="page-state" role="alert">
      <p>{s.loadFailed}</p>
      {/* A failed lazy import stays failed for this page load, so a reload is the honest retry. */}
      <button type="button" className="btn btn-launch" onClick={() => window.location.reload()}>
        {s.retry}
      </button>
    </div>
  );
}

/** Catches a section that failed to load (offline, a stale deploy) and offers a retry instead of a blank page. */
export class PageBoundary extends Component<{ children: ReactNode; resetKey: string }, { failed: boolean; key: string }> {
  state = { failed: false, key: this.props.resetKey };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  static getDerivedStateFromProps(p: { resetKey: string }, s: { failed: boolean; key: string }) {
    return p.resetKey !== s.key ? { failed: false, key: p.resetKey } : null;
  }
  render() {
    return this.state.failed ? <LoadFailed /> : this.props.children;
  }
}
