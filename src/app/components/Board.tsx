// components/Board.tsx
'use client';

import React from 'react';
import Square from './Square';

type BoardProps = {
  squares: Array<'X' | 'O' | null>;
  onClick: (i: number) => void;
  winningLine?: number[];
  disabled?: boolean;
};

export default function Board({ squares, onClick, winningLine = [], disabled = false }: BoardProps) {
  const renderSquare = (i: number) => {
    const isWinningSquare = winningLine.includes(i);
    
    return (
      <div 
        key={i} 
        className={`aspect-square ${isWinningSquare ? 'bg-green-100 dark:bg-green-900' : 'bg-white dark:bg-gray-700'} rounded-lg shadow-md`}
      >
        <Square
          value={squares[i]}
          onClick={() => onClick(i)}
          disabled={disabled || squares[i] !== null}
        />
      </div>
    );
  };

  return (
    <div className="grid grid-cols-3 gap-2 w-80 h-80">
      {Array(9).fill(null).map((_, i) => renderSquare(i))}
    </div>
  );
}
