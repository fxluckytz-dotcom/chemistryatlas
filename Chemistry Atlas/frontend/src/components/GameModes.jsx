import React, { useState, useEffect } from 'react';
import { elements } from '../mock';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { toast } from '../hooks/use-toast';
import { Brain, Zap, Grid3x3, Target } from 'lucide-react';

const GameModes = ({ defaultTab = 'guess' }) => {
  const [guessGame, setGuessGame] = useState({ element: null, answer: '', score: 0, total: 0 });
  const [flashcard, setFlashcard] = useState({ element: null, flipped: false, index: 0 });
  const [speedGame, setSpeedGame] = useState({ elements: [], currentIndex: 0, answer: '', timeLeft: 60, isActive: false, score: 0 });
  const [memoryGame, setMemoryGame] = useState({ cards: [], flipped: [], matched: [], moves: 0 });

  // Guess the Element Game
  const startGuessGame = () => {
    const randomElement = elements[Math.floor(Math.random() * elements.length)];
    setGuessGame({ ...guessGame, element: randomElement, answer: '' });
  };

  const checkGuess = () => {
    if (guessGame.answer.toLowerCase().trim() === guessGame.element.name.toLowerCase()) {
      toast({ title: 'Correct!', description: `${guessGame.element.name} is right!` });
      setGuessGame({ ...guessGame, score: guessGame.score + 1, total: guessGame.total + 1, answer: '' });
      startGuessGame();
    } else {
      toast({ title: 'Try Again', description: 'Not quite right!', variant: 'destructive' });
      setGuessGame({ ...guessGame, total: guessGame.total + 1, answer: '' });
    }
  };

  // Flashcard Mode
  const startFlashcard = () => {
    setFlashcard({ element: elements[0], flipped: false, index: 0 });
  };

  const nextFlashcard = () => {
    const nextIndex = (flashcard.index + 1) % elements.length;
    setFlashcard({ element: elements[nextIndex], flipped: false, index: nextIndex });
  };

  const previousFlashcard = () => {
    const prevIndex = flashcard.index === 0 ? elements.length - 1 : flashcard.index - 1;
    setFlashcard({ element: elements[prevIndex], flipped: false, index: prevIndex });
  };

  // Speed Mode
  const startSpeedGame = () => {
    const shuffled = [...elements].sort(() => Math.random() - 0.5).slice(0, 10);
    setSpeedGame({ elements: shuffled, currentIndex: 0, answer: '', timeLeft: 60, isActive: true, score: 0 });
  };

  useEffect(() => {
    if (speedGame.isActive && speedGame.timeLeft > 0) {
      const timer = setTimeout(() => {
        setSpeedGame({ ...speedGame, timeLeft: speedGame.timeLeft - 1 });
      }, 1000);
      return () => clearTimeout(timer);
    } else if (speedGame.isActive && speedGame.timeLeft === 0) {
      setSpeedGame({ ...speedGame, isActive: false });
      toast({ title: 'Time\'s Up!', description: `You scored ${speedGame.score}/10` });
    }
  }, [speedGame.timeLeft, speedGame.isActive]);

  const checkSpeedAnswer = () => {
    const currentElement = speedGame.elements[speedGame.currentIndex];
    if (speedGame.answer.toLowerCase().trim() === currentElement.name.toLowerCase()) {
      const newIndex = speedGame.currentIndex + 1;
      if (newIndex < speedGame.elements.length) {
        setSpeedGame({ ...speedGame, score: speedGame.score + 1, currentIndex: newIndex, answer: '' });
        toast({ title: 'Correct!', description: 'Keep going!' });
      } else {
        setSpeedGame({ ...speedGame, isActive: false, score: speedGame.score + 1 });
        toast({ title: 'Completed!', description: `Perfect score: ${speedGame.score + 1}/10` });
      }
    } else {
      toast({ title: 'Wrong!', description: `It was ${currentElement.name}`, variant: 'destructive' });
      setSpeedGame({ ...speedGame, answer: '' });
    }
  };

  // Memory Match Game
  const startMemoryGame = () => {
    const selected = [...elements].sort(() => Math.random() - 0.5).slice(0, 8);
    const cards = [];
    selected.forEach(el => {
      cards.push({ id: `${el.number}-symbol`, content: el.symbol, elementNumber: el.number, type: 'symbol' });
      cards.push({ id: `${el.number}-name`, content: el.name, elementNumber: el.number, type: 'name' });
    });
    const shuffled = cards.sort(() => Math.random() - 0.5);
    setMemoryGame({ cards: shuffled, flipped: [], matched: [], moves: 0 });
  };

  const flipCard = (index) => {
    if (memoryGame.flipped.length === 2 || memoryGame.flipped.includes(index) || memoryGame.matched.includes(index)) {
      return;
    }

    const newFlipped = [...memoryGame.flipped, index];
    setMemoryGame({ ...memoryGame, flipped: newFlipped });

    if (newFlipped.length === 2) {
      const [first, second] = newFlipped;
      const firstCard = memoryGame.cards[first];
      const secondCard = memoryGame.cards[second];

      setTimeout(() => {
        if (firstCard.elementNumber === secondCard.elementNumber && firstCard.type !== secondCard.type) {
          setMemoryGame({
            ...memoryGame,
            matched: [...memoryGame.matched, first, second],
            flipped: [],
            moves: memoryGame.moves + 1
          });
          toast({ title: 'Match!', description: 'Great job!' });
        } else {
          setMemoryGame({
            ...memoryGame,
            flipped: [],
            moves: memoryGame.moves + 1
          });
        }
      }, 1000);
    }
  };

  useEffect(() => {
    startGuessGame();
    startFlashcard();
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-6">
      <Tabs key={defaultTab} defaultValue={defaultTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="guess" className="flex items-center gap-2">
            <Target size={16} /> Guess
          </TabsTrigger>
          <TabsTrigger value="flashcard" className="flex items-center gap-2">
            <Brain size={16} /> Flashcard
          </TabsTrigger>
          <TabsTrigger value="speed" className="flex items-center gap-2">
            <Zap size={16} /> Speed
          </TabsTrigger>
          <TabsTrigger value="memory" className="flex items-center gap-2">
            <Grid3x3 size={16} /> Memory
          </TabsTrigger>
        </TabsList>

        <TabsContent value="guess">
          <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
            <CardHeader>
              <CardTitle>Guess the Element</CardTitle>
              <CardDescription>See the symbol, type the element name</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-sm text-gray-600 mb-2">Score: {guessGame.score} / {guessGame.total}</div>
                {guessGame.element && (
                  <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl p-12 mb-6">
                    <div className="text-7xl font-bold text-gray-900">{guessGame.element.symbol}</div>
                  </div>
                )}
              </div>
              <Input
                value={guessGame.answer}
                onChange={(e) => setGuessGame({ ...guessGame, answer: e.target.value })}
                onKeyPress={(e) => e.key === 'Enter' && checkGuess()}
                placeholder="Type element name..."
                className="text-center text-lg"
              />
              <Button onClick={checkGuess} className="w-full bg-blue-500 hover:bg-blue-600 text-white">
                Submit Answer
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flashcard">
          <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
            <CardHeader>
              <CardTitle>Flashcard Mode</CardTitle>
              <CardDescription>Flip cards to learn elements ({flashcard.index + 1}/118)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {flashcard.element && (
                <div
                  onClick={() => setFlashcard({ ...flashcard, flipped: !flashcard.flipped })}
                  className="relative h-80 cursor-pointer"
                  style={{ perspective: '1000px' }}
                >
                  <div
                    className={`absolute w-full h-full transition-transform duration-500 ${
                      flashcard.flipped ? 'rotate-y-180' : ''
                    }`}
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      className="absolute w-full h-full bg-gradient-to-br from-purple-100 to-purple-200 rounded-3xl flex items-center justify-center shadow-lg"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <div className="text-8xl font-bold text-gray-900">{flashcard.element.symbol}</div>
                    </div>
                    <div
                      className="absolute w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-3xl flex flex-col items-center justify-center p-8 shadow-lg"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <div className="text-4xl font-bold text-gray-900 mb-4">{flashcard.element.name}</div>
                      <div className="text-lg text-gray-700 mb-2">Atomic #: {flashcard.element.number}</div>
                      <div className="text-sm text-gray-600 text-center mt-4">{flashcard.element.fact}</div>
                    </div>
                  </div>
                </div>
              )}
              <div className="flex gap-3">
                <Button onClick={previousFlashcard} variant="outline" className="flex-1">
                  Previous
                </Button>
                <Button onClick={nextFlashcard} className="flex-1 bg-purple-500 hover:bg-purple-600 text-white">
                  Next
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="speed">
          <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
            <CardHeader>
              <CardTitle>Speed Mode</CardTitle>
              <CardDescription>Match 10 elements as fast as possible</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {!speedGame.isActive && speedGame.elements.length === 0 ? (
                <Button onClick={startSpeedGame} className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  Start Speed Challenge
                </Button>
              ) : speedGame.isActive ? (
                <>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-4">
                      Time: {speedGame.timeLeft}s
                    </div>
                    <div className="text-lg text-gray-600 mb-2">
                      Question {speedGame.currentIndex + 1}/10 | Score: {speedGame.score}
                    </div>
                    <div className="bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl p-12 mb-6">
                      <div className="text-7xl font-bold text-gray-900">
                        {speedGame.elements[speedGame.currentIndex]?.symbol}
                      </div>
                    </div>
                  </div>
                  <Input
                    value={speedGame.answer}
                    onChange={(e) => setSpeedGame({ ...speedGame, answer: e.target.value })}
                    onKeyPress={(e) => e.key === 'Enter' && checkSpeedAnswer()}
                    placeholder="Type element name..."
                    className="text-center text-lg"
                    autoFocus
                  />
                  <Button onClick={checkSpeedAnswer} className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    Submit
                  </Button>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="text-2xl font-bold text-gray-800 mb-2">Game Over!</div>
                  <div className="text-lg text-gray-600 mb-4">Final Score: {speedGame.score}/10</div>
                  <Button onClick={startSpeedGame} className="bg-orange-500 hover:bg-orange-600 text-white">
                    Play Again
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="memory">
          <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
            <CardHeader>
              <CardTitle>Memory Match</CardTitle>
              <CardDescription>Match element symbols with their names</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {memoryGame.cards.length === 0 ? (
                <Button onClick={startMemoryGame} className="w-full bg-pink-500 hover:bg-pink-600 text-white">
                  Start Memory Game
                </Button>
              ) : (
                <>
                  <div className="text-center text-lg text-gray-600 mb-4">
                    Moves: {memoryGame.moves} | Matched: {memoryGame.matched.length / 2}/8
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {memoryGame.cards.map((card, index) => {
                      const isFlipped = memoryGame.flipped.includes(index) || memoryGame.matched.includes(index);
                      return (
                        <div
                          key={card.id}
                          onClick={() => flipCard(index)}
                          className={`aspect-square rounded-xl flex items-center justify-center text-center p-2 cursor-pointer transition-all duration-300 ${
                            isFlipped
                              ? 'bg-gradient-to-br from-pink-200 to-pink-300 text-gray-900'
                              : 'bg-gradient-to-br from-gray-200 to-gray-300 hover:from-gray-300 hover:to-gray-400'
                          } ${memoryGame.matched.includes(index) ? 'opacity-50' : ''}`}
                        >
                          <div className={`font-bold ${card.type === 'symbol' ? 'text-3xl' : 'text-sm'}`}>
                            {isFlipped ? card.content : '?'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  {memoryGame.matched.length === memoryGame.cards.length && (
                    <div className="text-center py-4">
                      <div className="text-2xl font-bold text-gray-800 mb-2">Congratulations!</div>
                      <div className="text-lg text-gray-600 mb-4">Completed in {memoryGame.moves} moves</div>
                      <Button onClick={startMemoryGame} className="bg-pink-500 hover:bg-pink-600 text-white">
                        Play Again
                      </Button>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default GameModes;