import { type GameState, type InsertGameState } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getGameState(userId: string): Promise<GameState | undefined>;
  saveGameState(gameState: InsertGameState): Promise<GameState>;
  updateGameState(userId: string, gameData: any): Promise<GameState | undefined>;
}

export class MemStorage implements IStorage {
  private gameStates: Map<string, GameState>;

  constructor() {
    this.gameStates = new Map();
  }

  async getGameState(userId: string): Promise<GameState | undefined> {
    return Array.from(this.gameStates.values()).find(
      (state) => state.userId === userId,
    );
  }

  async saveGameState(insertGameState: InsertGameState): Promise<GameState> {
    const id = randomUUID();
    const gameState: GameState = { 
      ...insertGameState, 
      id,
      playTime: insertGameState.playTime || 0
    };
    this.gameStates.set(id, gameState);
    return gameState;
  }

  async updateGameState(userId: string, gameData: any): Promise<GameState | undefined> {
    const existingState = await this.getGameState(userId);
    if (existingState) {
      const updatedState: GameState = {
        ...existingState,
        gameData,
        lastSaved: Date.now(),
      };
      this.gameStates.set(existingState.id, updatedState);
      return updatedState;
    }
    return undefined;
  }
}

export const storage = new MemStorage();
