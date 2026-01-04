// components/Square.tsx
'use client';

import React from 'react';

type SquareProps = {
  value: 'X' | 'O' | null;
  onClick: () => void;
  disabled?: boolean;
};

export default function Square({ value, onClick, disabled = false }: SquareProps) {
  return (
    <button
      className={`w-full h-full rounded-lg flex items-center justify-center text-4xl font-bold transition-all
                 ${disabled ? 'cursor-not-allowed opacity-80' : 'hover:bg-gray-100 hover:-translate-y-1'}
                 ${value === 'X' ? 'text-blue-600' : value === 'O' ? 'text-red-600' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {value}
    </button>
  );
}