import {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useCallback,
  useRef,
  type ReactNode,
} from "react";
import { useToast } from "./ToastContext.tsx";
import type { Expense } from "../types/index.ts";
import type { GameState, GameAction } from "../types/game.ts";
import {
  LEVEL_THRESHOLDS,
  ACHIEVEMENTS,
  XP_REWARDS,
} from "../types/game.ts";

interface GameContextValue extends GameState {
  recordExpenseAdded: (expense: Expense, expensesToday: number, totalCount: number) => void;
  recordExpenseDeleted: () => void;
  recordCsvExported: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

const STORAGE_KEY = "coin-quest-game-data";

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

function loadFromStorage(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as GameState;
  } catch {}
  return {
    xp: 0,
    level: 1,
    achievements: [],
    streak: 0,
    lastActiveDate: null,
    totalExpensesLogged: 0,
    categoriesUsed: [],
    hasExportedCsv: false,
  };
}

function xpToLevel(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i].xpRequired) return LEVEL_THRESHOLDS[i].level;
  }
  return 1;
}

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case "ADD_XP": {
      const newXp = state.xp + action.payload;
      const newLevel = xpToLevel(newXp);
      return { ...state, xp: newXp, level: newLevel };
    }
    case "UNLOCK_ACHIEVEMENT":
      if (state.achievements.includes(action.payload)) return state;
      return {
        ...state,
        achievements: [...state.achievements, action.payload],
      };
    case "UPDATE_STREAK":
      return {
        ...state,
        streak: action.payload.streak,
        lastActiveDate: action.payload.lastActiveDate,
      };
    case "LEVEL_UP":
      return { ...state, level: action.payload };
    case "INCREMENT_EXPENSES":
      return { ...state, totalExpensesLogged: state.totalExpensesLogged + 1 };
    case "ADD_CATEGORY":
      if (state.categoriesUsed.includes(action.payload)) return state;
      return {
        ...state,
        categoriesUsed: [...state.categoriesUsed, action.payload],
      };
    case "SET_EXPORTED":
      return { ...state, hasExportedCsv: true };
    case "RESET_FROM_EXPENSES":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

export function GameProvider({ children }: { children: ReactNode }) {
  const { addToast } = useToast();
  const [state, dispatch] = useReducer(gameReducer, loadFromStorage());
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);

  const recordExpenseAdded = useCallback(
    (expense: Expense, expensesToday: number, totalCount: number) => {
      const st = stateRef.current;
      const today = getToday();
      const yesterday = getYesterday();

      dispatch({ type: "INCREMENT_EXPENSES" });
      dispatch({ type: "ADD_CATEGORY", payload: expense.category });

      let streak = st.streak;
      let lastActive = st.lastActiveDate;

      if (!lastActive) {
        streak = 1;
        lastActive = today;
      } else if (lastActive === today) {
      } else if (lastActive === yesterday) {
        streak = st.streak + 1;
        lastActive = today;
      } else {
        streak = 1;
        lastActive = today;
      }

      dispatch({ type: "UPDATE_STREAK", payload: { streak, lastActiveDate: lastActive } });

      let xpGain = XP_REWARDS.ADD_EXPENSE;
      if (expensesToday === 1) xpGain += XP_REWARDS.DAILY_BONUS;
      if (streak === 7) xpGain += XP_REWARDS.STREAK_7;
      if (streak === 30) xpGain += XP_REWARDS.STREAK_30;

      const prevLevel = st.level;
      dispatch({ type: "ADD_XP", payload: xpGain });

      addToast("xp", `+${xpGain} XP — Expense logged!`);

      const newXp = st.xp + xpGain;
      const newLevel = xpToLevel(newXp);

      if (newLevel > prevLevel) {
        const def = LEVEL_THRESHOLDS.find((l) => l.level === newLevel);
        addToast(
          "level_up",
          `LEVEL UP! You are now a ${def?.title ?? "Champion"}!`
        );
      }

      const achievementsToCheck = [
        { id: "first_blood", condition: totalCount === 1 },
        { id: "hat_trick", condition: expensesToday >= 3 },
        { id: "centurion", condition: totalCount >= 100 },
        {
          id: "diverse_investor",
          condition: new Set([...st.categoriesUsed, expense.category]).size >= 9,
        },
        { id: "streak_starter", condition: streak >= 3 },
        { id: "on_fire", condition: streak >= 7 },
        { id: "inferno", condition: streak >= 30 },
        { id: "big_spender", condition: expense.amount > 1000 },
        { id: "penny_pincher", condition: expense.amount > 0 && expense.amount < 1 },
      ];

      for (const { id, condition } of achievementsToCheck) {
        if (condition && !st.achievements.includes(id)) {
          dispatch({ type: "UNLOCK_ACHIEVEMENT", payload: id });
          const ach = ACHIEVEMENTS.find((a) => a.id === id);
          addToast("achievement", `Achievement Unlocked: ${ach?.name ?? id}! +20 XP`);
          dispatch({ type: "ADD_XP", payload: XP_REWARDS.ACHIEVEMENT_BONUS });
        }
      }
    },
    [addToast]
  );

  const recordExpenseDeleted = useCallback(() => {
    const st = stateRef.current;
    dispatch({
      type: "RESET_FROM_EXPENSES",
      payload: { totalExpensesLogged: Math.max(0, st.totalExpensesLogged - 1) },
    });
  }, []);

  const recordCsvExported = useCallback(() => {
    const st = stateRef.current;
    if (st.hasExportedCsv) return;
    dispatch({ type: "SET_EXPORTED" });
    dispatch({ type: "ADD_XP", payload: XP_REWARDS.EXPORT_CSV });
    addToast("xp", `+${XP_REWARDS.EXPORT_CSV} XP — Data exported!`);

    if (!st.achievements.includes("data_wizard")) {
      dispatch({ type: "UNLOCK_ACHIEVEMENT", payload: "data_wizard" });
      addToast("achievement", "Achievement Unlocked: Data Wizard! +20 XP");
      dispatch({ type: "ADD_XP", payload: XP_REWARDS.ACHIEVEMENT_BONUS });
    }
  }, [addToast]);

  const value: GameContextValue = {
    ...state,
    recordExpenseAdded,
    recordExpenseDeleted,
    recordCsvExported,
  };

  return (
    <GameContext.Provider value={value}>{children}</GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return ctx;
}
