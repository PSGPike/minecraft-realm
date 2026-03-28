import { useState, useMemo } from "react";

const enchantments = [
  { name: "Sharpness", items: ["Sword", "Axe"], maxLevel: 5, description: "Increases melee damage dealt to all mobs.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Smite", "Bane of Arthropods"] },
  { name: "Smite", items: ["Sword", "Axe", "Mace"], maxLevel: 5, description: "Increases melee damage dealt to undead mobs.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Sharpness", "Bane of Arthropods", "Density", "Breach"] },
  { name: "Bane of Arthropods", items: ["Sword", "Axe"], maxLevel: 5, description: "Increases damage and applies Slowness to spiders, silverfish, and endermites.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Sharpness", "Smite"] },
  { name: "Looting", items: ["Sword"], maxLevel: 3, description: "Increases the amount and quality of loot dropped by mobs.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Fire Aspect", items: ["Sword"], maxLevel: 2, description: "Sets the target on fire upon hit.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Knockback", items: ["Sword"], maxLevel: 2, description: "Increases the knockback dealt to targets.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Sweeping Edge", items: ["Sword"], maxLevel: 3, description: "Increases the damage of sweep attacks.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Density", items: ["Mace"], maxLevel: 5, description: "Increases damage dealt per block fallen before impact, scaling with fall distance.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Breach", "Smite", "Bane of Arthropods", "Sharpness"] },
  { name: "Breach", items: ["Mace"], maxLevel: 4, description: "Reduces the effectiveness of enemy armor when striking with the mace.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Density", "Smite", "Bane of Arthropods", "Sharpness"] },
  { name: "Wind Burst", items: ["Mace"], maxLevel: 3, description: "Emits a burst of wind on smash attack, launching the attacker upward and resetting fall damage.", obtain: ["Ominous Vault Loot", "Anvil", "Book"], conflicts: [] },
  { name: "Efficiency", items: ["Pickaxe", "Shovel", "Axe", "Hoe", "Shears"], maxLevel: 5, description: "Increases mining and digging speed.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Fortune", items: ["Pickaxe", "Shovel", "Axe", "Hoe"], maxLevel: 3, description: "Increases block drop quantity for certain blocks.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Silk Touch"] },
  { name: "Silk Touch", items: ["Pickaxe", "Shovel", "Axe", "Hoe", "Shears"], maxLevel: 1, description: "Causes blocks to drop themselves instead of their usual items.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Fortune"] },
  { name: "Power", items: ["Bow"], maxLevel: 5, description: "Increases arrow damage.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Punch", items: ["Bow"], maxLevel: 2, description: "Increases arrow knockback.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Flame", items: ["Bow"], maxLevel: 1, description: "Arrows set the target on fire.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Infinity", items: ["Bow"], maxLevel: 1, description: "Shooting consumes no regular arrows.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Mending"] },
  { name: "Protection", items: ["Helmet", "Chestplate", "Leggings", "Boots"], maxLevel: 4, description: "Reduces most types of damage taken.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Fire Protection", "Blast Protection", "Projectile Protection"] },
  { name: "Fire Protection", items: ["Helmet", "Chestplate", "Leggings", "Boots"], maxLevel: 4, description: "Reduces fire damage and burn duration.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Protection", "Blast Protection", "Projectile Protection"] },
  { name: "Blast Protection", items: ["Helmet", "Chestplate", "Leggings", "Boots"], maxLevel: 4, description: "Reduces explosion damage and knockback.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Protection", "Fire Protection", "Projectile Protection"] },
  { name: "Projectile Protection", items: ["Helmet", "Chestplate", "Leggings", "Boots"], maxLevel: 4, description: "Reduces damage from projectiles such as arrows.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Protection", "Fire Protection", "Blast Protection"] },
  { name: "Feather Falling", items: ["Boots"], maxLevel: 4, description: "Reduces fall damage taken.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Thorns", items: ["Helmet", "Chestplate", "Leggings", "Boots"], maxLevel: 3, description: "Deals damage back to attackers when hit.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Depth Strider", items: ["Boots"], maxLevel: 3, description: "Increases movement speed while underwater.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Frost Walker"] },
  { name: "Frost Walker", items: ["Boots"], maxLevel: 2, description: "Turns water into frosted ice when walked over.", obtain: ["Anvil", "Book"], conflicts: ["Depth Strider"] },
  { name: "Soul Speed", items: ["Boots"], maxLevel: 3, description: "Increases movement speed on soul sand and soul soil.", obtain: ["Bartering", "Anvil", "Book"], conflicts: [] },
  { name: "Swift Sneak", items: ["Leggings"], maxLevel: 3, description: "Increases movement speed while sneaking.", obtain: ["Ancient City Loot", "Anvil", "Book"], conflicts: [] },
  { name: "Respiration", items: ["Helmet"], maxLevel: 3, description: "Extends underwater breathing time.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Aqua Affinity", items: ["Helmet"], maxLevel: 1, description: "Increases underwater mining speed to normal.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Mending", items: ["All equipment"], maxLevel: 1, description: "Repairs the item using collected experience orbs.", obtain: ["Anvil", "Book", "Trading"], conflicts: ["Infinity"] },
  { name: "Unbreaking", items: ["All equipment"], maxLevel: 3, description: "Increases item durability by chance to skip durability loss.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Curse of Vanishing", items: ["All equipment"], maxLevel: 1, description: "Item disappears on death instead of being dropped.", obtain: ["Anvil", "Book"], conflicts: [] },
  { name: "Curse of Binding", items: ["Helmet", "Chestplate", "Leggings", "Boots", "Carved Pumpkin", "Elytra", "Player Head"], maxLevel: 1, description: "Item cannot be removed from armor slot except by breaking or death.", obtain: ["Anvil", "Book"], conflicts: [] },
  { name: "Multishot", items: ["Crossbow"], maxLevel: 1, description: "Shoots 3 arrows at once, consuming only 1.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Piercing"] },
  { name: "Piercing", items: ["Crossbow"], maxLevel: 4, description: "Arrows pass through entities, hitting multiple targets.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Multishot"] },
  { name: "Quick Charge", items: ["Crossbow"], maxLevel: 3, description: "Reduces crossbow loading time.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Channeling", items: ["Trident"], maxLevel: 1, description: "Summons lightning when hitting a mob during a thunderstorm.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Riptide"] },
  { name: "Riptide", items: ["Trident"], maxLevel: 3, description: "Launches the player forward when thrown in rain or water.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Channeling", "Loyalty"] },
  { name: "Loyalty", items: ["Trident"], maxLevel: 3, description: "Returns the trident to the player after being thrown.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: ["Riptide"] },
  { name: "Impaling", items: ["Trident"], maxLevel: 5, description: "Increases damage to aquatic mobs.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Luck of the Sea", items: ["Fishing Rod"], maxLevel: 3, description: "Increases chance of catching valuable items while fishing.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
  { name: "Lure", items: ["Fishing Rod"], maxLevel: 3, description: "Decreases time to catch a fish.", obtain: ["Enchanting Table", "Anvil", "Book"], conflicts: [] },
];

const categoryTree: Record<string, string[]> = {
  Tools: ["Sword","Axe","Pickaxe","Shovel","Hoe","Bow","Crossbow","Trident","Mace","Fishing Rod","Shears"],
  Armor: ["Helmet","Chestplate","Leggings","Boots"],
};
const toolOrder = ["Sword","Axe","Mace","Pickaxe","Shovel","Hoe","Shears","Bow","Crossbow","Trident","Fishing Rod","Helmet","Chestplate","Leggings","Boots","All equipment"];

function matchesCat(enc: typeof enchantments[0], group: string | null, sub: string | null) {
  if (!group) return true;
  if (sub === "All equipment") return enc.items.includes("All equipment");
  if (sub) return enc.items.some(i => i === sub || i === "All equipment");
  return enc.items.some(i => categoryTree[group].includes(i) || i === "All equipment");
}

const obtainMeta: Record<string, { color: string; bg: string; label: string }> = {
  "Enchanting Table":  { color: "#7F77DD", bg: "#1a1838", label: "Table"  },
  "Anvil":             { color: "#60a5fa", bg: "#0d1f38", label: "Anvil"  },
  "Book":              { color: "#f59e0b", bg: "#2a1f00", label: "Book"   },
  "Trading":           { color: "#34d399", bg: "#032218", label: "Trade"  },
  "Bartering":         { color: "#f472b6", bg: "#2a0d1a", label: "Barter" },
  "Ancient City Loot": { color: "#94a3b8", bg: "#1a1f2a", label: "Loot"   },
  "Ominous Vault Loot":{ color: "#a78bfa", bg: "#1a1238", label: "Vault"  },
};

function ObtainPill({ source }: { source: string }) {
  const m = obtainMeta[source] || { color: "#888", bg: "#1a1a1a", label: source };
  return <span style={{ fontSize: 11, fontWeight: 500, padding: "3px 9px", borderRadius: 99, background: m.bg, color: m.color, border: `1px solid ${m.color}33` }}>{m.label}</span>;
}

function LevelPips({ max }: { max: number }) {
  return (
    <span style={{ display: "inline-flex", gap: 3, alignItems: "center" }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i < max ? "#F59E0B" : "var(--color-border-tertiary)", display: "inline-block" }} />
      ))}
      <span style={{ fontSize: 11, color: "var(--color-text-tertiary)", marginLeft: 4 }}>lvl {max}</span>
    </span>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "8px 0", borderTop: "0.5px solid var(--color-border-tertiary)" }}>
      <span style={{ fontSize: 11, fontWeight: 500, textTransform: "uppercase" as const, letterSpacing: "0.06em", color: "var(--color-text-tertiary)", minWidth: 72, paddingTop: 2, flexShrink: 0 }}>{label}</span>
      <div style={{ flex: 1, display: "flex", flexWrap: "wrap" as const, gap: 5 }}>{children}</div>
    </div>
  );
}

