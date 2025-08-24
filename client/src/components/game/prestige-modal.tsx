import { GameData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { calculateTotalLevel } from "@/lib/game-logic";

interface PrestigeModalProps {
  gameData: GameData;
  updateGameData: (data: Partial<GameData>) => void;
  onClose: () => void;
}

export default function PrestigeModal({ gameData, updateGameData, onClose }: PrestigeModalProps) {
  const totalLevel = calculateTotalLevel(gameData.skills);
  const pointsAvailable = Math.floor(totalLevel / 10); // 1 prestige point per 10 total levels

  const confirmPrestige = () => {
    // Reset all skills and player progress but keep prestige bonuses
    const resetGameData = {
      skills: {
        woodcutting: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
        fishing: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
        mining: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
        cooking: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
        smithing: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
        magic: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
        farming: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
        attack: { level: 1, xp: 0, currentActivity: null, activityStartTime: null, activityDuration: 0, mastery: {} },
      },
      player: {
        health: 100,
        maxHealth: 100,
        attack: 5,
        defense: 5,
        gold: 0,
      },
      inventory: {},
      equipment: {
        weapon: null,
        shield: null,
        armor: null,
        helmet: null,
        boots: null,
        ring: null,
      },
      achievements: {},
      combat: {
        currentEnemy: null,
        enemyHealth: 0,
        combatActive: false,
        combatStartTime: null,
      },
      prestige: {
        ...gameData.prestige,
        level: gameData.prestige.level + 1,
        points: gameData.prestige.points + pointsAvailable,
        totalResets: gameData.prestige.totalResets + 1,
      },
      stats: {
        ...gameData.stats,
        itemsGathered: {},
        enemiesDefeated: {},
      },
      settings: gameData.settings,
    };

    updateGameData(resetGameData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-game-gradient rounded-lg p-8 max-w-md w-full mx-4 border-2 border-purple-500">
        <h2 className="text-2xl font-bold mb-4 text-center">👑 Prestige System</h2>
        <div className="mb-6">
          <p className="text-sm mb-4">
            Prestiging will reset all your progress but grant you permanent bonuses!
          </p>
          
          <div className="bg-black bg-opacity-20 rounded-lg p-4 mb-4">
            <h3 className="font-bold mb-2">Current Progress:</h3>
            <div className="text-sm space-y-1">
              <div>
                Total Level: <span className="text-yellow-400" data-testid="text-prestige-total-level">
                  {totalLevel}
                </span>
              </div>
              <div>
                Prestige Points Available: <span className="text-purple-400" data-testid="text-prestige-points-available">
                  {pointsAvailable}
                </span>
              </div>
              <div>
                Current Prestige Level: <span className="text-blue-400">
                  {gameData.prestige.level}
                </span>
              </div>
            </div>
          </div>
          
          <div className="bg-black bg-opacity-20 rounded-lg p-4 mb-4">
            <h3 className="font-bold mb-2">Prestige Bonuses:</h3>
            <div className="text-sm space-y-1">
              <div>+2% XP gain per point</div>
              <div>+1% Gold gain per point</div>
              <div>+0.5% faster activities per point</div>
            </div>
          </div>

          {pointsAvailable < 1 && (
            <div className="bg-red-900 bg-opacity-30 border border-red-500 rounded-lg p-3 mb-4">
              <div className="text-sm text-red-300">
                You need at least 10 total levels to prestige.
              </div>
            </div>
          )}
        </div>
        
        <div className="flex gap-4">
          <Button
            onClick={confirmPrestige}
            disabled={pointsAvailable < 1}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg flex-1 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-confirm-prestige"
          >
            Prestige Now
          </Button>
          <Button
            onClick={onClose}
            className="bg-gray-600 hover:bg-gray-700 px-4 py-2 rounded-lg flex-1 transition-colors"
            data-testid="button-cancel-prestige"
          >
            Cancel
          </Button>
        </div>
      </div>
    </div>
  );
}
