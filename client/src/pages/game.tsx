import { useState, useEffect } from "react";
import { useGameState } from "@/hooks/use-game-state";
import GameHeader from "@/components/game/game-header";
import StatsBar from "@/components/game/stats-bar";
import NavigationTabs from "@/components/game/navigation-tabs";
import SkillTab from "@/components/game/skill-tab";
import CombatTab from "@/components/game/combat-tab";
import AchievementsTab from "@/components/game/achievements-tab";
import EquipmentTab from "@/components/game/equipment-tab";
import InventoryTab from "@/components/game/inventory-tab";
import WikiTab from "@/components/game/wiki-tab";
import PrestigeModal from "@/components/game/prestige-modal";
import AchievementNotification from "@/components/game/achievement-notification";

export default function Game() {
  const [activeTab, setActiveTab] = useState("woodcutting");
  const [showPrestigeModal, setShowPrestigeModal] = useState(false);
  const { gameData, updateGameData, saveGame, loadGame } = useGameState();

  useEffect(() => {
    // Auto-save every 30 seconds
    const autoSaveInterval = setInterval(() => {
      if (gameData.settings.autoSave) {
        saveGame();
      }
    }, 30000);

    return () => clearInterval(autoSaveInterval);
  }, [gameData.settings.autoSave, saveGame]);

  const renderTabContent = () => {
    switch (activeTab) {
      case "woodcutting":
      case "fishing":
      case "mining":
      case "cooking":
      case "smithing":
      case "magic":
      case "farming":
        return <SkillTab skillName={activeTab} gameData={gameData} updateGameData={updateGameData} />;
      case "combat":
        return <CombatTab gameData={gameData} updateGameData={updateGameData} />;
      case "achievements":
        return <AchievementsTab gameData={gameData} updateGameData={updateGameData} />;
      case "equipment":
        return <EquipmentTab gameData={gameData} updateGameData={updateGameData} />;
      case "inventory":
        return <InventoryTab gameData={gameData} updateGameData={updateGameData} />;
      case "wiki":
        return <WikiTab />;
      default:
        return <SkillTab skillName="woodcutting" gameData={gameData} updateGameData={updateGameData} />;
    }
  };

  return (
    <div className="bg-game-gradient min-h-screen text-white">
      <div className="container mx-auto max-w-7xl p-4">
        <GameHeader 
          onSave={saveGame}
          onLoad={loadGame}
          onPrestige={() => setShowPrestigeModal(true)}
        />
        
        <StatsBar gameData={gameData} />
        
        <NavigationTabs 
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
        
        <div className="bg-black bg-opacity-20 rounded-lg p-6 min-h-96">
          {renderTabContent()}
        </div>
        
        {showPrestigeModal && (
          <PrestigeModal
            gameData={gameData}
            updateGameData={updateGameData}
            onClose={() => setShowPrestigeModal(false)}
          />
        )}
        
        <AchievementNotification />
      </div>
    </div>
  );
}
