import { Button } from "@/components/ui/button";

interface GameHeaderProps {
  onSave: () => void;
  onLoad: () => void;
  onPrestige: () => void;
}

export default function GameHeader({ onSave, onLoad, onPrestige }: GameHeaderProps) {
  return (
    <div className="text-center mb-8">
      <h1 
        className="text-4xl md:text-5xl font-bold mb-4"
        style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}
      >
        🌟 Idle Adventure - Enhanced Edition 🌟
      </h1>
      <div className="flex justify-center gap-4 mb-4">
        <Button
          onClick={onSave}
          className="bg-game-success hover:bg-green-600 px-4 py-2 rounded-lg transition-colors"
          data-testid="button-save-game"
        >
          <i className="fas fa-save mr-2"></i>Save Game
        </Button>
        <Button
          onClick={onLoad}
          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition-colors"
          data-testid="button-load-game"
        >
          <i className="fas fa-upload mr-2"></i>Load Game
        </Button>
        <Button
          onClick={onPrestige}
          className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg transition-colors"
          data-testid="button-prestige"
        >
          <i className="fas fa-crown mr-2"></i>Prestige
        </Button>
      </div>
    </div>
  );
}
