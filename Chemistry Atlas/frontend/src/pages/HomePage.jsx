import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Atom, BookOpen, Trophy, Brain } from 'lucide-react';

const HomePage = () => {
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
              <Link to="/quiz" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Quiz
              </Link>
              <Link to="/progress" className="text-gray-700 hover:text-blue-600 transition-colors font-medium">
                Progress
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-16">
        <section className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="bg-gradient-to-br from-blue-500 to-purple-500 w-24 h-24 rounded-3xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
              <Atom size={48} className="text-white" />
            </div>
          </div>
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Master the Periodic Table
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Learn all 118 elements through interactive games, flashcards, and beautiful visualizations.
            Your journey to chemistry mastery starts here.
          </p>
          <Link to="/learn">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg rounded-xl">
              Start Learning
            </Button>
          </Link>
        </section>

        <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <Link to="/learn" className="block">
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200 hover:shadow-lg transition-all cursor-pointer hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-500 rounded-xl flex items-center justify-center mb-3">
                  <BookOpen className="text-white" size={24} />
                </div>
                <CardTitle>Interactive Table</CardTitle>
                <CardDescription>
                  Explore all 118 elements with detailed information and fun facts
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/quiz?tab=flashcard" className="block">
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200 hover:shadow-lg transition-all cursor-pointer hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-500 rounded-xl flex items-center justify-center mb-3">
                  <Brain className="text-white" size={24} />
                </div>
                <CardTitle>Flashcard Mode</CardTitle>
                <CardDescription>
                  Learn at your own pace with beautiful, interactive flashcards
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/quiz?tab=guess" className="block">
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200 hover:shadow-lg transition-all cursor-pointer hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-500 rounded-xl flex items-center justify-center mb-3">
                  <Trophy className="text-white" size={24} />
                </div>
                <CardTitle>Quiz Games</CardTitle>
                <CardDescription>
                  Test your knowledge with multiple game modes and challenges
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link to="/progress" className="block">
            <Card className="bg-white/60 backdrop-blur-sm border-gray-200 hover:shadow-lg transition-all cursor-pointer hover:scale-105">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-xl flex items-center justify-center mb-3">
                  <Atom className="text-white" size={24} />
                </div>
                <CardTitle>Track Progress</CardTitle>
                <CardDescription>
                  Save your progress and watch yourself master all elements
                </CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </section>

        <section className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-12 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to become a chemistry expert?
          </h3>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of learners mastering the periodic table through our beautiful, 
            calm, and effective learning platform.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/learn">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl">
                Start Learning
              </Button>
            </Link>
            <Link to="/quiz">
              <Button variant="outline" className="px-6 py-3 rounded-xl border-gray-300">
                Try a Quiz
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t border-gray-200/50 bg-white/30 backdrop-blur-md mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-600">
          <p>© 2025 Element Atlas. Learn chemistry beautifully.</p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;