import { GameData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { items } from "@/lib/game-data";

interface InventoryTabProps {
  gameData: GameData;
  updateGameData: (data: Partial<GameData>) => void;
}

export default function InventoryTab({ gameData, updateGameData }: InventoryTabProps) {
  const { inventory, player } = gameData;

  const sellItem = (itemId: string) => {
    const item = items[itemId];
    const quantity = inventory[itemId] || 0;
    
    if (quantity > 0 && item?.sellPrice) {
      const newInventory = { ...inventory };
      newInventory[itemId] = quantity - 1;
      
      if (newInventory[itemId] === 0) {
        delete newInventory[itemId];
      }

      updateGameData({
        inventory: newInventory,
        player: {
          ...player,
          gold: player.gold + item.sellPrice,
        },
      });
    }
  };

  const useItem = (itemId: string) => {
    const item = items[itemId];
    const quantity = inventory[itemId] || 0;
    
    if (quantity > 0 && item?.healAmount) {
      const healAmount = Math.min(item.healAmount, player.maxHealth - player.health);
      
      if (healAmount > 0) {
        const newInventory = { ...inventory };
        newInventory[itemId] = quantity - 1;
        
        if (newInventory[itemId] === 0) {
          delete newInventory[itemId];
        }

        updateGameData({
          inventory: newInventory,
          player: {
            ...player,
            health: player.health + healAmount,
          },
        });
      }
    }
  };

  const sellAllResources = () => {
    let totalGold = 0;
    const newInventory = { ...inventory };

    Object.entries(inventory).forEach(([itemId, quantity]) => {
      const item = items[itemId];
      if (item && item.category === 'resource' && item.sellPrice) {
        totalGold += item.sellPrice * quantity;
        delete newInventory[itemId];
      }
    });

    if (totalGold > 0) {
      updateGameData({
        inventory: newInventory,
        player: {
          ...player,
          gold: player.gold + totalGold,
        },
      });
    }
  };

  const useAllFood = () => {
    let totalHealing = 0;
    const newInventory = { ...inventory };

    Object.entries(inventory).forEach(([itemId, quantity]) => {
      const item = items[itemId];
      if (item && item.category === 'food' && item.healAmount) {
        const possibleHealing = Math.min(
          item.healAmount * quantity,
          player.maxHealth - player.health
        );
        
        if (possibleHealing > 0) {
          const itemsUsed = Math.ceil(possibleHealing / item.healAmount);
          totalHealing += itemsUsed * item.healAmount;
          
          newInventory[itemId] = quantity - itemsUsed;
          if (newInventory[itemId] <= 0) {
            delete newInventory[itemId];
          }
        }
      }
    });

    if (totalHealing > 0) {
      updateGameData({
        inventory: newInventory,
        player: {
          ...player,
          health: Math.min(player.health + totalHealing, player.maxHealth),
        },
      });
    }
  };

  const getItemsByCategory = (category: string) => {
    return Object.entries(inventory)
      .filter(([itemId]) => items[itemId]?.category === category)
      .map(([itemId, quantity]) => ({ ...items[itemId], id: itemId, quantity }));
  };

  const resources = getItemsByCategory('resource');
  const food = getItemsByCategory('food');
  const equipment = getItemsByCategory('equipment');

  return (
    <div>
      <h2 className="text-3xl font-bold mb-6">🎒 Inventory</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Resources */}
        <div className="bg-black bg-opacity-20 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🌿 Resources</h3>
          <div className="space-y-3">
            {resources.length > 0 ? resources.map((item) => (
              <div key={item.id} className="bg-white bg-opacity-10 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{item.icon}</span>
                  <div>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-xs opacity-80">{item.description}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-game-success" data-testid={`text-inventory-${item.id}`}>
                    {item.quantity}
                  </div>
                  {item.sellPrice && (
                    <Button
                      onClick={() => sellItem(item.id)}
                      className="text-xs bg-game-warning hover:bg-orange-600 px-2 py-1 rounded mt-1 transition-colors"
                      data-testid={`button-sell-${item.id}`}
                    >
                      Sell ({item.sellPrice}g ea)
                    </Button>
                  )}
                </div>
              </div>
            )) : (
              <div className="text-center opacity-60 py-8">
                <div className="text-4xl mb-2">📦</div>
                <div>No resources</div>
              </div>
            )}
          </div>
        </div>
        
        {/* Food & Consumables */}
        <div className="bg-black bg-opacity-20 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">🍎 Food & Consumables</h3>
          <div className="space-y-3">
            {food.length > 0 ? food.map((item) => (
              <div key={item.id} className="bg-white bg-opacity-10 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{item.icon}</span>
                  <div>
                    <div className="font-bold">{item.name}</div>
                    <div className="text-xs opacity-80">
                      {item.healAmount ? `Heals ${item.healAmount} HP` : item.description}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-green-400" data-testid={`text-inventory-${item.id}`}>
                    {item.quantity}
                  </div>
                  {item.healAmount && (
                    <Button
                      onClick={() => useItem(item.id)}
                      disabled={player.health >= player.maxHealth}
                      className="text-xs bg-red-600 hover:bg-red-700 px-2 py-1 rounded mt-1 transition-colors"
                      data-testid={`button-use-${item.id}`}
                    >
                      Use
                    </Button>
                  )}
                </div>
              </div>
            )) : (
              <div className="text-center opacity-60 py-8">
                <div className="text-4xl mb-2">🍽️</div>
                <div>No food</div>
              </div>
            )}
          </div>
        </div>
        
        {/* Equipment & Tools */}
        <div className="bg-black bg-opacity-20 rounded-lg p-6">
          <h3 className="text-xl font-bold mb-4">⚔️ Equipment & Tools</h3>
          <div className="space-y-3">
            {equipment.length > 0 ? equipment.map((item) => (
              <div key={item.id} className="bg-white bg-opacity-10 rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center">
                  <span className="text-2xl mr-3">{item.icon}</span>
                  <div>
                    <div className={`font-bold ${item.rarity === 'legendary' ? 'text-yellow-400' : item.rarity === 'rare' ? 'text-blue-400' : ''}`}>
                      {item.name}
                    </div>
                    <div className="text-xs opacity-80">
                      {item.attack && `+${item.attack} Attack`}
                      {item.defense && `+${item.defense} Defense`}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold" data-testid={`text-inventory-${item.id}`}>
                    {item.quantity}
                  </div>
                  <Button
                    className="text-xs bg-game-success hover:bg-green-600 px-2 py-1 rounded mt-1 transition-colors"
                    data-testid={`button-equip-${item.id}`}
                  >
                    Equip
                  </Button>
                </div>
              </div>
            )) : (
              <div className="text-center opacity-60 py-8">
                <div className="text-4xl mb-2">⚔️</div>
                <div>No equipment</div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-black bg-opacity-20 rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">⚡ Quick Actions</h3>
        <div className="flex flex-wrap gap-4">
          <Button
            onClick={sellAllResources}
            className="bg-game-warning hover:bg-orange-600 px-4 py-2 rounded-lg transition-colors"
            data-testid="button-sell-all-resources"
          >
            <i className="fas fa-coins mr-2"></i>Sell All Resources
          </Button>
          <Button
            onClick={useAllFood}
            disabled={player.health >= player.maxHealth}
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
            data-testid="button-use-all-food"
          >
            <i className="fas fa-heart mr-2"></i>Use All Food
          </Button>
          <Button
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
            data-testid="button-sort-inventory"
          >
            <i className="fas fa-sort mr-2"></i>Sort Inventory
          </Button>
        </div>
      </div>
    </div>
  );
}
