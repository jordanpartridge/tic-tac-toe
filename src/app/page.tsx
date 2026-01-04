// app/page.tsx
import Game from './components/Game';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 bg-gray-100 dark:bg-gray-900">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2 text-gray-800 dark:text-white">Tic Tac Toe</h1>
        <p className="text-gray-600 dark:text-gray-300">A classic game built with Next.js</p>
      </header>
      
      <main>
        <Game />
      </main>
      
      <footer className="mt-12 text-sm text-gray-500 dark:text-gray-400">
        Built by Jordan with Next.js and React
      </footer>
    </div>
  );
}
