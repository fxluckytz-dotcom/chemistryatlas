import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Atom } from 'lucide-react';
import GameModes from '../components/GameModes';

const QuizPage = () => {
  const location = useLocation();
  const [defaultTab, setDefaultTab] = useState('guess');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab) {
      setDefaultTab(tab);
    }
  }, [location]);

  return (
    <div className="min-h-screen">
      <header className="border-b border-gray-200/50 bg-white/30 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3">
              <Atom size={32} className="text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">Element Atlas</h1>
            </Link>
            <nav className="flex gap-6">
              <Link to="/" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Home
              </Link>
              <Link to="/learn" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Learn
              </Link>
              <Link to="/quiz" className="text-blue-600 font-semibold">
                Quiz
              </Link>
              <Link to="/progress" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Progress
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Test Your Knowledge</h2>
          <p className="text-lg text-gray-600">Choose a game mode and start learning through play</p>
        </div>
        
        <GameModes defaultTab={defaultTab} />
      </main>

      <footer className="border-t border-gray-200/50 bg-white/30 backdrop-blur-md mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-600">
          <p>© 2025 Element Atlas. Learn chemistry beautifully.</p>
        </div>
      </footer>
    </div>
  );
};

export default QuizPage;