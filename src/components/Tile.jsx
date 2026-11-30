import React from "react";
function Tile({ letter, status, isActive }) {
  const tileClass = [
    "tile",
    status ? status.toLowerCase() : "",
    isActive ? "active" : ""
  ].filter(Boolean).join(" ");

  return (
    <div className={tileClass}>
      {letter}
    </div>
  );
}

export default Tile;
