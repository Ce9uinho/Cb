import { GameData } from "@shared/schema";
import { calculateTotalLevel, formatTime } from "@/lib/game-logic";

interface StatsBarProps {
  gameData: GameData;
}

export default function StatsBar({ gameData }: StatsBarProps) {
  const totalLevel = calculateTotalLevel(gameData.skills);
  const combatLevel = gameData.skills.attack.level;
  const achievementCount = Object.values(gameData.achievements).filter(Boolean).length;
  const totalAchievements = 67; // Total number of achievements

  return (
    <div className="bg-black bg-opacity-30 rounded-lg p-4 mb-6">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 text-center">
        <div className="stat">
          <div className="text-sm opacity-80">Combat Level</div>
          <div className="text-xl font-bold" data-testid="text-combat-level">{combatLevel}</div>
        </div>
        <div className="stat">
          <div className="text-sm opacity-80">Total Level</div>
          <div className="text-xl font-bold" data-testid="text-total-level">{totalLevel}</div>
        </div>
        <div className="stat">
          <div className="text-sm opacity-80">Gold</div>
          <div className="text-xl font-bold text-yellow-400" data-testid="text-gold">
            {gameData.player.gold.toLocaleString()}
          </div>
        </div>
        <div className="stat">
          <div className="text-sm opacity-80">Health</div>
          <div className="text-xl font-bold text-red-400" data-testid="text-health">
            {gameData.player.health}/{gameData.player.maxHealth}
          </div>
        </div>
        <div className="stat">
          <div className="text-sm opacity-80">Total Items</div>
          <div className="text-xl font-bold text-purple-400" data-testid="text-total-items">
            {Object.values(gameData.stats.itemsGathered).reduce((a, b) => a + b, 0)}
          </div>
        </div>
        <div className="stat">
          <div className="text-sm opacity-80">Achievements</div>
          <div className="text-xl font-bold text-green-400" data-testid="text-achievements">
            {achievementCount}/{totalAchievements}
          </div>
        </div>
        <div className="stat">
          <div className="text-sm opacity-80">Play Time</div>
          <div className="text-xl font-bold" data-testid="text-play-time">
            {formatTime(gameData.stats.totalPlayTime)}
          </div>
        </div>
      </div>
    </div>
  );
}
