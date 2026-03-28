import { useState } from 'react';
import Players from './pages/Players';
import Map from './pages/Map';
import Enchantments from './pages/Enchantments';

type Tab = 'players' | 'map' | 'enchantments';

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: 'players',      label: 'Players',      icon: '👥' },
  { id: 'map',          label: 'Map',           icon: '🗺️' },
  { id: 'enchantments', label: 'Enchantments',  icon: '✨' },
];

export default function App() {
  const [tab, setTab] = useState<Tab>('players');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header style={{
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-card)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 1rem' }}>
          {/* Title row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 0 10px',
            borderBottom: '1px solid var(--border-subtle)',
          }}>
            <span style={{ fontSize: 22 }}>⛏️</span>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-primary)', letterSpacing: '-0.01em' }}>
                The Realm
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
                Bedrock Edition · 1.21 Tricky Trials
              </div>
            </div>
          </div>

          {/* Nav tabs */}
          <nav style={{ display: 'flex', gap: 2 }}>
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '10px 14px',
                  fontSize: 13,
                  fontWeight: tab === t.id ? 600 : 400,
                  color: tab === t.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  borderBottom: tab === t.id ? '2px solid var(--green)' : '2px solid transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'color 0.15s',
                  marginBottom: -1,
                }}
              >
                <span style={{ fontSize: 14 }}>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      {/* Page content */}
      <main style={{ flex: 1 }}>
        {tab === 'players'      && <Players />}
        {tab === 'map'          && <Map />}
        {tab === 'enchantments' && <Enchantments />}
      </main>

      {/* Footer */}
      <footer style={{
        borderTop: '1px solid var(--border)',
        padding: '12px 1rem',
        textAlign: 'center',
        fontSize: 11,
        color: 'var(--text-muted)',
      }}>
        Private realm · {new Date().getFullYear()}
      </footer>
    </div>
  );
}
