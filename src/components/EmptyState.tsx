export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center fade-in">
      <div className="text-6xl mb-4">⚔️</div>
      <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
        Your quest log is empty, adventurer
      </h3>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 max-w-xs">
        Log your first expense to earn XP and begin your journey to become Grand Master of Coin.
      </p>
    </div>
  );
}
