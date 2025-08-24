import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertGameStateSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get game state
  app.get("/api/game/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const gameState = await storage.getGameState(userId);
      
      if (!gameState) {
        return res.status(404).json({ message: "Game state not found" });
      }
      
      res.json(gameState);
    } catch (error) {
      res.status(500).json({ message: "Failed to get game state" });
    }
  });

  // Save game state
  app.post("/api/game", async (req, res) => {
    try {
      const validatedData = insertGameStateSchema.parse(req.body);
      const gameState = await storage.saveGameState(validatedData);
      res.json(gameState);
    } catch (error) {
      res.status(400).json({ message: "Invalid game data" });
    }
  });

  // Update game state
  app.put("/api/game/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const { gameData } = req.body;
      
      const updatedState = await storage.updateGameState(userId, gameData);
      
      if (!updatedState) {
        return res.status(404).json({ message: "Game state not found" });
      }
      
      res.json(updatedState);
    } catch (error) {
      res.status(500).json({ message: "Failed to update game state" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
