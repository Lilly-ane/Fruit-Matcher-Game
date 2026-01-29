import React, { useMemo, useState } from "react";
import "./FruitMatcher.css";

const fruits = ["🍎", "🍌", "🍓", "🍒", "🍍", "🍉", "🍇", "🥝"];

function makeShuffledTiles() {
  const shuffled = [...fruits, ...fruits].sort(() => Math.random() - 0.5);
  return shuffled.map((fruit) => ({ fruit, matched: false }));
}

export default function FruitMatcher() {
  const [tiles, setTiles] = useState(() => makeShuffledTiles());
  const [selected, setSelected] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);

  const handleTileClick = (index) => {
    if (selected.length === 2 || tiles[index].matched || selected.includes(index)) return;

    const newSelected = [...selected, index];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setMoves((m) => m + 1);

      const [first, second] = newSelected;
      const isMatch = tiles[first].fruit === tiles[second].fruit;

      if (isMatch) {
        setTiles((prev) =>
          prev.map((tile, idx) =>
            idx === first || idx === second ? { ...tile, matched: true } : tile
          )
        );
        setScore((s) => s + 1);
        setTimeout(() => setSelected([]), 350);
      } else {
        setTimeout(() => setSelected([]), 650);
      }
    }
  };

  const resetGame = () => {
    setTiles(makeShuffledTiles()); // ✅ re-shuffle real
    setScore(0);
    setMoves(0);
    setSelected([]);
  };

  const isWin = score === fruits.length;

  return (
    <div className="game">
      <header className="game__header">
        <div>
          <h1>Fruit Matcher</h1>
          <p className="game__subtitle">Find all pairs 🍓</p>
        </div>

        <div className="stats">
          <div className="stat">
            <span className="stat__label">Score</span>
            <span className="stat__value">{score}/{fruits.length}</span>
          </div>
          <div className="stat">
            <span className="stat__label">Moves</span>
            <span className="stat__value">{moves}</span>
          </div>
        </div>
      </header>

      <div className={`board ${selected.length === 2 ? "board--locked" : ""}`}>
        {tiles.map((tile, idx) => {
          const flipped = tile.matched || selected.includes(idx);
          return (
            <button
              key={idx}
              className={[
                "tile",
                flipped ? "tile--flipped" : "",
                tile.matched ? "tile--matched" : "",
              ].join(" ")}
              onClick={() => handleTileClick(idx)}
              aria-label={flipped ? `Tile ${tile.fruit}` : "Hidden tile"}
            >
              <span className="tile__face tile__face--front">❓</span>
              <span className="tile__face tile__face--back">{tile.fruit}</span>
            </button>
          );
        })}
      </div>

      <footer className="game__footer">
        <button className="btn" onClick={resetGame}>Restart</button>
        {isWin && <div className="win">🎉 You won! Perfect snack memory.</div>}
      </footer>
    </div>
  );
}
