import { GameData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { achievements } from "@/lib/game-data";
import { useState } from "react";

interface AchievementsTabProps {
  gameData: GameData;
  updateGameData: (data: Partial<GameData>) => void;
}

export default function AchievementsTab({ gameData }: AchievementsTabProps) {
  const [filter, setFilter] = useState("all");
  
  const achievementList = Object.entries(achievements);
  const completedCount = achievementList.filter(([id]) => gameData.achievements[id]).length;
  const totalCount = achievementList.length;
  const completionPercent = (completedCount / totalCount) * 100;

  const filteredAchievements = achievementList.filter(([, achievement]) => 
    filter === "all" || achievement.category === filter
  );

  const getAchievementProgress = (achievement: any) => {
    // This would be calculated based on current game state
    return 0; // Placeholder
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-3xl font-bold mb-4">🏆 Achievements</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-black bg-opacity-20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-green-400" data-testid="text-achievements-completed">
              {completedCount}
            </div>
            <div className="text-sm opacity-80">Completed</div>
          </div>
          <div className="bg-black bg-opacity-20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-yellow-400" data-testid="text-achievements-total">
              {totalCount}
            </div>
            <div className="text-sm opacity-80">Total</div>
          </div>
          <div className="bg-black bg-opacity-20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-blue-400" data-testid="text-achievement-points">
              {gameData.stats.achievementPoints}
            </div>
            <div className="text-sm opacity-80">Achievement Points</div>
          </div>
          <div className="bg-black bg-opacity-20 rounded-lg p-4 text-center">
            <div className="text-2xl font-bold text-purple-400" data-testid="text-completion-percent">
              {completionPercent.toFixed(1)}%
            </div>
            <div className="text-sm opacity-80">Completion</div>
          </div>
        </div>
      </div>

      {/* Achievement Categories */}
      <div className="flex flex-wrap gap-2 mb-6">
        {["all", "skills", "combat", "progression", "special"].map((category) => (
          <Button
            key={category}
            onClick={() => setFilter(category)}
            className={`px-4 py-2 rounded-lg ${
              filter === category 
                ? "bg-white bg-opacity-20 font-bold" 
                : "bg-white bg-opacity-10"
            }`}
            data-testid={`filter-${category}`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredAchievements.map(([id, achievement]) => {
          const isCompleted = gameData.achievements[id];
          const progress = getAchievementProgress(achievement);
          const isInProgress = progress > 0 && !isCompleted;

          return (
            <div
              key={id}
              className={`
                rounded-lg p-4 border-2 transition-all
                ${isCompleted 
                  ? "bg-green-900 bg-opacity-30 border-green-500" 
                  : isInProgress
                    ? "bg-white bg-opacity-10 border-yellow-500"
                    : "bg-white bg-opacity-5 border-gray-500 opacity-50"
                }
              `}
              data-testid={`achievement-${id}`}
            >
              <div className="flex items-center mb-3">
                <span className="text-3xl mr-3">{achievement.icon}</span>
                <div>
                  <div className={`font-bold ${isCompleted ? 'text-green-400' : isInProgress ? 'text-yellow-400' : ''}`}>
                    {achievement.name}
                  </div>
                  <div className="text-sm opacity-80">{achievement.description}</div>
                </div>
              </div>
              
              {isCompleted && (
                <div className="text-xs text-green-400 font-bold">✓ COMPLETED</div>
              )}
              
              {isInProgress && (
                <>
                  <div className="bg-black bg-opacity-30 rounded-lg h-2 overflow-hidden mb-2">
                    <div 
                      className="bg-yellow-500 h-full transition-all" 
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="text-xs text-yellow-400">
                    {progress}% Progress
                  </div>
                </>
              )}
              
              {!isCompleted && !isInProgress && (
                <div className="text-xs text-gray-400">🔒 LOCKED</div>
              )}
              
              <div className="text-xs opacity-80 mt-2">
                Reward: +{achievement.points} Achievement Points
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
