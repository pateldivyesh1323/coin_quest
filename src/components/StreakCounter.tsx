import { useGame } from "../context/GameContext.tsx";

export default function StreakCounter() {
  const { streak } = useGame();

  if (streak === 0) return null;

  return (
    <div
      className="flex items-center gap-1.5 rounded-lg bg-orange-100 dark:bg-orange-900/40 px-2 py-1 text-sm font-medium text-orange-800 dark:text-orange-200"
      title={`${streak}-day logging streak`}
    >
      <span className="text-base" aria-hidden>
        🔥
      </span>
      <span>{streak}d</span>
    </div>
  );
}
