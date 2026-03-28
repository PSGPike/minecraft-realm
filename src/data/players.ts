export interface Player {
  name: string;
  role?: string;
  color: string;
}

export const players: Player[] = [
  { name: "Parker",  role: "Realm Owner", color: "#3fb950" },
  { name: "Dawson",  color: "#a78bfa" },
  { name: "Maui",    color: "#38bdf8" },
  { name: "Kira",    color: "#fb7185" },
  { name: "Gavin",   color: "#fb923c" },
  { name: "Lily",    color: "#f9a8d4" },
  { name: "Test",    color: "#888888" },
];
