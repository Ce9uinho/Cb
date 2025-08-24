import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { GameData } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { getXpForLevel, getLevelFromXp, getSkillActivities, getMasterySpeedMultiplier, getMasteryXpForLevel } from "@/lib/game-logic";
import { items, achievements } from "@/lib/game-data";

const createInitialGameData = (): GameData => ({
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
  stats: {
    totalPlayTime: 0,
    itemsGathered: {},
    enemiesDefeated: {},
    achievementPoints: 0,
  },
  settings: {
    autoSave: true,
    notifications: true,
    soundEffects: false,
  },
});

export function useGameState() {
  const [gameData, setGameData] = useState<GameData>(createInitialGameData());
  const [userId] = useState("player1"); // In a real app, this would come from authentication
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastUpdateRef = useRef<number>(Date.now());
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Load game state
  const { data: savedGameState } = useQuery({
    queryKey: ["/api/game", userId],
    enabled: true,
  });

  // Save game state mutation
  const saveGameMutation = useMutation({
    mutationFn: async () => {
      if (savedGameState) {
        return apiRequest("PUT", `/api/game/${userId}`, { gameData });
      } else {
        return apiRequest("POST", "/api/game", {
          userId,
          gameData,
          lastSaved: Date.now(),
          playTime: gameData.stats.totalPlayTime,
        });
      }
    },
    onSuccess: () => {
      toast({
        title: "Game Saved",
        description: "Your progress has been saved successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Save Failed",
        description: "Failed to save your progress. Please try again.",
        variant: "destructive",
      });
    },
  });

  // Load saved game data
  useEffect(() => {
    if (savedGameState && savedGameState.gameData) {
      setGameData(savedGameState.gameData as GameData);
    }
  }, [savedGameState]);

  // Game loop for processing activities and combat
  useEffect(() => {
    const gameLoop = () => {
      const now = Date.now();
      const deltaTime = now - lastUpdateRef.current;
      lastUpdateRef.current = now;

      setGameData(prevData => {
        let newData = { ...prevData };
        let hasChanges = false;

        // Update play time
        newData.stats.totalPlayTime += deltaTime / 1000;

        // Process skill activities
        Object.entries(newData.skills).forEach(([skillName, skill]) => {
          if (skill.currentActivity && skill.activityStartTime) {
            const elapsed = now - skill.activityStartTime;
            if (elapsed >= skill.activityDuration) {
              // Activity completed
              const activities = getSkillActivities(skillName);
              const activity = activities.find(a => a.id === skill.currentActivity);
              
              if (activity) {
                // Award XP
                const masteryLevel = newData.skills[skillName as keyof typeof newData.skills].mastery[activity.id] || 0;
                const masteryBonus = getMasterySpeedMultiplier(masteryLevel);
                const xpGain = activity.xp;
                
                // Award mastery XP
                const newMasteryXp = masteryLevel + 1;
                if (newMasteryXp <= 100) {
                  newData.skills[skillName as keyof typeof newData.skills].mastery[activity.id] = newMasteryXp;
                }
                
                // Apply mastery speed bonus to next activity duration
                const speedMultiplier = getMasterySpeedMultiplier(newMasteryXp);
                const adjustedDuration = Math.floor(activity.time / speedMultiplier);
                newData.skills[skillName as keyof typeof newData.skills].xp += xpGain;
                
                // Check for level up
                const newLevel = getLevelFromXp(newData.skills[skillName as keyof typeof newData.skills].xp);
                if (newLevel > skill.level) {
                  newData.skills[skillName as keyof typeof newData.skills].level = newLevel;
                }

                // Award item if applicable
                if (activity.item) {
                  newData.inventory[activity.item] = (newData.inventory[activity.item] || 0) + 1;
                }

                // Update stats
                newData.stats.itemsGathered[skillName] = (newData.stats.itemsGathered[skillName] || 0) + 1;

                // Stop all other skill activities (only one skill active at a time)
                Object.keys(newData.skills).forEach(otherSkillName => {
                  if (otherSkillName !== skillName) {
                    newData.skills[otherSkillName as keyof typeof newData.skills].currentActivity = null;
                    newData.skills[otherSkillName as keyof typeof newData.skills].activityStartTime = null;
                    newData.skills[otherSkillName as keyof typeof newData.skills].activityDuration = 0;
                  }
                });
                
                // Restart activity with adjusted duration
                newData.skills[skillName as keyof typeof newData.skills].activityStartTime = now;
                newData.skills[skillName as keyof typeof newData.skills].activityDuration = adjustedDuration;
                hasChanges = true;
              }
            }
          }
        });

        // Process combat
        if (newData.combat.combatActive && newData.combat.combatStartTime) {
          const combatElapsed = now - newData.combat.combatStartTime;
          const combatSpeed = 3000; // 3 seconds per attack
          
          if (combatElapsed >= combatSpeed) {
            // Player attacks enemy
            const damage = Math.max(1, newData.player.attack - 2); // Simple damage calculation
            newData.combat.enemyHealth = Math.max(0, newData.combat.enemyHealth - damage);
            
            if (newData.combat.enemyHealth <= 0) {
              // Enemy defeated - award rewards
              // This would need enemy data to calculate rewards
              newData.combat.combatActive = false;
              newData.combat.combatStartTime = null;
            } else {
              // Enemy counter-attacks
              const enemyDamage = Math.max(1, 8 - newData.player.defense); // Simplified
              newData.player.health = Math.max(0, newData.player.health - enemyDamage);
              
              if (newData.player.health <= 0) {
                // Player defeated
                newData.combat.combatActive = false;
                newData.combat.combatStartTime = null;
                newData.player.health = newData.player.maxHealth; // Respawn
              }
            }
            
            newData.combat.combatStartTime = now;
            hasChanges = true;
          }
        }

        // Check achievements
        Object.entries(achievements).forEach(([id, achievement]) => {
          if (!newData.achievements[id] && achievement.condition(newData)) {
            newData.achievements[id] = true;
            newData.stats.achievementPoints += achievement.points;
            hasChanges = true;
            
            // Show achievement notification
            toast({
              title: "Achievement Unlocked!",
              description: `${achievement.name}: ${achievement.description}`,
            });
          }
        });

        return hasChanges ? newData : prevData;
      });
    };

    intervalRef.current = setInterval(gameLoop, 100); // Update every 100ms

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [toast]);

  const updateGameData = useCallback((updates: Partial<GameData>) => {
    setGameData(prevData => ({ ...prevData, ...updates }));
  }, []);

  const saveGame = useCallback(() => {
    saveGameMutation.mutate();
  }, [saveGameMutation]);

  const loadGame = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["/api/game", userId] });
    toast({
      title: "Game Loaded",
      description: "Your saved progress has been loaded.",
    });
  }, [queryClient, userId, toast]);

  return {
    gameData,
    updateGameData,
    saveGame,
    loadGame,
    isLoading: saveGameMutation.isPending,
  };
}
