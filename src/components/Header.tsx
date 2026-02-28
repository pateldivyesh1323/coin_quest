import { DownloadIcon, MoonIcon, SunIcon } from "lucide-react";
import XPBar from "./XPBar.tsx";
import StreakCounter from "./StreakCounter.tsx";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onExportCsv: () => void;
}

export default function Header({
  theme,
  onToggleTheme,
  onExportCsv,
}: HeaderProps) {
  return (
    <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <span className="text-2xl">⚔️</span>
            <h1 className="text-xl font-bold tracking-tight">Coin Quest</h1>
          </div>

          <div className="hidden sm:flex flex-1 justify-center min-w-0">
            <XPBar />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <StreakCounter />
            <Button
              variant="ghost"
              size="sm"
              onClick={onExportCsv}
              title="Export to CSV"
              className="gap-1.5"
            >
              <DownloadIcon className="size-4" />
              <span className="hidden sm:inline">Export</span>
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleTheme}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? (
                <MoonIcon className="size-5" />
              ) : (
                <SunIcon className="size-5" />
              )}
            </Button>
          </div>
        </div>
        <div className="sm:hidden pb-2">
          <XPBar />
        </div>
      </div>
    </header>
  );
}
