import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function WikiTab() {
  const [activeSection, setActiveSection] = useState("getting-started");

  const sections = [
    { id: "getting-started", label: "🌟 Getting Started", icon: "🌟" },
    { id: "skills", label: "💪 Skills Guide", icon: "💪" },
    { id: "combat", label: "⚔️ Combat System", icon: "⚔️" },
    { id: "equipment", label: "🛡️ Equipment Guide", icon: "🛡️" },
    { id: "achievements", label: "🏆 Achievements", icon: "🏆" },
    { id: "prestige", label: "👑 Prestige System", icon: "👑" },
  ];

  const renderSection = () => {
    switch (activeSection) {
      case "getting-started":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">🌟 Getting Started</h2>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">Welcome to Idle Adventure!</h3>
              <p className="mb-4">
                Idle Adventure is an incremental RPG where you progress through various skills, 
                combat enemies, and unlock achievements. Your character continues to progress 
                even when you're not actively playing!
              </p>
              
              <h4 className="font-bold mb-2">First Steps:</h4>
              <ol className="list-decimal list-inside space-y-1 text-sm">
                <li>Start with Woodcutting - click on "Normal Tree" to begin cutting</li>
                <li>Gain experience and level up your skills</li>
                <li>Earn gold by selling your gathered resources</li>
                <li>Once you reach Level 5, try Combat to fight enemies</li>
                <li>Check out other skills like Fishing and Mining</li>
              </ol>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">Game Mechanics</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold mb-2">Experience Points (XP)</h4>
                  <p className="text-sm">Each activity gives XP. Accumulate XP to level up and unlock new activities.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Gold</h4>
                  <p className="text-sm">Earned by selling resources or defeating enemies. Used for equipment and upgrades.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Auto-Progress</h4>
                  <p className="text-sm">Once started, activities continue automatically until you stop them or run out of resources.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-2">Achievements</h4>
                  <p className="text-sm">Complete various challenges to earn achievement points and unlock bonuses.</p>
                </div>
              </div>
            </div>
          </div>
        );

      case "skills":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">💪 Skills Guide</h2>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">🪓 Woodcutting</h3>
              <p className="mb-3">Cut various trees to gain experience and wood resources. Higher level trees give more XP and valuable wood.</p>
              <div className="text-sm space-y-1">
                <div><strong>Normal Tree:</strong> Level 1 | 5 XP | 3s</div>
                <div><strong>Oak Tree:</strong> Level 5 | 7 XP | 4s</div>
                <div><strong>Magic Tree:</strong> Level 50 | 85 XP | 15s</div>
              </div>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">🎣 Fishing</h3>
              <p className="mb-3">Catch fish for food and cooking ingredients. Some rare fish can only be caught at higher levels.</p>
              <div className="text-sm space-y-1">
                <div><strong>Shrimp:</strong> Level 1 | 5 XP | 4s</div>
                <div><strong>Trout:</strong> Level 18 | 15 XP | 6s</div>
                <div><strong>Shark:</strong> Level 60 | 95 XP | 20s</div>
              </div>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">🍳 Cooking</h3>
              <p className="mb-3">Cook raw food into meals that restore health. Essential for surviving harder combat encounters.</p>
              <div className="text-sm space-y-1">
                <div><strong>Cooked Shrimp:</strong> Heals 5 HP | Requires: Raw Shrimp</div>
                <div><strong>Bread:</strong> Heals 8 HP | Requires: Wheat</div>
                <div><strong>Cake:</strong> Heals 25 HP | Requires: Wheat + Milk</div>
              </div>
            </div>
          </div>
        );

      case "combat":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">⚔️ Combat System</h2>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">How Combat Works</h3>
              <p className="mb-4">Combat is turn-based with automatic progression. Your attack and defense stats determine damage dealt and received.</p>
              
              <h4 className="font-bold mb-2">Combat Stats:</h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li><strong>Attack:</strong> Determines damage dealt to enemies</li>
                <li><strong>Defense:</strong> Reduces incoming damage</li>
                <li><strong>Health:</strong> Your life points - reach 0 and combat stops</li>
                <li><strong>Combat Level:</strong> Unlocks stronger enemies and equipment</li>
              </ul>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">Enemy Types</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-green-400">👹 Goblin (Level 1-15)</h4>
                  <p className="text-sm">Weak enemies perfect for beginners. Low health but quick to defeat.</p>
                </div>
                <div>
                  <h4 className="font-bold text-yellow-400">🧌 Orc (Level 10-25)</h4>
                  <p className="text-sm">Stronger enemies with more health and better rewards.</p>
                </div>
                <div>
                  <h4 className="font-bold text-red-400">🐉 Dragon (Level 40+)</h4>
                  <p className="text-sm">Powerful boss enemies with massive health and epic rewards.</p>
                </div>
                <div>
                  <h4 className="font-bold text-purple-400">👑 Raid Boss (Level 60+)</h4>
                  <p className="text-sm">Ultimate challenge requiring the best equipment and strategy.</p>
                </div>
              </div>
            </div>
          </div>
        );
        
      case "mastery":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">⭐ Mastery System</h2>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">How Mastery Works</h3>
              <p className="mb-4">
                Every time you complete an activity, you gain 1 mastery level for that specific activity. 
                Mastery provides speed bonuses, making activities faster as you become more skilled.
              </p>
              
              <div className="bg-black bg-opacity-20 rounded-lg p-4 mb-4">
                <h4 className="font-bold mb-2 text-yellow-400">Mastery Benefits:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li><strong>Level 0-24:</strong> 1x speed (normal speed)</li>
                  <li><strong>Level 25-49:</strong> 1.25x speed (25% faster)</li>
                  <li><strong>Level 50-74:</strong> 1.5x speed (50% faster)</li>
                  <li><strong>Level 75-99:</strong> 1.75x speed (75% faster)</li>
                  <li><strong>Level 100:</strong> 2x speed (100% faster)</li>
                </ul>
              </div>
              
              <div className="bg-purple-900 bg-opacity-30 border border-purple-500 rounded-lg p-4">
                <h4 className="font-bold mb-2 text-purple-300">⚡ Speed Progression</h4>
                <p className="text-sm">
                  At mastery level 100, you complete activities twice as fast! This makes 
                  high-level content much more efficient and rewarding.
                </p>
              </div>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">Training Strategy</h3>
              <div className="space-y-3">
                <div className="bg-blue-900 bg-opacity-30 border border-blue-500 rounded-lg p-3">
                  <h4 className="font-bold text-blue-300 mb-2">Single-Skill Focus</h4>
                  <p className="text-sm">
                    You can only train one skill at a time. Choose wisely based on your current goals:
                    equipment upgrades, combat preparation, or resource gathering.
                  </p>
                </div>
                
                <div className="bg-green-900 bg-opacity-30 border border-green-500 rounded-lg p-3">
                  <h4 className="font-bold text-green-300 mb-2">Optimal Mastery Path</h4>
                  <p className="text-sm">
                    Focus on mastering lower-level activities first for consistent speed bonuses, 
                    then progress to higher-level content for better XP and rewards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
        
      case "equipment":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">🛡️ Equipment Guide</h2>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">Equipment Types</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-red-400 mb-2">⚔️ Weapons</h4>
                  <p className="text-sm mb-2">Increase your attack power for combat.</p>
                  <div className="text-xs space-y-1">
                    <div>Bronze Sword (+2 Attack)</div>
                    <div>Iron Sword (+5 Attack)</div>
                    <div>Mithril Sword (+10 Attack)</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-blue-400 mb-2">🛡️ Armor & Shields</h4>
                  <p className="text-sm mb-2">Provide defense against enemy attacks.</p>
                  <div className="text-xs space-y-1">
                    <div>Leather Armor (+1 Defense)</div>
                    <div>Chain Mail (+3 Defense)</div>
                    <div>Plate Armor (+6 Defense)</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">Upgrade Path</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Bronze Equipment</span>
                  <span className="text-green-400">Level 1+ | Basic stats</span>
                </div>
                <div className="flex justify-between">
                  <span>Iron Equipment</span>
                  <span className="text-yellow-400">Level 20+ | Good stats</span>
                </div>
                <div className="flex justify-between">
                  <span>Mithril Equipment</span>
                  <span className="text-purple-400">Level 50+ | Great stats</span>
                </div>
                <div className="flex justify-between">
                  <span>Adamant Equipment</span>
                  <span className="text-red-400">Level 70+ | Elite stats</span>
                </div>
              </div>
            </div>
          </div>
        );
        
      case "achievements":
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold mb-6">🏆 Achievements</h2>
            
            <div className="bg-white bg-opacity-10 rounded-lg p-4">
              <h3 className="text-xl font-bold mb-3">Achievement Categories</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-bold text-green-400 mb-2">💪 Skills</h4>
                  <div className="text-sm space-y-1">
                    <div>First Cut - Cut your first tree (50 pts)</div>
                    <div>Lumberjack - Cut 100 trees (100 pts)</div>
                    <div>Master - Reach level 99 in any skill (1000 pts)</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-red-400 mb-2">⚔️ Combat</h4>
                  <div className="text-sm space-y-1">
                    <div>Warrior - Defeat 50 enemies (150 pts)</div>
                    <div>Dragon Slayer - Defeat Ancient Dragon (500 pts)</div>
                    <div>Survivor - Survive 100 encounters (100 pts)</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-yellow-400 mb-2">💰 Progression</h4>
                  <div className="text-sm space-y-1">
                    <div>First Gold - Earn first gold coin (25 pts)</div>
                    <div>Rich - Accumulate 10,000 gold (200 pts)</div>
                    <div>Millionaire - Reach 1,000,000 gold (1000 pts)</div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-purple-400 mb-2">🌟 Special</h4>
                  <div className="text-sm space-y-1">
                    <div>Legendary - Reach total level 500 (500 pts)</div>
                    <div>Completionist - Unlock all achievements (2000 pts)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return <div>Section not found</div>;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Wiki Navigation */}
      <div className="lg:w-1/4">
        <div className="bg-black bg-opacity-20 rounded-lg p-4 sticky top-4">
          <h3 className="text-xl font-bold mb-4">📖 Wiki Contents</h3>
          <nav className="space-y-2">
            {sections.map((section) => (
              <Button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`text-left w-full p-2 rounded transition-all ${
                  activeSection === section.id
                    ? "bg-white bg-opacity-20"
                    : "hover:bg-white hover:bg-opacity-10"
                }`}
                data-testid={`wiki-nav-${section.id}`}
              >
                {section.label}
              </Button>
            ))}
          </nav>
        </div>
      </div>
      
      {/* Wiki Content */}
      <div className="lg:w-3/4">
        <div className="bg-black bg-opacity-20 rounded-lg p-6">
          {renderSection()}
        </div>
      </div>
    </div>
  );
}
