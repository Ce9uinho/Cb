import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const gameStates = pgTable("game_states", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: text("user_id").notNull(),
  gameData: jsonb("game_data").notNull(),
  lastSaved: integer("last_saved").notNull(),
  playTime: integer("play_time").default(0),
});

export const insertGameStateSchema = createInsertSchema(gameStates).pick({
  userId: true,
  gameData: true,
  lastSaved: true,
  playTime: true,
});

export type InsertGameState = z.infer<typeof insertGameStateSchema>;
export type GameState = typeof gameStates.$inferSelect;

// Game data types
export interface GameData {
  skills: {
    woodcutting: SkillData;
    fishing: SkillData;
    mining: SkillData;
    cooking: SkillData;
    smithing: SkillData;
    magic: SkillData;
    farming: SkillData;
    attack: SkillData;
  };
  player: PlayerData;
  inventory: Record<string, number>;
  equipment: EquipmentData;
  achievements: Record<string, boolean>;
  combat: CombatData;
  prestige: PrestigeData;
  stats: StatsData;
  settings: SettingsData;
}

export interface SkillData {
  level: number;
  xp: number;
  currentActivity: string | null;
  activityStartTime: number | null;
  activityDuration: number;
  mastery: Record<string, number>;
}

export interface PlayerData {
  health: number;
  maxHealth: number;
  attack: number;
  defense: number;
  gold: number;
}

export interface EquipmentData {
  weapon: string | null;
  shield: string | null;
  armor: string | null;
  helmet: string | null;
  boots: string | null;
  ring: string | null;
}

export interface CombatData {
  currentEnemy: string | null;
  enemyHealth: number;
  combatActive: boolean;
  combatStartTime: number | null;
}

export interface PrestigeData {
  level: number;
  points: number;
  totalResets: number;
  bonuses: Record<string, number>;
}

export interface StatsData {
  totalPlayTime: number;
  itemsGathered: Record<string, number>;
  enemiesDefeated: Record<string, number>;
  achievementPoints: number;
  prestigePoints: number;
}

export interface SettingsData {
  autoSave: boolean;
  notifications: boolean;
  soundEffects: boolean;
}
