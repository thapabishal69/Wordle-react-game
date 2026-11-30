import React from "react";
import Row from "./Row";

function GameBoard({ currentGuess, pastGuesses }) {
  const rows = [];

  for (let i = 0; i < 6; i++) {
    if (i < pastGuesses.length) {
      rows.push({
        guess: pastGuesses[i].word,
        result: pastGuesses[i].result
      });
    } else if (i === pastGuesses.length) {
      rows.push({
        guess: currentGuess,
        result: null
      });
    } else {
      rows.push({
        guess: "",
        result: null
      });
    }
  }

  return (
    <div className="game-board">
      {rows.map((row, index) => (
        <Row
          key={index}
          guess={row.guess}
          result={row.result}
          isActive={index === pastGuesses.length}
        />
      ))}
    </div>
  );
}

export default GameBoard;