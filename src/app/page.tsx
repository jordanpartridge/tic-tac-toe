export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 dark:bg-gray-800">
      <h1 className="text-4xl font-bold mb-8 text-gray-800 dark:text-white">Tic Tac Toe</h1>
      
      {/* Your game board will go here */}
      <div className="grid grid-cols-3 gap-2 w-80 h-80">
        {/* This is where you'll create your 9 squares */}
        {[...Array(9)].map((_, index) => (
          <button
            key={index}
            className="bg-white dark:bg-gray-700 rounded-lg shadow-md flex items-center justify-center text-4xl font-bold hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors"
          >
            {/* Empty for now */}
          </button>
        ))}
      </div>
    </div>
  );
}