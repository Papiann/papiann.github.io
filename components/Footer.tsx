import { Closing } from "./Closing";

/**
 * Home ends with the full closing call to action (headline, email, profiles, mini game, copyright).
 * Case studies pass `compact` and get the copyright line only.
 */
export function Footer({ compact = false }: { compact?: boolean }) {
  if (!compact) return <Closing />;
  return (
    <footer className="closing closing-compact">
      <div className="wrap">
        <div className="closing-meta">
          <span>© 2026 Rafi Rasendrya Favian</span>
          <span>Designed and built by hand in Jakarta</span>
        </div>
      </div>
    </footer>
  );
}
