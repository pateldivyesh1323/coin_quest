import { useGame } from "../context/GameContext.tsx";
import { LEVEL_THRESHOLDS } from "../types/game.ts";

const TIER_STYLES = {
  bronze: "from-amber-700 to-amber-900 text-amber-100",
  silver: "from-gray-400 to-gray-600 text-white",
  gold: "from-yellow-500 to-amber-600 text-white",
  purple: "from-violet-600 to-purple-800 text-white",
};

export default function XPBar() {
  const { xp, level } = useGame();
  const currentDef = LEVEL_THRESHOLDS.find((l) => l.level === level);
  const nextDef = LEVEL_THRESHOLDS.find((l) => l.level === level + 1);

  const xpForCurrent = currentDef?.xpRequired ?? 0;
  const xpForNext = nextDef?.xpRequired ?? xpForCurrent + 500;
  const xpInCurrentLevel = xp - xpForCurrent;
  const xpNeededForLevel = xpForNext - xpForCurrent;
  const progress = level >= 10 ? 100 : Math.min(100, (xpInCurrentLevel / xpNeededForLevel) * 100);

  const tier = currentDef?.tier ?? "bronze";

  return (
    <div className="flex items-center gap-3 min-w-0 flex-1 max-w-xs">
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold bg-linear-to-br ${TIER_STYLES[tier]}`}
        title={currentDef?.title}
      >
        {level}
      </div>
      <div className="min-w-0 flex-1">
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
          <div
            className="h-full rounded-full bg-amber-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-0.5 truncate text-xs text-gray-500 dark:text-gray-400">
          {level >= 10 ? "Max level" : `${xpInCurrentLevel} / ${xpNeededForLevel} XP`}
        </p>
      </div>
    </div>
  );
}
