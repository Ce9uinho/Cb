import { GameData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { enemies } from "@/lib/game-data";

interface CombatTabProps {
  gameData: GameData;
  updateGameData: (data: Partial<GameData>) => void;
}

export default function CombatTab({ gameData, updateGameData }: CombatTabProps) {
  const { player, combat, equipment } = gameData;
  const currentEnemy = combat.currentEnemy ? enemies[combat.currentEnemy] : enemies.rat;
  const playerHealthPercent = (player.health / player.maxHealth) * 100;
  const enemyHealthPercent = (combat.enemyHealth / currentEnemy.maxHealth) * 100;

  const startCombat = (enemyId: string) => {
    const enemy = enemies[enemyId];
    if (!enemy || gameData.skills.attack.level < enemy.levelRequired) return;

    updateGameData({
      combat: {
        ...combat,
        currentEnemy: enemyId,
        enemyHealth: enemy.maxHealth,
        combatActive: true,
        combatStartTime: Date.now(),
      },
    });
  };

  const stopCombat = () => {
    updateGameData({
      combat: {
        ...combat,
        combatActive: false,
        combatStartTime: null,
      },
    });
  };

  const usePotion = () => {
    const potions = gameData.inventory.healthPotion || 0;
    if (potions > 0 && player.health < player.maxHealth) {
      const healAmount = Math.min(50, player.maxHealth - player.health);
      updateGameData({
        player: {
          ...player,
          health: player.health + healAmount,
        },
        inventory: {
          ...gameData.inventory,
          healthPotion: potions - 1,
        },
      });
    }
  };

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Player Section */}
        <div className="bg-white bg-opacity-10 rounded-lg p-6">
          <h3 className="text-2xl font-bold mb-4 text-center">🛡️ Player</h3>
          <div className="text-center mb-4">
            <div className="text-lg font-bold">Hero</div>
            <div className="text-sm opacity-80">
              Level <span data-testid="text-player-level">{gameData.skills.attack.level}</span> Warrior
            </div>
          </div>
          
          {/* Health Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Health</span>
              <span data-testid="text-player-health">{player.health}/{player.maxHealth}</span>
            </div>
            <div className="bg-black bg-opacity-30 rounded-lg h-4 overflow-hidden relative">
              <div 
                className="bg-danger-gradient h-full transition-all duration-300" 
                style={{ width: `${playerHealthPercent}%` }}
                data-testid="progress-player-health"
              />
            </div>
          </div>

          {/* Equipment Preview */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className={`equipment-slot rounded-lg p-3 text-center ${equipment.weapon ? 'filled' : ''}`}>
              <div className="text-2xl mb-1">⚔️</div>
              <div className="text-xs">{equipment.weapon || 'Empty'}</div>
            </div>
            <div className={`equipment-slot rounded-lg p-3 text-center ${equipment.shield ? 'filled' : ''}`}>
              <div className="text-2xl mb-1">🛡️</div>
              <div className="text-xs">{equipment.shield || 'Empty'}</div>
            </div>
            <div className={`equipment-slot rounded-lg p-3 text-center ${equipment.armor ? 'filled' : ''}`}>
              <div className="text-2xl mb-1">🎽</div>
              <div className="text-xs">{equipment.armor || 'Empty'}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center text-sm">
            <div>
              <div className="opacity-80">Attack</div>
              <div className="font-bold text-red-400" data-testid="text-player-attack">{player.attack}</div>
            </div>
            <div>
              <div className="opacity-80">Defense</div>
              <div className="font-bold text-blue-400" data-testid="text-player-defense">{player.defense}</div>
            </div>
          </div>
        </div>

        {/* Enemy Section */}
        <div className="bg-white bg-opacity-10 rounded-lg p-6">
          <h3 className="text-2xl font-bold mb-4 text-center">👹 Enemy</h3>
          <div className="text-center mb-4">
            <div className="text-lg font-bold text-red-400" data-testid="text-enemy-name">{currentEnemy.name}</div>
            <div className="text-sm opacity-80">
              Level <span data-testid="text-enemy-level">{currentEnemy.levelRequired}</span>
            </div>
          </div>
          
          {/* Enemy Health Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span>Health</span>
              <span data-testid="text-enemy-health">{combat.enemyHealth}/{currentEnemy.maxHealth}</span>
            </div>
            <div className="bg-black bg-opacity-30 rounded-lg h-4 overflow-hidden relative">
              <div 
                className="bg-danger-gradient h-full transition-all duration-300" 
                style={{ width: `${enemyHealthPercent}%` }}
                data-testid="progress-enemy-health"
              />
            </div>
          </div>

          <div className="text-center mb-4">
            <div className="text-4xl mb-2">{currentEnemy.sprite}</div>
            <div className="text-sm opacity-80">{currentEnemy.description}</div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center text-sm">
            <div>
              <div className="opacity-80">Reward XP</div>
              <div className="font-bold text-green-400">{currentEnemy.xpReward}</div>
            </div>
            <div>
              <div className="opacity-80">Gold Drop</div>
              <div className="font-bold text-yellow-400">{currentEnemy.goldMin}-{currentEnemy.goldMax}g</div>
            </div>
          </div>
        </div>
      </div>

      {/* Combat Controls */}
      <div className="bg-black bg-opacity-20 rounded-lg p-4 mb-6 text-center">
        <div className="mb-4">
          <div className="text-lg font-bold mb-2">Battle Progress</div>
          <div className="bg-black bg-opacity-30 rounded-lg h-6 overflow-hidden relative">
            <div 
              className="bg-warning-gradient h-full transition-all duration-100" 
              style={{ width: "0%" }}
              data-testid="progress-combat"
            />
            <div 
              className="absolute inset-0 flex items-center justify-center text-sm font-bold" 
              style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.8)" }}
            >
              <span>{combat.combatActive ? "In Combat..." : "Ready"}</span>
            </div>
          </div>
        </div>
        
        <div className="flex justify-center gap-4">
          <Button
            onClick={() => startCombat(combat.currentEnemy || 'rat')}
            disabled={combat.combatActive}
            className="bg-game-success hover:bg-green-600 px-6 py-3 rounded-lg transition-colors font-bold"
            data-testid="button-start-combat"
          >
            <i className="fas fa-play mr-2"></i>Start Combat
          </Button>
          <Button
            onClick={stopCombat}
            disabled={!combat.combatActive}
            className="bg-game-danger hover:bg-red-600 px-6 py-3 rounded-lg transition-colors font-bold"
            data-testid="button-stop-combat"
          >
            <i className="fas fa-stop mr-2"></i>Stop Combat
          </Button>
          <Button
            onClick={usePotion}
            disabled={!gameData.inventory.healthPotion || player.health >= player.maxHealth}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg transition-colors font-bold"
            data-testid="button-use-potion"
          >
            <i className="fas fa-heart mr-2"></i>Use Potion ({gameData.inventory.healthPotion || 0})
          </Button>
        </div>
      </div>

      {/* Enemy Selection */}
      <div className="mb-6">
        <h3 className="text-xl font-bold mb-4">🎯 Available Enemies</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(enemies).map(([id, enemy]) => {
            const isLocked = gameData.skills.attack.level < enemy.levelRequired;
            const isSelected = combat.currentEnemy === id;

            return (
              <div
                key={id}
                onClick={() => !isLocked && startCombat(id)}
                className={`
                  rounded-lg p-4 border-2 cursor-pointer transition-all
                  ${isSelected 
                    ? "bg-white bg-opacity-20 border-game-success" 
                    : isLocked 
                      ? "bg-white bg-opacity-5 border-transparent opacity-50 cursor-not-allowed"
                      : "bg-white bg-opacity-10 hover:bg-opacity-20 border-transparent hover:border-white hover:border-opacity-30"
                  }
                `}
                data-testid={`enemy-${id}`}
              >
                <div className="flex items-center mb-3">
                  <span className="text-3xl mr-3">{enemy.sprite}</span>
                  <div>
                    <div className="font-bold">{enemy.name}</div>
                    <div className="text-sm opacity-80">
                      Level {enemy.levelRequired} | HP: {enemy.maxHealth}
                    </div>
                  </div>
                </div>
                <div className="text-xs grid grid-cols-2 gap-2">
                  <div>XP: {enemy.xpReward}</div>
                  <div>Gold: {enemy.goldMin}-{enemy.goldMax}</div>
                </div>
                {isSelected && (
                  <div className="text-xs text-game-success mt-2">✓ Selected</div>
                )}
                {isLocked && (
                  <div className="text-xs text-red-400 mt-2">🔒 Level {enemy.levelRequired} Required</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
