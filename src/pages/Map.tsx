import { useState } from 'react';
import { coordinates, notes, type CoordCategory } from '../data/coordinates';

type Filter = 'all' | CoordCategory;

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all',    label: 'All' },
  { value: 'home',   label: 'Homes' },
  { value: 'poi',    label: 'Points of Interest' },
  { value: 'nether', label: 'Nether' },
];

export default function Map() {
  const [filter, setFilter] = useState<Filter>('all');
  const [copied, setCopied] = useState<string | null>(null);

  const visible = filter === 'all'
    ? coordinates
    : coordinates.filter(c => c.category === filter);

  function copyCoord(name: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopied(name);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 6 }}>Map Coordinates</h2>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>
        Click the copy button to get a ready-to-use <code style={{ fontFamily: 'monospace', fontSize: 12, background: 'var(--bg-raised)', padding: '1px 5px', borderRadius: 4 }}>/tp</code> command.
        Y shown as <code style={{ fontFamily: 'monospace', fontSize: 12, background: 'var(--bg-raised)', padding: '1px 5px', borderRadius: 4 }}>~</code> (current height) where unknown.
      </p>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 20 }}>
        {FILTERS.map(f => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            style={{
              fontSize: 13,
              padding: '6px 14px',
              borderRadius: 99,
              cursor: 'pointer',
              border: filter === f.value ? '1.5px solid #3fb950' : '1px solid var(--border)',
              background: filter === f.value ? '#122a18' : 'transparent',
              color: filter === f.value ? '#3fb950' : 'var(--text-secondary)',
              fontWeight: filter === f.value ? 500 : 400,
              transition: 'all 0.15s',
            }}
          >
            {f.label}
          </button>
        ))}
        <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text-muted)', alignSelf: 'center' }}>
          {visible.length} location{visible.length !== 1 ? 's' : ''}
        </span>
      </div>

      {/* Grid */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
        gap: 10,
        marginBottom: 32,
      }}>
        {visible.map(coord => {
          const tpCmd = coord.y !== undefined
            ? `/tp @s ${coord.x} ${coord.y} ${coord.z}`
            : `/tp @s ${coord.x} ~ ${coord.z}`;
          const isCopied = copied === coord.name;

          return (
            <div
              key={coord.name}
              style={{
                background: 'var(--bg-card)',
                border: `1px solid ${coord.category === 'nether' ? '#5a1a1a' : 'var(--border)'}`,
                borderRadius: 10,
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                gap: 8,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                  <span style={{ fontSize: 20, flexShrink: 0 }}>{coord.icon}</span>
                  <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1.3 }}>
                    {coord.name}
                  </span>
                </div>
                <CategoryBadge category={coord.category} />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <code style={{
                  fontSize: 12,
                  fontFamily: 'monospace',
                  color: 'var(--text-secondary)',
                  background: 'var(--bg-raised)',
                  padding: '4px 8px',
                  borderRadius: 6,
                  letterSpacing: '0.02em',
                }}>
                  {coord.y !== undefined
                    ? `${coord.x}, ${coord.y}, ${coord.z}`
                    : `${coord.x}, ${coord.z}`}
                </code>

                <button
                  onClick={() => copyCoord(coord.name, tpCmd)}
                  style={{
                    background: isCopied ? '#122a18' : 'var(--bg-raised)',
                    border: `1px solid ${isCopied ? '#1e4d28' : 'var(--border)'}`,
                    borderRadius: 6,
                    padding: '5px 10px',
                    cursor: 'pointer',
                    color: isCopied ? '#3fb950' : 'var(--text-secondary)',
                    fontSize: 11,
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    transition: 'all 0.15s',
                    flexShrink: 0,
                  }}
                >
                  {isCopied
                    ? <><CheckIcon /> Copied</>
                    : <><CopyIcon /> /tp</>
                  }
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Notes */}
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        padding: '16px 20px',
      }}>
        <div style={{ fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--text-muted)', marginBottom: 10 }}>
          Notes
        </div>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {notes.map((note, i) => (
            <li key={i} style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.6, display: 'flex', gap: 8 }}>
              <span style={{ color: 'var(--text-muted)', flexShrink: 0 }}>–</span>
              {note}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CategoryBadge({ category }: { category: CoordCategory }) {
  const styles: Record<CoordCategory, { bg: string; color: string; label: string }> = {
    home:   { bg: '#0d2016', color: '#4ade80', label: 'Home' },
    poi:    { bg: '#0d1f2d', color: '#38bdf8', label: 'POI' },
    nether: { bg: '#2d0d0d', color: '#f87171', label: 'Nether' },
  };
  const s = styles[category];
  return (
    <span style={{
      fontSize: 10,
      fontWeight: 500,
      padding: '2px 7px',
      borderRadius: 99,
      background: s.bg,
      color: s.color,
      flexShrink: 0,
      whiteSpace: 'nowrap',
    }}>
      {s.label}
    </span>
  );
}

function CopyIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
      <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 16 16" fill="none">
      <path d="M3 8l4 4 6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
