import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const players = ["Red", "Green", "Blue", "Yellow"];

export default function LudoGame() {
  const [dice, setDice] = useState(1);
  const [turn, setTurn] = useState(0);
  const [positions, setPositions] = useState({ Red: 0, Green: 0, Blue: 0, Yellow: 0 });

  const rollDice = () => {
    const newDice = Math.floor(Math.random() * 6) + 1;
    setDice(newDice);
    movePlayer(players[turn], newDice);
    setTurn((turn + 1) % 4);
  };

  const movePlayer = (player, steps) => {
    setPositions((prev) => ({ ...prev, [player]: prev[player] + steps }));
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-6">
      <h1 className="text-3xl font-bold">Ludo Game</h1>
      <motion.div animate={{ rotate: [0, 360] }} className="text-5xl">
        🎲 {dice}
      </motion.div>
      <Button onClick={rollDice}>Roll Dice</Button>
      <h2 className="text-xl">Current Turn: {players[turn]}</h2>
      <div className="grid grid-cols-2 gap-4 mt-4 text-center">
        {players.map((player) => (
          <div key={player} className="p-4 border rounded bg-gray-100">
            <h3 className="font-bold" style={{ color: player.toLowerCase() }}>{player}</h3>
            <p>Position: {positions[player]}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
