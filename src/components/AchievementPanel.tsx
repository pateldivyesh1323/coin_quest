import { useState } from "react";
import { ChevronDownIcon } from "lucide-react";
import { useGame } from "../context/GameContext.tsx";
import { ACHIEVEMENTS } from "../types/game.ts";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AchievementPanel() {
  const { achievements } = useGame();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Card>
      <Button
        variant="ghost"
        className="w-full h-auto p-4 justify-between hover:bg-accent/50"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-semibold">Achievements</span>
        <span className="text-sm text-amber-600 dark:text-amber-400 font-medium">
          {achievements.length} / {ACHIEVEMENTS.length}
        </span>
        <ChevronDownIcon
          className={`size-5 text-muted-foreground transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </Button>
      {isOpen && (
        <CardContent className="pt-0">
          <div className="grid grid-cols-5 gap-3">
            {ACHIEVEMENTS.map((ach) => {
              const unlocked = achievements.includes(ach.id);
              return (
                <div
                  key={ach.id}
                  className={`flex flex-col items-center gap-1 rounded-lg p-2 transition-all ${
                    unlocked ? "bg-amber-500/10" : "bg-muted/50 opacity-60"
                  }`}
                  title={`${ach.name}: ${ach.description}`}
                >
                  <span
                    className={`text-2xl ${unlocked ? "" : "grayscale opacity-70"}`}
                  >
                    {ach.icon}
                  </span>
                  <span
                    className={`text-xs font-medium text-center truncate w-full ${
                      unlocked ? "text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {ach.name}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      )}
    </Card>
  );
}
