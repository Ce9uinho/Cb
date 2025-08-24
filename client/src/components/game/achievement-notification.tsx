import { useState, useEffect } from "react";

interface AchievementNotificationProps {
  achievement?: {
    name: string;
    description: string;
    icon: string;
  };
}

export default function AchievementNotification({ achievement }: AchievementNotificationProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (achievement) {
      setIsVisible(true);
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [achievement]);

  if (!achievement || !isVisible) return null;

  return (
    <div 
      className={`
        fixed top-4 right-4 bg-green-900 border-2 border-green-500 rounded-lg p-4 max-w-sm z-50
        transition-transform duration-300 ease-in-out
        ${isVisible ? 'translate-x-0' : 'translate-x-full'}
      `}
      data-testid="achievement-notification"
    >
      <div className="flex items-center mb-2">
        <span className="text-2xl mr-3">{achievement.icon}</span>
        <div className="font-bold text-green-400">Achievement Unlocked!</div>
      </div>
      <div className="text-sm" data-testid="text-achievement-name">{achievement.name}</div>
      <div className="text-xs opacity-80" data-testid="text-achievement-description">
        {achievement.description}
      </div>
    </div>
  );
}
