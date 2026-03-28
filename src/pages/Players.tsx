import { players } from '../data/players';
import { coordinates } from '../data/coordinates';

export default function Players() {
  const homesByPlayer = Object.fromEntries(
    coordinates
      .filter(c => c.category === 'home' && c.player)
      .map(c => [c.player!, c])
  );

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '2rem 1rem' }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 6, color: 'var(--text-primary)' }}>
        Players
      </h2>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 24 }}>
        {players.length} members · Bedrock Edition 1.21
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {players.map(player => {
          const home = homesByPlayer[player.name];
          return (
            <div
              key={player.name}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                padding: '16px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
              }}
            >
              {/* Avatar */}
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 10,
                  background: player.color + '22',
                  border: `2px solid ${player.color}44`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 22,
                  fontWeight: 700,
                  color: player.color,
                  flexShrink: 0,
                  fontFamily: 'monospace',
                }}
              >
                {player.name[0]}
              </div>

              {/* Info */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-primary)' }}>
                    {player.name}
                  </span>
                  {player.role && (
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 500,
                        padding: '2px 8px',
                        borderRadius: 99,
                        background: '#122a18',
                        color: '#3fb950',
                        border: '1px solid #1e4d28',
                      }}
                    >
                      {player.role}
                    </span>
                  )}
                </div>
                {home && (
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 4 }}>
                    🏠 <span style={{ fontFamily: 'monospace', fontSize: 12 }}>
                      X {home.x}, Z {home.z}
                    </span>
                  </div>
                )}
              </div>

              {/* Copy home coords */}
              {home && (
                <CopyButton text={`/tp @s ${home.x} ~ ${home.z}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const copy = () => navigator.clipboard.writeText(text);
  return (
    <button
      onClick={copy}
      title={`Copy: ${text}`}
      style={{
        background: 'var(--bg-raised)',
        border: '1px solid var(--border)',
        borderRadius: 8,
        padding: '6px 10px',
        cursor: 'pointer',
        color: 'var(--text-secondary)',
        fontSize: 12,
        display: 'flex',
        alignItems: 'center',
        gap: 5,
        flexShrink: 0,
        transition: 'color 0.15s, border-color 0.15s',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-primary)';
        (e.currentTarget as HTMLButtonElement).style.borderColor = '#444c56';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.color = 'var(--text-secondary)';
        (e.currentTarget as HTMLButtonElement).style.borderColor = 'var(--border)';
      }}
    >
      <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
        <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
        <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" stroke="currentColor" strokeWidth="1.3"/>
      </svg>
      /tp
    </button>
  );
}
