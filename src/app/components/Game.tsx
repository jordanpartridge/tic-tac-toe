// components/Game.tsx
'use client';

import React, { useState } from 'react';
import Board from './Board';

type History = {
  squares: Array<'X' | 'O' | null>;
  position?: number;
};

export default function Game() {
  const [history, setHistory] = useState<History[]>([{ squares: Array(9).fill(null) }]);
  const [stepNumber, setStepNumber] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);

  // Calculate current player
  const currentPlayer = xIsNext ? 'X' : 'O';
  
  // Get current board state
  const current = history[stepNumber];
  
  // Calculate winner
  const { winner, winningLine } = calculateWinner(current.squares);
  
  // Determine status message
  let status;
  if (winner) {
    status = `Winner: ${winner}`;
  } else if (current.squares.every(square => square !== null)) {
    status = 'Draw: Game over';
  } else {
    status = `Next player: ${currentPlayer}`;
  }

  // Handle click on square
  const handleClick = (i: number) => {
    // If game is over or square already filled, do nothing
    if (winner || current.squares[i]) {
      return;
    }

    // Create new squares array with the move
    const newSquares = current.squares.slice();
    newSquares[i] = currentPlayer;

    // Update game state
    setHistory(history.slice(0, stepNumber + 1).concat([{ 
      squares: newSquares,
      position: i
    }]));
    setStepNumber(stepNumber + 1);
    setXIsNext(!xIsNext);
  };

  // Go back to a previous move
  const jumpTo = (step: number) => {
    setStepNumber(step);
    setXIsNext(step % 2 === 0);
  };

  // Reset the game
  const resetGame = () => {
    setHistory([{ squares: Array(9).fill(null) }]);
    setStepNumber(0);
    setXIsNext(true);
  };
  
  // Generate moves list
  const moves = history.map((step, move) => {
    // Skip the first move (initial state)
    if (move === 0) return null;
    
    // Get position of the move (row, col)
    const pos = step.position;
    const row = pos !== undefined ? Math.floor(pos / 3) + 1 : '';
    const col = pos !== undefined ? (pos % 3) + 1 : '';
    
    // Create description text
    const desc = `Go to move #${move} (${row},${col})`;
    
    return (
      <li key={move} className="mb-1">
        <button 
          onClick={() => jumpTo(move)}
          className="px-2 py-1 text-sm bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500 rounded"
        >
          {desc}
        </button>
      </li>
    );
  }).filter(Boolean); // Filter out null entries

  return (
    <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
      <div className="flex flex-col items-center">
        <div className="mb-4 text-xl font-semibold">{status}</div>
        <Board
          squares={current.squares}
          onClick={handleClick}
          winningLine={winningLine}
          disabled={!!winner}
        />
        <button
          onClick={resetGame}
          className="mt-4 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
        >
          Reset Game
        </button>
      </div>
      
      <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <h3 className="text-lg font-medium mb-2">Game History</h3>
        <ol className="list-decimal list-inside">
          {moves.length ? moves : <li className="text-gray-500">No moves yet</li>}
        </ol>
      </div>
    </div>
  );
}

// Helper function to calculate winner
function calculateWinner(squares: Array<'X' | 'O' | null>): { winner: 'X' | 'O' | null, winningLine: number[] } {
  // All possible winning lines (rows, columns, diagonals)
  const lines = [
    [0, 1, 2], // top row
    [3, 4, 5], // middle row
    [6, 7, 8], // bottom row
    [0, 3, 6], // left column
    [1, 4, 7], // middle column
    [2, 5, 8], // right column
    [0, 4, 8], // diagonal top-left to bottom-right
    [2, 4, 6], // diagonal top-right to bottom-left
  ];

  // Check all possible winning lines
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    // If all three squares have the same value (X or O), we have a winner
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a] as 'X' | 'O', winningLine: lines[i] };
    }
  }

  // No winner yet
  return { winner: null, winningLine: [] };
}
