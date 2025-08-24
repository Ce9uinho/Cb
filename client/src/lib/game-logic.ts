import { GameData, SkillData } from "@shared/schema";

export const calculateTotalLevel = (skills: GameData['skills']): number => {
  return Object.values(skills).reduce((total, skill) => total + skill.level, 0);
};

export const getXpForLevel = (level: number): number => {
  // Idle game XP curve similar to Cookie Clicker/AdventureCapitalist: exponential but manageable
  return Math.floor(level * level * 83);
};

export const getMasterySpeedMultiplier = (masteryLevel: number): number => {
  // Speed multiplier: 1x at level 0, 2x at level 100, with increases every 25 levels
  return 1 + Math.floor(masteryLevel / 25) * 0.25;
};

export const getMasteryXpForLevel = (level: number): number => {
  // Mastery XP progression - slower than regular skills
  return Math.floor(level * 150 + level * level * 10);
};

export const calculateXpToNextLevel = (level: number, currentXp: number): number => {
  const nextLevelXp = getXpForLevel(level + 1);
  return nextLevelXp - currentXp;
};

export const getLevelFromXp = (xp: number): number => {
  let level = 1;
  while (getXpForLevel(level + 1) <= xp) {
    level++;
  }
  return level;
};

export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }
  return `${minutes}m`;
};

