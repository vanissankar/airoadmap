import React from 'react';
import { getRandomQuote } from '../utils/roadmapGenerator';

export const MotivationalQuote = () => {
  const [quote, setQuote] = React.useState('');

  React.useEffect(() => {
    setQuote(getRandomQuote());
  }, []);

  const handleNewQuote = () => {
    setQuote(getRandomQuote());
  };

  return (
    <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-6 text-white text-center shadow-xl hover:shadow-2xl transition-shadow">
      <p className="text-lg font-semibold italic mb-4">"{quote}"</p>
      <button
        onClick={handleNewQuote}
        className="mt-3 px-4 py-2 bg-white bg-opacity-20 hover:bg-opacity-30 rounded-lg transition-all transform hover:scale-105"
      >
        New Quote
      </button>
    </div>
  );
};
