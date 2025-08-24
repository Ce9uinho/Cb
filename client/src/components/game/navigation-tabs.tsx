import { Button } from "@/components/ui/button";

interface NavigationTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: "woodcutting", label: "🪓 Woodcutting" },
  { id: "fishing", label: "🎣 Fishing" },
  { id: "mining", label: "⛏️ Mining" },
  { id: "cooking", label: "🍳 Cooking" },
  { id: "smithing", label: "🔨 Smithing" },
  { id: "magic", label: "🔮 Magic" },
  { id: "farming", label: "🌱 Farming" },
  { id: "combat", label: "⚔️ Combat" },
  { id: "equipment", label: "🛡️ Equipment" },
  { id: "achievements", label: "🏆 Achievements" },
  { id: "inventory", label: "🎒 Inventory" },
  { id: "wiki", label: "📖 Wiki" },
];

export default function NavigationTabs({ activeTab, onTabChange }: NavigationTabsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-6">
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`px-4 py-2 rounded-lg transition-all ${
            activeTab === tab.id
              ? "bg-white bg-opacity-30"
              : "bg-white bg-opacity-10 hover:bg-opacity-20"
          }`}
          data-testid={`tab-${tab.id}`}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
}
