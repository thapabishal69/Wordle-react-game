
import React, { useState } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard";
import { solutionWords } from "./words.js";
function App() {
  const [answer, setAnswer] = useState(
    () => solutionWords[Math.floor(Math.random() * solutionWords.length)]
  );
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [keyStatuses, setKeyStatuses] = useState({});
  const [message, setMessage] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);

  function checkGuess() {
    if (currentGuess.length !== 5) {
      setMessage("Enter a 5-letter word!");
      return;
    }

    const result = Array(5).fill("absent");
    const remaining = answer.split("");

    // Check correct letters first
    for (let i = 0; i < 5; i++) {
      if (currentGuess[i] === answer[i]) {
        result[i] = "correct";
        remaining[i] = null;
      }
    }

    // Check letters in the wrong position
    for (let i = 0; i < 5; i++) {
      if (result[i] !== "correct") {
        const index = remaining.indexOf(currentGuess[i]);

        if (index !== -1) {
          result[i] = "present";
          remaining[index] = null;
        }
      }
    }

    const updatedGuesses = [
      ...pastGuesses,
      { word: currentGuess, result }
    ];

    setPastGuesses(updatedGuesses);

    const updatedKeys = { ...keyStatuses };

    currentGuess.split("").forEach((letter, i) => {
      const status = result[i];
      const previous = updatedKeys[letter];

      if (
        !previous ||
        status === "correct" ||
        (status === "present" && previous === "absent")
      ) {
        updatedKeys[letter] = status;
      }
    });

    setKeyStatuses(updatedKeys);
    setCurrentGuess("");

    if (currentGuess === answer) {
      setWon(true);
      setGameOver(true);
      setMessage("Congratulations! You won!");
    } else if (updatedGuesses.length === 6) {
      setGameOver(true);
      setMessage("Game over! The answer was " + answer);
    } else {
      setMessage("");
    }
  }

  function handleKeyPress(key) {
    if (gameOver) return;

    if (key === "ENTER") {
      checkGuess();
    } else if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      setMessage("");
    } else if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key);
      setMessage("");
    }
  }

  function restartGame() {
    let nextAnswer = answer;

    if (solutionWords.length > 1) {
      while (nextAnswer === answer) {
        nextAnswer =
          solutionWords[Math.floor(Math.random() * solutionWords.length)];
      }
    }

    setAnswer(nextAnswer);
    setCurrentGuess("");
    setPastGuesses([]);
    setKeyStatuses({});
    setMessage("");
    setGameOver(false);
    setWon(false);
  }

  React.useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  });

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the five-letter word in six attempts.</p>
      </header>

      <main>
        <div className="game-info">
          <span>
            Attempts: {pastGuesses.length}/6
          </span>

          <button onClick={restartGame}>
            New Game
          </button>
        </div>

        {message && !gameOver && (
          <div className="message">{message}</div>
        )}

        <GameBoard
          currentGuess={currentGuess}
          pastGuesses={pastGuesses}
        />

        <Keyboard
          onKeyPress={handleKeyPress}
          keyStatuses={keyStatuses}
        />

        {gameOver && (
          <div className="modal-overlay">
            <div className="modal">
              <h2>{won ? "You Won!" : "Game Over!"}</h2>

              <p>
                {won
                  ? "Excellent work!"
                  : "Better luck next time!"}
              </p>

              <h3>
                Answer: <span>{answer}</span>
              </h3>

              <button onClick={restartGame}>
                Play Again
              </button>
            </div>
          </div>
        )}
      </main>

      <footer>
        <p>Wordle React Game | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