function ConflictPill({ label }: { label: string }) {
  return <span style={{ fontSize: 12, padding: "2px 9px", borderRadius: 99, background: "#2d0d0d", color: "#f87171" }}>{label}</span>;
}

function EnchantCard({ enc }: { enc: typeof enchantments[0] }) {
  const [open, setOpen] = useState(false);
  const isCurse = enc.name.startsWith("Curse");
  const accentColor = isCurse ? "#f87171" : "#7F77DD";

  return (
    <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: "var(--border-radius-lg)", overflow: "hidden" }}>
      <button onClick={() => setOpen(o => !o)} style={{ width: "100%", display: "flex", alignItems: "center", background: "none", border: "none", cursor: "pointer", padding: 0, textAlign: "left" }}>
        <div style={{ width: 3, alignSelf: "stretch", background: accentColor, flexShrink: 0 }} />
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "13px 16px", gap: 12, flexWrap: "wrap" as const }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" as const, flex: 1, minWidth: 0 }}>
            <span style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)", whiteSpace: "nowrap" as const }}>{enc.name}</span>
            {isCurse && <span style={{ fontSize: 10, fontWeight: 500, background: "#2d0d0d", color: "#f87171", padding: "2px 7px", borderRadius: 99 }}>curse</span>}
            <span style={{ display: "flex", flexWrap: "wrap" as const, gap: 4 }}>
              {enc.items.map(i => <span key={i} style={{ fontSize: 11, padding: "2px 7px", borderRadius: 99, background: "var(--color-background-secondary)", color: "var(--color-text-tertiary)", border: "0.5px solid var(--color-border-tertiary)" }}>{i}</span>)}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
            <LevelPips max={enc.maxLevel} />
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ color: "var(--color-text-tertiary)", transition: "transform 0.2s", transform: open ? "rotate(180deg)" : "rotate(0deg)", flexShrink: 0 }}>
              <path d="M3 6l5 5 5-5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </button>

      {open && (
        <div style={{ borderLeft: `3px solid ${accentColor}`, padding: "4px 18px 16px 18px", borderTop: "0.5px solid var(--color-border-tertiary)" }}>
          <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "12px 0 4px", lineHeight: 1.6 }}>{enc.description}</p>
          {enc.conflicts.length > 0 && (
            <Row label="Conflicts">
              {enc.conflicts.map(c => <ConflictPill key={c} label={c} />)}
            </Row>
          )}
          <Row label="Obtain via">
            {enc.obtain.map(o => <ObtainPill key={o} source={o} />)}
          </Row>
        </div>
      )}
    </div>
  );
}

