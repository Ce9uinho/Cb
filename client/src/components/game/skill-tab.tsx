import { GameData } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { getSkillActivities, calculateXpToNextLevel, getXpForLevel } from "@/lib/game-logic";
import { skillActivities } from "@/lib/game-data";

interface SkillTabProps {
  skillName: string;
  gameData: GameData;
  updateGameData: (data: Partial<GameData>) => void;
}

export default function SkillTab({ skillName, gameData, updateGameData }: SkillTabProps) {
  const skill = gameData.skills[skillName as keyof typeof gameData.skills];
  const activities = getSkillActivities(skillName);
  const currentActivity = skill.currentActivity ? activities.find(a => a.id === skill.currentActivity) : null;
  const xpToNext = calculateXpToNextLevel(skill.level, skill.xp);
  const xpForCurrentLevel = getXpForLevel(skill.level);
  const xpForNextLevel = getXpForLevel(skill.level + 1);
  const xpProgress = ((skill.xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100;

  const startActivity = (activityId: string) => {
    const activity = activities.find(a => a.id === activityId);
    if (!activity || skill.level < activity.levelRequired) return;

    // Stop all other skills (only one can be active at a time)
    const updatedSkills = { ...gameData.skills };
    Object.keys(updatedSkills).forEach(otherSkillName => {
      if (otherSkillName !== skillName) {
        updatedSkills[otherSkillName as keyof typeof updatedSkills].currentActivity = null;
        updatedSkills[otherSkillName as keyof typeof updatedSkills].activityStartTime = null;
        updatedSkills[otherSkillName as keyof typeof updatedSkills].activityDuration = 0;
      }
    });

    // Calculate speed bonus from mastery
    const masteryLevel = skill.mastery[activityId] || 0;
    const speedMultiplier = 1 + Math.floor(masteryLevel / 25) * 0.25;
    const adjustedDuration = Math.floor(activity.time / speedMultiplier);

    const updatedSkill = {
      ...skill,
      currentActivity: activityId,
      activityStartTime: Date.now(),
      activityDuration: adjustedDuration,
    };

    updateGameData({
      skills: {
        ...updatedSkills,
        [skillName]: updatedSkill,
      },
    });
  };

  const stopActivity = () => {
    const updatedSkill = {
      ...skill,
      currentActivity: null,
      activityStartTime: null,
      activityDuration: 0,
    };

    updateGameData({
      skills: {
        ...gameData.skills,
        [skillName]: updatedSkill,
      },
    });
  };

  const getSkillIcon = (skillName: string) => {
    const icons: Record<string, string> = {
      woodcutting: "🪓",
      fishing: "🎣",
      mining: "⛏️",
      cooking: "🍳",
      smithing: "🔨",
      magic: "🔮",
      farming: "🌱",
    };
    return icons[skillName] || "💪";
  };

  const getSkillDisplayName = (skillName: string) => {
    return skillName.charAt(0).toUpperCase() + skillName.slice(1);
  };

  return (
    <div>
      <div className="flex flex-col lg:flex-row justify-between items-start mb-6">
        <div className="skill-info mb-4 lg:mb-0">
          <h2 className="text-3xl font-bold mb-2">
            {getSkillIcon(skillName)} {getSkillDisplayName(skillName)}
          </h2>
          <div className="text-lg mb-2">
            Level: <span className="font-bold text-game-success" data-testid={`text-${skillName}-level`}>
              {skill.level}
            </span>
          </div>
          <div className="w-64 bg-black bg-opacity-30 rounded-lg h-5 overflow-hidden relative">
            <div 
              className="bg-success-gradient h-full transition-all duration-300" 
              style={{ width: `${Math.min(xpProgress, 100)}%` }}
              data-testid={`progress-${skillName}-xp`}
            />
            <div 
              className="absolute inset-0 flex items-center justify-center text-xs font-bold" 
              style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.8)" }}
            >
              <span data-testid={`text-${skillName}-xp`}>
                {skill.xp.toLocaleString()} / {xpForNextLevel.toLocaleString()} XP
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm opacity-80">Activities Completed</div>
          <div className="text-2xl font-bold text-game-warning" data-testid={`text-${skillName}-activities`}>
            {gameData.stats.itemsGathered[skillName] || 0}
          </div>
        </div>
      </div>

      {currentActivity && (
        <div className="progress-section bg-blue-900 bg-opacity-30 border border-blue-500 rounded-lg p-4 mb-6 animate-pulse">
          <h3 className="text-xl mb-3 flex justify-between items-center">
            <span>Currently: <span className="text-blue-300">{currentActivity.name}</span></span>
            <span className="text-xs text-blue-300 animate-bounce">🔄 Training...</span>
          </h3>
          <div className="bg-black bg-opacity-30 rounded-lg h-6 overflow-hidden relative mb-4">
            <div 
              className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full transition-all duration-500 animate-pulse" 
              style={{ width: "0%" }}
              data-testid={`progress-${skillName}-activity`}
            />
            <div 
              className="absolute inset-0 flex items-center justify-center text-sm font-bold" 
              style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.8)" }}
            >
              <span>In Progress...</span>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <Button 
              onClick={stopActivity}
              className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg transition-colors"
              data-testid={`button-stop-${skillName}`}
            >
              <i className="fas fa-stop mr-2"></i>Stop Activity
            </Button>
            {skill.mastery[currentActivity.id] && (
              <div className="text-sm text-yellow-400">
                Mastery: {skill.mastery[currentActivity.id]}/100 
                ({Math.floor(skill.mastery[currentActivity.id] / 25) * 25}% speed bonus)
              </div>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {activities.map((activity) => {
          const isLocked = skill.level < activity.levelRequired;
          const isActive = currentActivity?.id === activity.id;

          return (
            <div
              key={activity.id}
              onClick={() => !isLocked && !isActive && startActivity(activity.id)}
              className={`
                activity rounded-lg p-4 border-2 cursor-pointer transition-all duration-300
                ${isActive 
                  ? "bg-green-900 bg-opacity-30 border-green-500 animate-pulse" 
                  : isLocked 
                    ? "bg-white bg-opacity-5 border-transparent opacity-50 cursor-not-allowed"
                    : "bg-white bg-opacity-10 hover:bg-opacity-20 border-transparent hover:border-blue-500 hover:border-opacity-50"
                }
              `}
              data-testid={`activity-${activity.id}`}
            >
              <div className="font-bold text-lg mb-2">{activity.name}</div>
              <div className="text-sm opacity-80 mb-2">
                Level {activity.levelRequired} Required
              </div>
              <div className="text-sm">
                XP: {activity.xp} | Time: {activity.time / 1000}s
                {skill.mastery[activity.id] && (
                  <div className="text-yellow-400 text-xs mt-1">
                    Mastery {skill.mastery[activity.id]}/100
                  </div>
                )}
              </div>
              {activity.item && (
                <div className="text-xs opacity-80 mt-1">
                  Produces: {activity.item}
                </div>
              )}
              {isActive && (
                <div className="text-xs text-game-success mt-2">✓ Currently Active</div>
              )}
              {isLocked && (
                <div className="text-xs text-red-400 mt-2">🔒 Locked</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
