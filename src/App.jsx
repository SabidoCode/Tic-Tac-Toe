import React, { useState, useEffect } from "react"; 

// Temas de emojis
const emojiThemes = {
  animal: {
    X: "🐰",
    O: "🦊"
  },
  bird: {
    X: "🐦",
    O: "🦅"
  }
};

// ---------- COMPONENTE SQUARE ----------
function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

// ---------- COMPONENTE BOARD ----------
function Board({ size, squares, xIsNext, onPlay, theme }) {
  function handleClick(i) {
    if (calculateWinner(squares, size) || squares[i]) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? "X" : "O";
    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares, size);
  let status = winner
    ? "Ganador: " + emojiThemes[theme][winner]
    : "Turno de: " + emojiThemes[theme][xIsNext ? "X" : "O"];

  return (
    <>
      <div className="status">{status}</div>

      {/* Render dinámico del tablero */}
      {Array.from({ length: size }).map((_, rowIndex) => (
        <div key={rowIndex} className="board-row">
          {Array.from({ length: size }).map((_, colIndex) => {
            const index = rowIndex * size + colIndex;

            return (
              <Square
                key={index}
                value={
                  squares[index]
                    ? emojiThemes[theme][squares[index]]
                    : ""
                }
                onSquareClick={() => handleClick(index)}
              />
            );
          })}
        </div>
      ))}
    </>
  );
}

// ---------- COMPONENTE PRINCIPAL GAME ----------
export default function Game() {
  const [size, setSize] = useState(3); 
  const [history, setHistory] = useState([Array(3 * 3).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);

  // Tema actual de emojis
  const [theme, setTheme] = useState("animal");

  const squares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;

  // --------------------------------------------------------
  // 🔥 EASTER EGG: Código Konami
  // --------------------------------------------------------
    // Código secreto simplificado: ↑ ↑ ↓ ↓
  const konamiCode = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown"
  ];


  const [konamiIndex, setKonamiIndex] = useState(0);

  function handleKeyPress(event) {
    const key = event.key;

    if (key === konamiCode[konamiIndex]) {
      const nextIndex = konamiIndex + 1;

      if (nextIndex === konamiCode.length) {
        alert("🎉 EASTER EGG ACTIVADO 🎉\n\nFernando Sabido Quijano\nMatrícula: 66744\nGrupo: 5°A");
        setKonamiIndex(0);
      } else {
        setKonamiIndex(nextIndex);
      }
    } else {
      setKonamiIndex(0);
    }
  }

  // Detectar teclas
  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [konamiIndex]);
  // --------------------------------------------------------

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  function handleSizeChange(e) {
    const newSize = Number(e.target.value);
    setSize(newSize);

    // Reset del juego con nuevo tamaño
    setHistory([Array(newSize * newSize).fill(null)]);
    setCurrentMove(0);
  }

  return (
    <div className="game">

      <div className="game-controls">
        
        {/* SELECTOR DE TAMAÑO */}
        <label>Tamaño del tablero: </label>
        <select value={size} onChange={handleSizeChange}>
          <option value="3">3 x 3</option>
          <option value="4">4 x 4</option>
          <option value="5">5 x 5</option>
          <option value="6">6 x 6</option>
        </select>

        <br /><br />

        {/* SELECTOR DE TEMA */}
        <label>Tema de emojis: </label>
        <select value={theme} onChange={(e) => setTheme(e.target.value)}>
          <option value="animal">🐰 vs 🦊 Animales</option>
          <option value="bird">🐦 vs 🦅 Aves</option>
        </select>
      </div>

      <div className="game-board">
        <Board
          size={size}
          squares={squares}
          xIsNext={xIsNext}
          onPlay={handlePlay}
          theme={theme}
        />
      </div>

      <div className="game-info">
        <ol>
          {history.map((_, move) => {
            const desc =
              move === 0 ? "Ir al inicio del juego" : "Ir a la jugada #" + move;

            return (
              <li key={move}>
                <button onClick={() => jumpTo(move)}>{desc}</button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

// ---------- FUNCIÓN PARA CALCULAR GANADOR ----------
function calculateWinner(squares, size) {
  const lines = [];

  // Filas
  for (let i = 0; i < size; i++) {
    const row = [];
    for (let j = 0; j < size; j++) {
      row.push(i * size + j);
    }
    lines.push(row);
  }

  // Columnas
  for (let i = 0; i < size; i++) {
    const col = [];
    for (let j = 0; j < size; j++) {
      col.push(j * size + i);
    }
    lines.push(col);
  }

  // Diagonal principal
  const diag1 = [];
  for (let i = 0; i < size; i++) {
    diag1.push(i * size + i);
  }
  lines.push(diag1);

  // Diagonal inversa
  const diag2 = [];
  for (let i = 0; i < size; i++) {
    diag2.push(i * size + (size - 1 - i));
  }
  lines.push(diag2);

  for (let line of lines) {
    const first = squares[line[0]];
    if (first && line.every((index) => squares[index] === first)) {
      return first;
    }
  }

  return null;
}
