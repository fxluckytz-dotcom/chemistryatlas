import React, { useState, useEffect } from 'react';
import { elements, elementCategories } from '../mock';
import ElementCard from './ElementCard';
import { Check } from 'lucide-react';

const PeriodicTable = () => {
  const [learnedElements, setLearnedElements] = useState([]);
  const [selectedElement, setSelectedElement] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('learnedElements');
    if (saved) {
      setLearnedElements(JSON.parse(saved));
    }
  }, []);

  const toggleLearned = (elementNumber) => {
    const updated = learnedElements.includes(elementNumber)
      ? learnedElements.filter(n => n !== elementNumber)
      : [...learnedElements, elementNumber];
    
    setLearnedElements(updated);
    localStorage.setItem('learnedElements', JSON.stringify(updated));
  };

  const isLearned = (elementNumber) => learnedElements.includes(elementNumber);

  // Standard periodic table layout positions
  const getElementPosition = (number) => {
    const positions = {
      1: [0, 0], 2: [0, 17],
      3: [1, 0], 4: [1, 1], 5: [1, 12], 6: [1, 13], 7: [1, 14], 8: [1, 15], 9: [1, 16], 10: [1, 17],
      11: [2, 0], 12: [2, 1], 13: [2, 12], 14: [2, 13], 15: [2, 14], 16: [2, 15], 17: [2, 16], 18: [2, 17],
      19: [3, 0], 20: [3, 1], 21: [3, 2], 22: [3, 3], 23: [3, 4], 24: [3, 5], 25: [3, 6], 26: [3, 7], 27: [3, 8], 28: [3, 9], 29: [3, 10], 30: [3, 11], 31: [3, 12], 32: [3, 13], 33: [3, 14], 34: [3, 15], 35: [3, 16], 36: [3, 17],
      37: [4, 0], 38: [4, 1], 39: [4, 2], 40: [4, 3], 41: [4, 4], 42: [4, 5], 43: [4, 6], 44: [4, 7], 45: [4, 8], 46: [4, 9], 47: [4, 10], 48: [4, 11], 49: [4, 12], 50: [4, 13], 51: [4, 14], 52: [4, 15], 53: [4, 16], 54: [4, 17],
      55: [5, 0], 56: [5, 1], 57: [5, 2], 72: [5, 3], 73: [5, 4], 74: [5, 5], 75: [5, 6], 76: [5, 7], 77: [5, 8], 78: [5, 9], 79: [5, 10], 80: [5, 11], 81: [5, 12], 82: [5, 13], 83: [5, 14], 84: [5, 15], 85: [5, 16], 86: [5, 17],
      87: [6, 0], 88: [6, 1], 89: [6, 2], 104: [6, 3], 105: [6, 4], 106: [6, 5], 107: [6, 6], 108: [6, 7], 109: [6, 8], 110: [6, 9], 111: [6, 10], 112: [6, 11], 113: [6, 12], 114: [6, 13], 115: [6, 14], 116: [6, 15], 117: [6, 16], 118: [6, 17],
      58: [8, 3], 59: [8, 4], 60: [8, 5], 61: [8, 6], 62: [8, 7], 63: [8, 8], 64: [8, 9], 65: [8, 10], 66: [8, 11], 67: [8, 12], 68: [8, 13], 69: [8, 14], 70: [8, 15], 71: [8, 16],
      90: [9, 3], 91: [9, 4], 92: [9, 5], 93: [9, 6], 94: [9, 7], 95: [9, 8], 96: [9, 9], 97: [9, 10], 98: [9, 11], 99: [9, 12], 100: [9, 13], 101: [9, 14], 102: [9, 15], 103: [9, 16]
    };
    return positions[number] || [0, 0];
  };

  const grid = Array(10).fill(null).map(() => Array(18).fill(null));
  
  elements.forEach(element => {
    const [row, col] = getElementPosition(element.number);
    grid[row][col] = element;
  });

  return (
    <div className="w-full px-4 py-6 max-w-full">
      <div className="flex flex-col items-center gap-6 mb-8">
        <div className="text-center">
          <div className="text-sm text-gray-600 mb-2">Your Progress</div>
          <div className="text-2xl font-semibold text-gray-800">
            {learnedElements.length} / 118 Elements Learned
          </div>
        </div>
        <div className="w-full max-w-4xl bg-white/40 backdrop-blur-sm rounded-full h-4 overflow-hidden border border-gray-200">
          <div 
            className="h-full bg-gradient-to-r from-blue-400 to-blue-500 transition-all duration-500 ease-out"
            style={{ width: `${(learnedElements.length / 118) * 100}%` }}
          />
        </div>
      </div>

      <div className="text-center mb-4">
        <p className="text-sm text-gray-600 bg-blue-50 inline-block px-4 py-2 rounded-full">
          ← Scroll horizontally to see all elements →
        </p>
      </div>

      <div className="w-full overflow-x-auto overflow-y-visible pb-4">
        <div className="min-w-max mx-auto">
          {grid.map((row, rowIndex) => (
            <div key={rowIndex} className="flex gap-1 mb-1">
              {row.map((element, colIndex) => {
                if (!element) {
                  return <div key={colIndex} className="w-14 h-16" />;
                }
                
                const category = elementCategories[element.category];
                const learned = isLearned(element.number);
                
                return (
                  <button
                    key={element.number}
                    onClick={() => setSelectedElement(element)}
                    className="w-14 h-16 rounded-lg transition-all duration-300 hover:scale-110 hover:shadow-lg relative group flex-shrink-0"
                    style={{
                      backgroundColor: category.color,
                      border: learned ? '2px solid #10b981' : '1px solid rgba(0,0,0,0.1)',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    {learned && (
                      <div className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-0.5">
                        <Check size={10} className="text-white" />
                      </div>
                    )}
                    <div className="text-[10px] text-gray-700 font-medium">{element.number}</div>
                    <div className="text-xl font-bold text-gray-900">{element.symbol}</div>
                    <div className="text-[9px] text-gray-600 truncate px-1">{element.name}</div>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
        {Object.entries(elementCategories).map(([key, category]) => (
          <div key={key} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded"
              style={{ backgroundColor: category.color }}
            />
            <span className="text-gray-700">{category.name}</span>
          </div>
        ))}
      </div>

      {selectedElement && (
        <ElementCard
          element={selectedElement}
          isLearned={isLearned(selectedElement.number)}
          onToggleLearned={() => toggleLearned(selectedElement.number)}
          onClose={() => setSelectedElement(null)}
          onNext={() => {
            const currentIndex = elements.findIndex(e => e.number === selectedElement.number);
            const nextElement = elements[(currentIndex + 1) % elements.length];
            setSelectedElement(nextElement);
          }}
        />
      )}
    </div>
  );
};

export default PeriodicTable;