function Chip({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} style={{ fontSize: 12, padding: "5px 13px", borderRadius: 99, cursor: "pointer", border: active ? "1.5px solid #7F77DD" : "0.5px solid var(--color-border-tertiary)", background: active ? "#1a1838" : "transparent", color: active ? "#a78bfa" : "var(--color-text-secondary)", fontWeight: active ? 500 : 400 }}>
      {label}
    </button>
  );
}

export default function Enchantments() {
  const [search, setSearch] = useState("");
  const [group, setGroup] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("tool");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return enchantments
      .filter(e => matchesCat(e, group, sub) && (!q || e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q)))
      .sort((a, b) => {
        if (sortBy === "alpha") return a.name.localeCompare(b.name);
        const ai = Math.min(...a.items.map(i => { const idx = toolOrder.indexOf(i); return idx === -1 ? 99 : idx; }));
        const bi = Math.min(...b.items.map(i => { const idx = toolOrder.indexOf(i); return idx === -1 ? 99 : idx; }));
        return ai !== bi ? ai - bi : a.name.localeCompare(b.name);
      });
  }, [search, group, sub, sortBy]);

  function selectGroup(g: string) {
    if (group === g) { setGroup(null); setSub(null); } else { setGroup(g); setSub(null); }
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', padding: "2rem 1rem", fontFamily: "var(--font-sans)" }}>
      <h2 style={{ fontSize: 20, fontWeight: 600, marginBottom: 6, color: 'var(--text-primary)' }}>Enchantment Guide</h2>
      <p style={{ fontSize: 13, color: 'var(--text-secondary)', marginBottom: 20 }}>Bedrock Edition 1.21 · Click any enchantment to expand details.</p>

      <div style={{ position: "relative", marginBottom: 14 }}>
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", color: "var(--color-text-tertiary)", pointerEvents: "none" }}>
          <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.3"/>
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
        </svg>
        <input type="text" placeholder="Search enchantments…" value={search} onChange={e => setSearch(e.target.value)} style={{ width: "100%", boxSizing: "border-box" as const, fontSize: 14, paddingLeft: 32 }} />
      </div>

      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" as const, marginBottom: 6 }}>
          <Chip label="All" active={!group} onClick={() => { setGroup(null); setSub(null); }} />
          {Object.keys(categoryTree).map(g => <Chip key={g} label={g} active={group === g} onClick={() => selectGroup(g)} />)}
        </div>
        {group && (
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" as const, paddingLeft: 10, borderLeft: "2px solid #2a2560", marginLeft: 2, marginTop: 4 }}>
            {categoryTree[group].map(s => <Chip key={s} label={s} active={sub === s} onClick={() => setSub(sub === s ? null : s)} />)}
            <Chip label="Universal" active={sub === "All equipment"} onClick={() => setSub(sub === "All equipment" ? null : "All equipment")} />
          </div>
        )}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap" as const, gap: 8 }}>
        <span style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>{filtered.length} enchantment{filtered.length !== 1 ? "s" : ""}</span>
        <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: "var(--color-text-tertiary)", marginRight: 2 }}>Sort</span>
          {[{ label: "By tool", value: "tool" }, { label: "A–Z", value: "alpha" }].map(s => (
            <Chip key={s.value} label={s.label} active={sortBy === s.value} onClick={() => setSortBy(s.value)} />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" as const, gap: 6 }}>
        {filtered.length === 0 && <div style={{ textAlign: "center" as const, padding: "3rem 0", color: "var(--color-text-tertiary)", fontSize: 14 }}>No enchantments found</div>}
        {filtered.map(enc => <EnchantCard key={enc.name} enc={enc} />)}
      </div>
    </div>
  );
}