export const getSkillActivities = (skillName: string) => {
  const skillActivities: Record<string, any[]> = {
    woodcutting: [
      { id: 'tree', name: '🌳 Normal Tree', levelRequired: 1, xp: 5, time: 3000, item: 'logs' },
      { id: 'oak', name: '🌲 Oak Tree', levelRequired: 5, xp: 7, time: 4000, item: 'oak_logs' },
      { id: 'birch', name: '🌿 Birch Tree', levelRequired: 10, xp: 10, time: 5000, item: 'birch_logs' },
      { id: 'willow', name: '🌾 Willow Tree', levelRequired: 15, xp: 13, time: 4500, item: 'willow_logs' },
      { id: 'maple', name: '🍁 Maple Tree', levelRequired: 20, xp: 17, time: 6000, item: 'maple_logs' },
      { id: 'teak', name: '🪵 Teak Tree', levelRequired: 25, xp: 25, time: 7000, item: 'teak_logs' },
      { id: 'mahogany', name: '🌰 Mahogany Tree', levelRequired: 30, xp: 35, time: 8000, item: 'mahogany_logs' },
      { id: 'pine', name: '🌲 Pine Tree', levelRequired: 32, xp: 22, time: 6500, item: 'pine_logs' },
      { id: 'yew', name: '🌲 Yew Tree', levelRequired: 40, xp: 55, time: 12000, item: 'yew_logs' },
      { id: 'spruce', name: '🌲 Spruce Tree', levelRequired: 45, xp: 45, time: 10000, item: 'spruce_logs' },
      { id: 'magic', name: '✨ Magic Tree', levelRequired: 50, xp: 85, time: 15000, item: 'magic_logs' },
      { id: 'redwood', name: '🌳 Redwood Tree', levelRequired: 60, xp: 125, time: 18000, item: 'redwood_logs' },
      { id: 'elder', name: '🌳 Elder Tree', levelRequired: 75, xp: 200, time: 25000, item: 'elder_logs' },
      { id: 'ancient', name: '🏺 Ancient Tree', levelRequired: 85, xp: 350, time: 30000, item: 'ancient_logs' },
      { id: 'dragon', name: '🐉 Dragon Tree', levelRequired: 95, xp: 500, time: 40000, item: 'dragon_logs' },
    ],
    fishing: [
      { id: 'shrimp', name: '🦐 Raw Shrimp', levelRequired: 1, xp: 5, time: 4000, item: 'shrimp' },
      { id: 'sardine', name: '🐟 Raw Sardines', levelRequired: 3, xp: 6, time: 3500, item: 'sardine' },
      { id: 'herring', name: '🐠 Raw Herring', levelRequired: 8, xp: 8, time: 4500, item: 'herring' },
      { id: 'anchovies', name: '🐟 Raw Anchovies', levelRequired: 12, xp: 10, time: 5000, item: 'anchovies' },
      { id: 'trout', name: '🐟 Raw Trout', levelRequired: 18, xp: 15, time: 6000, item: 'trout' },
      { id: 'cod', name: '🐠 Raw Cod', levelRequired: 22, xp: 18, time: 7000, item: 'cod' },
      { id: 'salmon', name: '🍣 Raw Salmon', levelRequired: 28, xp: 25, time: 8000, item: 'salmon' },
      { id: 'tuna', name: '🐟 Raw Tuna', levelRequired: 35, xp: 35, time: 9000, item: 'tuna' },
      { id: 'lobster', name: '🦞 Raw Lobster', levelRequired: 40, xp: 45, time: 10000, item: 'lobster' },
      { id: 'swordfish', name: '⚔️ Raw Swordfish', levelRequired: 45, xp: 55, time: 12000, item: 'swordfish' },
      { id: 'crab', name: '🦀 Raw Crab', levelRequired: 48, xp: 50, time: 11000, item: 'crab' },
      { id: 'shark', name: '🦈 Raw Shark', levelRequired: 55, xp: 85, time: 15000, item: 'shark' },
      { id: 'manta', name: '🌊 Raw Manta Ray', levelRequired: 65, xp: 125, time: 18000, item: 'manta' },
      { id: 'whale', name: '🐋 Raw Whale', levelRequired: 75, xp: 200, time: 25000, item: 'whale' },
      { id: 'kraken', name: '🐙 Raw Kraken', levelRequired: 85, xp: 350, time: 30000, item: 'kraken' },
      { id: 'leviathan', name: '🐲 Raw Leviathan', levelRequired: 95, xp: 500, time: 40000, item: 'leviathan' },
    ],
    mining: [
      { id: 'copper', name: '🟤 Copper Ore', levelRequired: 1, xp: 5, time: 3000, item: 'copper_ore' },
      { id: 'tin', name: '⚪ Tin Ore', levelRequired: 3, xp: 7, time: 3500, item: 'tin_ore' },
      { id: 'iron', name: '🔶 Iron Ore', levelRequired: 8, xp: 10, time: 4000, item: 'iron_ore' },
      { id: 'coal', name: '⚫ Coal', levelRequired: 12, xp: 12, time: 4500, item: 'coal' },
      { id: 'silver', name: '⚪ Silver Ore', levelRequired: 15, xp: 15, time: 5000, item: 'silver_ore' },
      { id: 'gold', name: '🟡 Gold Ore', levelRequired: 22, xp: 20, time: 6000, item: 'gold_ore' },
      { id: 'gemstone', name: '💎 Gemstones', levelRequired: 28, xp: 25, time: 7000, item: 'gemstone' },
      { id: 'mithril', name: '🔵 Mithril Ore', levelRequired: 35, xp: 35, time: 8000, item: 'mithril_ore' },
      { id: 'adamant', name: '🟢 Adamant Ore', levelRequired: 42, xp: 45, time: 9000, item: 'adamant_ore' },
      { id: 'ruby', name: '🔴 Ruby', levelRequired: 48, xp: 55, time: 10000, item: 'ruby' },
      { id: 'runite', name: '🔷 Runite Ore', levelRequired: 55, xp: 70, time: 12000, item: 'runite_ore' },
      { id: 'diamond', name: '💠 Diamond', levelRequired: 62, xp: 90, time: 14000, item: 'diamond' },
      { id: 'dragonstone', name: '🐉 Dragonstone', levelRequired: 70, xp: 120, time: 16000, item: 'dragonstone' },
      { id: 'orichalcum', name: '🟠 Orichalcum', levelRequired: 78, xp: 150, time: 18000, item: 'orichalcum' },
      { id: 'obsidian', name: '⚫ Obsidian', levelRequired: 85, xp: 200, time: 22000, item: 'obsidian' },
      { id: 'starstone', name: '⭐ Starstone', levelRequired: 92, xp: 300, time: 25000, item: 'starstone' },
      { id: 'voidcrystal', name: '🌌 Void Crystal', levelRequired: 99, xp: 500, time: 30000, item: 'voidcrystal' },
    ],
    cooking: [
      { id: 'cooked_shrimp', name: '🐟 Cooked Shrimp', levelRequired: 1, xp: 8, time: 3000, item: 'cooked_shrimp' },
      { id: 'bread', name: '🍞 Bread', levelRequired: 3, xp: 12, time: 4000, item: 'bread' },
      { id: 'cooked_meat', name: '🥩 Cooked Meat', levelRequired: 5, xp: 15, time: 5000, item: 'cooked_meat' },
      { id: 'cooked_trout', name: '🐟 Cooked Trout', levelRequired: 8, xp: 18, time: 6000, item: 'cooked_trout' },
      { id: 'stew', name: '🍲 Stew', levelRequired: 10, xp: 25, time: 7000, item: 'stew' },
      { id: 'pie', name: '🥧 Pie', levelRequired: 12, xp: 30, time: 8000, item: 'pie' },
      { id: 'cake', name: '🍰 Cake', levelRequired: 15, xp: 45, time: 8000, item: 'cake' },
      { id: 'pizza', name: '🍕 Pizza', levelRequired: 20, xp: 55, time: 10000, item: 'pizza' },
      { id: 'roast', name: '🍖 Roast', levelRequired: 25, xp: 70, time: 12000, item: 'roast' },
      { id: 'feast', name: '🍽️ Feast', levelRequired: 30, xp: 100, time: 15000, item: 'feast' },
      { id: 'soup', name: '🍜 Soup', levelRequired: 35, xp: 85, time: 14000, item: 'soup' },
      { id: 'curry', name: '🍛 Curry', levelRequired: 40, xp: 120, time: 16000, item: 'curry' },
      { id: 'sushi', name: '🍣 Sushi', levelRequired: 45, xp: 150, time: 18000, item: 'sushi' },
      { id: 'banquet', name: '🎂 Banquet', levelRequired: 50, xp: 200, time: 20000, item: 'banquet' },
      { id: 'elixir', name: '🧪 Elixir', levelRequired: 60, xp: 300, time: 25000, item: 'elixir' },
    ],
    smithing: [
      { id: 'bronze_sword', name: '⚔️ Bronze Sword', levelRequired: 1, xp: 10, time: 5000, item: 'bronze_sword' },
      { id: 'iron_sword', name: '⚔️ Iron Sword', levelRequired: 5, xp: 15, time: 6000, item: 'iron_sword' },
      { id: 'steel_sword', name: '⚔️ Steel Sword', levelRequired: 10, xp: 25, time: 7000, item: 'steel_sword' },
      { id: 'mithril_sword', name: '⚔️ Mithril Sword', levelRequired: 20, xp: 45, time: 10000, item: 'mithril_sword' },
      { id: 'adamant_sword', name: '⚔️ Adamant Sword', levelRequired: 30, xp: 75, time: 12000, item: 'adamant_sword' },
      { id: 'rune_sword', name: '⚔️ Rune Sword', levelRequired: 40, xp: 125, time: 15000, item: 'rune_sword' },
      { id: 'dragon_sword', name: '⚔️ Dragon Sword', levelRequired: 50, xp: 200, time: 20000, item: 'dragon_sword' },
      { id: 'bronze_armor', name: '🛡️ Bronze Armor', levelRequired: 3, xp: 12, time: 5500, item: 'bronze_armor' },
      { id: 'iron_armor', name: '🛡️ Iron Armor', levelRequired: 8, xp: 20, time: 6500, item: 'iron_armor' },
      { id: 'steel_armor', name: '🛡️ Steel Armor', levelRequired: 15, xp: 35, time: 8000, item: 'steel_armor' },
      { id: 'mithril_armor', name: '🛡️ Mithril Armor', levelRequired: 25, xp: 60, time: 11000, item: 'mithril_armor' },
      { id: 'adamant_armor', name: '🛡️ Adamant Armor', levelRequired: 35, xp: 100, time: 13000, item: 'adamant_armor' },
      { id: 'rune_armor', name: '🛡️ Rune Armor', levelRequired: 45, xp: 160, time: 16000, item: 'rune_armor' },
      { id: 'dragon_armor', name: '🛡️ Dragon Armor', levelRequired: 55, xp: 250, time: 22000, item: 'dragon_armor' },
      { id: 'legendary_sword', name: '⚔️ Legendary Sword', levelRequired: 70, xp: 400, time: 30000, item: 'legendary_sword' },
    ],
    magic: [
      { id: 'fire_bolt', name: '🔥 Fire Bolt', levelRequired: 1, xp: 8, time: 2000, item: null },
      { id: 'water_bolt', name: '💧 Water Bolt', levelRequired: 3, xp: 10, time: 2000, item: null },
      { id: 'earth_bolt', name: '🌍 Earth Bolt', levelRequired: 5, xp: 12, time: 2000, item: null },
      { id: 'air_bolt', name: '💨 Air Bolt', levelRequired: 7, xp: 14, time: 2000, item: null },
      { id: 'fire_blast', name: '🔥 Fire Blast', levelRequired: 10, xp: 20, time: 3000, item: null },
      { id: 'water_blast', name: '💧 Water Blast', levelRequired: 12, xp: 22, time: 3000, item: null },
      { id: 'earth_blast', name: '🌍 Earth Blast', levelRequired: 15, xp: 25, time: 3000, item: null },
      { id: 'air_blast', name: '💨 Air Blast', levelRequired: 18, xp: 28, time: 3000, item: null },
      { id: 'healing', name: '💚 Healing', levelRequired: 20, xp: 35, time: 4000, item: null },
      { id: 'teleport', name: '🌀 Teleport', levelRequired: 25, xp: 45, time: 5000, item: null },
      { id: 'fire_wave', name: '🔥 Fire Wave', levelRequired: 30, xp: 60, time: 4000, item: null },
      { id: 'ice_barrage', name: '❄️ Ice Barrage', levelRequired: 40, xp: 85, time: 5000, item: null },
      { id: 'lightning_storm', name: '⚡ Lightning Storm', levelRequired: 50, xp: 125, time: 6000, item: null },
      { id: 'meteor', name: '☄️ Meteor', levelRequired: 60, xp: 180, time: 8000, item: null },
      { id: 'time_stop', name: '⏰ Time Stop', levelRequired: 80, xp: 350, time: 10000, item: null },
    ],
    farming: [
      { id: 'wheat', name: '🌾 Wheat', levelRequired: 1, xp: 6, time: 8000, item: 'wheat' },
      { id: 'potato', name: '🥔 Potato', levelRequired: 3, xp: 8, time: 10000, item: 'potato' },
      { id: 'carrot', name: '🥕 Carrot', levelRequired: 5, xp: 10, time: 12000, item: 'carrot' },
      { id: 'cabbage', name: '🥬 Cabbage', levelRequired: 8, xp: 12, time: 15000, item: 'cabbage' },
      { id: 'onion', name: '🧅 Onion', levelRequired: 10, xp: 15, time: 18000, item: 'onion' },
      { id: 'tomato', name: '🍅 Tomato', levelRequired: 12, xp: 18, time: 20000, item: 'tomato' },
      { id: 'corn', name: '🌽 Corn', levelRequired: 15, xp: 22, time: 25000, item: 'corn' },
      { id: 'strawberry', name: '🍓 Strawberry', levelRequired: 20, xp: 30, time: 30000, item: 'strawberry' },
      { id: 'apple', name: '🍎 Apple', levelRequired: 25, xp: 40, time: 35000, item: 'apple' },
      { id: 'grape', name: '🍇 Grape', levelRequired: 30, xp: 55, time: 40000, item: 'grape' },
      { id: 'pumpkin', name: '🎃 Pumpkin', levelRequired: 35, xp: 75, time: 45000, item: 'pumpkin' },
      { id: 'watermelon', name: '🍉 Watermelon', levelRequired: 40, xp: 100, time: 50000, item: 'watermelon' },
      { id: 'herbs', name: '🌿 Herbs', levelRequired: 45, xp: 130, time: 35000, item: 'herbs' },
      { id: 'mystical_fruit', name: '🌟 Mystical Fruit', levelRequired: 60, xp: 250, time: 60000, item: 'mystical_fruit' },
      { id: 'dragon_fruit', name: '🐲 Dragon Fruit', levelRequired: 80, xp: 500, time: 90000, item: 'dragon_fruit' },
    ],
  };

  return skillActivities[skillName] || [];
};
