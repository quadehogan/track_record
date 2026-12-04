/**
 * Decorative, endlessly looping background: vinyl records drift in from the
 * right, flip onto a turntable in the centre, spin, flip off and drift away
 * to the left. Pure CSS (see the "Vinyl backdrop" section of globals.css), so
 * it costs nothing on the main thread and renders on the server.
 *
 * Evenly spaced records drift slowly left one slot every 9 bars of the
 * ~110 BPM background track; the platter record spins once per bar, then
 * flips off just before the next one flips on.
 */

// Seven records keep the row evenly filled from +4 to −4 pitches (see the "Vinyl backdrop" section of globals.css).
const RECORD_COUNT = 7;

function Record() {
  return (
    <svg viewBox="0 0 100 100" className="size-full" aria-hidden>
      <circle cx="50" cy="50" r="49" fill="#1a1411" />
      {[44, 39, 34, 29, 24].map((r) => (
        <circle
          key={r}
          cx="50"
          cy="50"
          r={r}
          fill="none"
          stroke="#3a2e27"
          strokeWidth="0.6"
        />
      ))}
      {/* sheen so the spin is visible */}
      <path d="M50 4 A46 46 0 0 1 92 34 L50 50 Z" fill="#ffffff" opacity="0.06" />
      <circle cx="50" cy="50" r="15" fill="var(--primary)" />
      <circle cx="50" cy="50" r="11" fill="none" stroke="#fff4e0" strokeWidth="0.6" opacity="0.6" />
      <circle cx="50" cy="50" r="1.8" fill="var(--background)" />
    </svg>
  );
}

function Turntable() {
  return (
    <svg viewBox="0 0 160 130" className="size-full" aria-hidden>
      <rect x="2" y="2" width="156" height="126" rx="12" fill="#2b1b12" />
      <circle cx="80" cy="65" r="55" fill="#3a2a20" />
      <circle cx="80" cy="65" r="4" fill="#8a6f58" />
      <circle cx="146" cy="114" r="5" fill="#3a2a20" />
    </svg>
  );
}

export function VinylBackdrop() {
  return (
    <div className="vinyl-backdrop" aria-hidden>
      <div className="vinyl-stage">
        <div className="vinyl-turntable">
          <Turntable />
          <div className="vinyl-tonearm" />
        </div>
        {Array.from({ length: RECORD_COUNT }, (_, i) => (
          <div
            key={i}
            className="vinyl-record"
            style={{ "--i": i } as React.CSSProperties}
          >
            <div className="vinyl-record-spin">
              <Record />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
