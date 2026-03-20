import { useState } from "react";
import "./App.css";

function App() {
  const [box, setBox] = useState(Array(9).fill(null));
  const [player1, setPlayer1] = useState([]);
  const [player2, setplayer2] = useState([]);
  const [active, isActive] = useState(true);
  const [winner, setWinner] = useState(null);

  const winningPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const checkWinner = (moves) => {
    return winningPattern.some((pattern) =>
      pattern.every((index) => moves.includes(index))
    );
  };

  const handleClick = (index) => {
    if (box[index] || winner) return;

    const newBoard = [...box];
    newBoard[index] = active ? "X" : "O";
    setBox(newBoard);

    const updatedMoves = active ? [...player1, index] : [...player2, index];
    active ? setPlayer1(updatedMoves) : setplayer2(updatedMoves);

    if (checkWinner(updatedMoves)) {
      setWinner(`${active ? "Player 1 (X)" : "Player 2 (O)"} Wins!`);
    } else if (newBoard.every(Boolean)) {
      setWinner("Game Tie");
    }

    isActive(!active);
  };

  const handleClear = () => {
    setBox(Array(9).fill(null));
    setPlayer1([]);
    setplayer2([]);
    isActive(true);
    setWinner(null);
  };

  return (
    <div className="game-container">
      <h1 className="game-heading">
        {winner || `Turn: ${active ? "Player 1 (X)" : "Player 2 (O)"}`}
      </h1>
      <div className="game-grid">
        {box.map((value, index) => (
          <div key={index} onClick={() => handleClick(index)} className="box">
            {value}
          </div>
        ))}
      </div>
      <div className="reset-button-container">
        <button onClick={handleClear} className="reset-button">
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;