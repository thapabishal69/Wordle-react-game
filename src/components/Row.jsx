import React from "react";
import Tile from "./Tile";

function Row({ guess, result, isActive }) {
  return (
    <div className="game-row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ""}
          status={result?.[index] || ""}
          isActive={isActive && index === guess.length}
        />
      ))}
    </div>
  );
}

export default Row;
