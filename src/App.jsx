import { useState } from "react";
import StateGames from "./components/StateGames";
import GamePlay from "./components/GamePlay";

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);

  const toggleGamePlay = () => {
    setIsGameStarted((prev) => !prev);
  };

  return (
    <>{isGameStarted ? <GamePlay /> : <StateGames toggle={toggleGamePlay} />}</>
  );
}

export default App;
