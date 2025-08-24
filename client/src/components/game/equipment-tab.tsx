import { GameData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { equipment } from "@/lib/game-data";

interface EquipmentTabProps {
  gameData: GameData;
  updateGameData: (data: Partial<GameData>) => void;
}

export default function EquipmentTab({ gameData, updateGameData }: EquipmentTabProps) {
  const { equipment: equipped, inventory, player } = gameData;
  
  const equipItem = (itemId: string, slot: string) => {
    const item = equipment[itemId];
    if (!item || !inventory[itemId] || player.gold < item.cost) return;

    const newEquipment = { ...equipped, [slot]: itemId };
    const newInventory = { ...inventory, [itemId]: inventory[itemId] - 1 };
    
    // Remove item from inventory if count reaches 0
    if (newInventory[itemId] === 0) {
      delete newInventory[itemId];
    }

    updateGameData({
      equipment: newEquipment,
      inventory: newInventory,
      player: {
        ...player,
        attack: player.attack + (item.attack || 0),
        defense: player.defense + (item.defense || 0),
      },
    });
  };

  const upgradeEquipment = (itemId: string) => {
    // Placeholder for upgrade logic
    console.log(`Upgrading ${itemId}`);
  };

  const getEquippedItem = (slot: string) => {
    const itemId = equipped[slot as keyof typeof equipped];
    return itemId ? equipment[itemId] : null;
  };

  const totalAttack = player.attack;
  const totalDefense = player.defense;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">🛡️ Equipment & Upgrades</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Equipment Slots */}
        <div className="bg-black bg-opacity-20 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Current Equipment</h3>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {/* Weapon Slot */}
            <div className={`equipment-slot rounded-lg p-4 text-center ${equipped.weapon ? 'filled' : ''}`}>
              <div className="text-4xl mb-2">⚔️</div>
              {equipped.weapon ? (
                <>
                  <div className="text-sm font-bold">{equipment[equipped.weapon].name}</div>
                  <div className="text-xs opacity-80">+{equipment[equipped.weapon].attack} Attack</div>
                  <div className="text-xs text-green-400">Equipped</div>
                </>
              ) : (
                <>
                  <div className="text-xs opacity-60">No Weapon</div>
                  <div className="text-xs opacity-40">Click to equip</div>
                </>
              )}
            </div>
            
            {/* Shield Slot */}
            <div className={`equipment-slot rounded-lg p-4 text-center ${equipped.shield ? 'filled' : ''}`}>
              <div className="text-4xl mb-2">🛡️</div>
              {equipped.shield ? (
                <>
                  <div className="text-sm font-bold">{equipment[equipped.shield].name}</div>
                  <div className="text-xs opacity-80">+{equipment[equipped.shield].defense} Defense</div>
                  <div className="text-xs text-green-400">Equipped</div>
                </>
              ) : (
                <>
                  <div className="text-xs opacity-60">No Shield</div>
                  <div className="text-xs opacity-40">Click to equip</div>
                </>
              )}
            </div>
            
            {/* Armor Slot */}
            <div className={`equipment-slot rounded-lg p-4 text-center ${equipped.armor ? 'filled' : ''}`}>
              <div className="text-4xl mb-2">🎽</div>
              {equipped.armor ? (
                <>
                  <div className="text-sm font-bold">{equipment[equipped.armor].name}</div>
                  <div className="text-xs opacity-80">+{equipment[equipped.armor].defense} Defense</div>
                  <div className="text-xs text-green-400">Equipped</div>
                </>
              ) : (
                <>
                  <div className="text-xs opacity-60">No Armor</div>
                  <div className="text-xs opacity-40">Click to equip</div>
                </>
              )}
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {/* Helmet Slot */}
            <div className={`equipment-slot rounded-lg p-4 text-center ${equipped.helmet ? 'filled' : ''}`}>
              <div className="text-4xl mb-2">⛑️</div>
              {equipped.helmet ? (
                <>
                  <div className="text-sm font-bold">{equipment[equipped.helmet].name}</div>
                  <div className="text-xs text-green-400">Equipped</div>
                </>
              ) : (
                <>
                  <div className="text-xs opacity-60">No Helmet</div>
                  <div className="text-xs opacity-40">Click to equip</div>
                </>
              )}
            </div>
            
            {/* Boots Slot */}
            <div className={`equipment-slot rounded-lg p-4 text-center ${equipped.boots ? 'filled' : ''}`}>
              <div className="text-4xl mb-2">👢</div>
              {equipped.boots ? (
                <>
                  <div className="text-sm font-bold">{equipment[equipped.boots].name}</div>
                  <div className="text-xs text-green-400">Equipped</div>
                </>
              ) : (
                <>
                  <div className="text-xs opacity-60">No Boots</div>
                  <div className="text-xs opacity-40">Click to equip</div>
                </>
              )}
            </div>
            
            {/* Ring Slot */}
            <div className={`equipment-slot rounded-lg p-4 text-center ${equipped.ring ? 'filled' : ''}`}>
              <div className="text-4xl mb-2">💍</div>
              {equipped.ring ? (
                <>
                  <div className="text-sm font-bold">{equipment[equipped.ring].name}</div>
                  <div className="text-xs text-green-400">Equipped</div>
                </>
              ) : (
                <>
                  <div className="text-xs opacity-60">No Ring</div>
                  <div className="text-xs opacity-40">Click to equip</div>
                </>
              )}
            </div>
          </div>
          
          {/* Stats Summary */}
          <div className="mt-6 bg-white bg-opacity-10 rounded-lg p-4">
            <h4 className="font-bold mb-3">Total Stats</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-red-400" data-testid="text-total-attack">
                  {totalAttack}
                </div>
                <div className="text-sm opacity-80">Total Attack</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-400" data-testid="text-total-defense">
                  {totalDefense}
                </div>
                <div className="text-sm opacity-80">Total Defense</div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Available Equipment */}
        <div className="bg-black bg-opacity-20 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">Available Equipment</h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {Object.entries(equipment).map(([id, item]) => {
              const hasItem = inventory[id] > 0;
              const canAfford = player.gold >= item.cost;
              const meetsLevel = gameData.skills.attack.level >= item.levelRequired;
              const canEquip = hasItem && canAfford && meetsLevel;

              return (
                <div
                  key={id}
                  className={`
                    rounded-lg p-3 transition-all
                    ${canEquip 
                      ? "bg-white bg-opacity-10 hover:bg-opacity-20 cursor-pointer" 
                      : "bg-white bg-opacity-5 opacity-50"
                    }
                  `}
                  data-testid={`equipment-${id}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{item.icon}</span>
                      <div>
                        <div className={`font-bold ${item.rarity === 'legendary' ? 'text-yellow-400' : item.rarity === 'rare' ? 'text-blue-400' : ''}`}>
                          {item.name}
                        </div>
                        <div className="text-xs opacity-80">
                          {item.attack && `+${item.attack} Attack`}
                          {item.defense && `+${item.defense} Defense`}
                          {` | Req: Level ${item.levelRequired}`}
                        </div>
                      </div>
                    </div>
                    {canEquip ? (
                      <Button
                        onClick={() => equipItem(id, item.type)}
                        className="bg-game-success hover:bg-green-600 px-3 py-1 rounded text-sm transition-colors"
                        data-testid={`button-equip-${id}`}
                      >
                        Equip
                      </Button>
                    ) : (
                      <div className="text-xs text-red-400">
                        {!meetsLevel ? '🔒 Locked' : !hasItem ? 'Not Owned' : 'Cannot Afford'}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Upgrade Section */}
      <div className="mt-6 bg-black bg-opacity-20 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">🔧 Equipment Upgrades</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {equipped.weapon && (
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h4 className="font-bold mb-3">Upgrade {equipment[equipped.weapon].name}</h4>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>Level 10 → 11</span>
                  <span>+{equipment[equipped.weapon].attack} → +{equipment[equipped.weapon].attack + 2} Attack</span>
                </div>
                <div className="text-sm opacity-80 mb-2">Cost: 500 Gold + 3 Iron Ore</div>
              </div>
              <Button
                onClick={() => upgradeEquipment(equipped.weapon!)}
                className="bg-game-warning hover:bg-orange-600 px-4 py-2 rounded-lg w-full transition-colors"
                data-testid={`button-upgrade-${equipped.weapon}`}
              >
                Upgrade (+100 Gold)
              </Button>
            </div>
          )}
          
          {equipped.shield && (
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h4 className="font-bold mb-3">Enchant {equipment[equipped.shield].name}</h4>
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span>No Enchantment → Fire Resistance</span>
                  <span>+5% Fire Damage Reduction</span>
                </div>
                <div className="text-sm opacity-80 mb-2">Cost: 200 Gold + 1 Ruby</div>
              </div>
              <Button
                onClick={() => upgradeEquipment(equipped.shield!)}
                className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg w-full transition-colors"
                data-testid={`button-enchant-${equipped.shield}`}
              >
                Enchant
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
