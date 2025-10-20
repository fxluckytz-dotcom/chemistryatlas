import React from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { elementCategories } from '../mock';
import { Check, X, ChevronRight } from 'lucide-react';

const ElementCard = ({ element, isLearned, onToggleLearned, onClose, onNext }) => {
  const category = elementCategories[element.category];

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white/80 backdrop-blur-xl border-gray-200">
        <DialogHeader>
          <DialogTitle className="text-2xl font-semibold text-gray-800">
            {element.name}
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div 
            className="flex items-center justify-center w-full h-32 rounded-2xl shadow-lg"
            style={{ backgroundColor: category.color }}
          >
            <div className="text-center">
              <div className="text-6xl font-bold text-gray-900">{element.symbol}</div>
              <div className="text-sm text-gray-700 mt-1">Atomic Number: {element.number}</div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Category</span>
              <Badge 
                className="text-gray-900 border-gray-300"
                style={{ backgroundColor: category.color }}
              >
                {category.name}
              </Badge>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-600">Atomic Mass</span>
              <span className="text-sm text-gray-900 font-semibold">{element.mass}</span>
            </div>

            <div className="pt-3 border-t border-gray-200">
              <div className="text-sm font-medium text-gray-600 mb-2">Fun Fact</div>
              <p className="text-sm text-gray-700 leading-relaxed">{element.fact}</p>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              onClick={onToggleLearned}
              className={`flex-1 ${
                isLearned 
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white' 
                  : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
            >
              {isLearned ? (
                <>
                  <Check className="mr-2 h-4 w-4" /> Learned
                </>
              ) : (
                <>
                  <X className="mr-2 h-4 w-4" /> Mark as Learned
                </>
              )}
            </Button>
            
            <Button
              onClick={onNext}
              variant="outline"
              className="px-4"
            >
              <ChevronRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ElementCard;