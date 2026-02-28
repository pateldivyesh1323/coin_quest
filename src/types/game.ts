export interface GameState {
  xp: number;
  level: number;
  achievements: string[];
  streak: number;
  lastActiveDate: string | null;
  totalExpensesLogged: number;
  categoriesUsed: string[];
  hasExportedCsv: boolean;
}

export type GameAction =
  | { type: "ADD_XP"; payload: number }
  | { type: "UNLOCK_ACHIEVEMENT"; payload: string }
  | { type: "UPDATE_STREAK"; payload: { streak: number; lastActiveDate: string } }
  | { type: "LEVEL_UP"; payload: number }
  | { type: "INCREMENT_EXPENSES" }
  | { type: "ADD_CATEGORY"; payload: string }
  | { type: "SET_EXPORTED" }
  | { type: "RESET_FROM_EXPENSES"; payload: Partial<GameState> };

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface LevelDef {
  level: number;
  title: string;
  xpRequired: number;
  tier: "bronze" | "silver" | "gold" | "purple";
}

export const LEVEL_THRESHOLDS: LevelDef[] = [
  { level: 1, title: "Coin Counter", xpRequired: 0, tier: "bronze" },
  { level: 2, title: "Apprentice Ledger", xpRequired: 50, tier: "bronze" },
  { level: 3, title: "Budget Squire", xpRequired: 150, tier: "bronze" },
  { level: 4, title: "Savings Knight", xpRequired: 300, tier: "silver" },
  { level: 5, title: "Treasury Guardian", xpRequired: 500, tier: "silver" },
  { level: 6, title: "Gold Strategist", xpRequired: 750, tier: "silver" },
  { level: 7, title: "Wealth Wizard", xpRequired: 1100, tier: "gold" },
  { level: 8, title: "Finance Sage", xpRequired: 1500, tier: "gold" },
  { level: 9, title: "Legendary Treasurer", xpRequired: 2000, tier: "gold" },
  { level: 10, title: "Grand Master of Coin", xpRequired: 2750, tier: "purple" },
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first_blood", name: "First Blood", description: "Log your first expense", icon: "⚔️" },
  { id: "hat_trick", name: "Hat Trick", description: "Log 3 expenses in one day", icon: "🎩" },
  { id: "centurion", name: "Centurion", description: "Log 100 total expenses", icon: "💯" },
  { id: "diverse_investor", name: "Diverse Investor", description: "Use all 9 categories", icon: "🌈" },
  { id: "streak_starter", name: "Streak Starter", description: "3-day logging streak", icon: "🔥" },
  { id: "on_fire", name: "On Fire", description: "7-day logging streak", icon: "🔥" },
  { id: "inferno", name: "Inferno", description: "30-day logging streak", icon: "🔥" },
  { id: "big_spender", name: "Big Spender", description: "Log an expense over $1000", icon: "💰" },
  { id: "penny_pincher", name: "Penny Pincher", description: "Log an expense under $1", icon: "🪙" },
  { id: "data_wizard", name: "Data Wizard", description: "Export expenses to CSV", icon: "📜" },
];

export const XP_REWARDS = {
  ADD_EXPENSE: 10,
  DAILY_BONUS: 5,
  STREAK_7: 25,
  STREAK_30: 100,
  ACHIEVEMENT_BONUS: 20,
  EXPORT_CSV: 15,
} as const;
