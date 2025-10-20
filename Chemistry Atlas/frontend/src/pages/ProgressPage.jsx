import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Atom, Award, TrendingUp, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { elements, elementCategories } from '../mock';

const ProgressPage = () => {
  const [learnedElements, setLearnedElements] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('learnedElements');
    if (saved) {
      setLearnedElements(JSON.parse(saved));
    }
  }, []);

  const percentage = ((learnedElements.length / 118) * 100).toFixed(1);
  
  const categoryProgress = Object.keys(elementCategories).map(category => {
    const categoryElements = elements.filter(el => el.category === category);
    const learned = categoryElements.filter(el => learnedElements.includes(el.number)).length;
    return {
      category: elementCategories[category].name,
      color: elementCategories[category].color,
      learned,
      total: categoryElements.length,
      percentage: ((learned / categoryElements.length) * 100).toFixed(0)
    };
  });

  const achievements = [
    { title: 'First Element', description: 'Learn your first element', unlocked: learnedElements.length >= 1 },
    { title: 'Getting Started', description: 'Learn 10 elements', unlocked: learnedElements.length >= 10 },
    { title: 'Quarter Master', description: 'Learn 25% of elements', unlocked: learnedElements.length >= 30 },
    { title: 'Half Way There', description: 'Learn 50% of elements', unlocked: learnedElements.length >= 59 },
    { title: 'Almost There', description: 'Learn 75% of elements', unlocked: learnedElements.length >= 89 },
    { title: 'Chemistry Master', description: 'Learn all 118 elements', unlocked: learnedElements.length === 118 }
  ];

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
              <Link to="/progress" className="text-blue-600 font-semibold">
                Progress
              </Link>
            </nav>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-3">Your Learning Progress</h2>
          <p className="text-lg text-gray-600">Track your journey to mastering the periodic table</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="text-emerald-500" size={20} />
                Elements Learned
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">{learnedElements.length}</div>
              <div className="text-sm text-gray-600">out of 118 elements</div>
            </CardContent>
          </Card>

          <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="text-blue-500" size={20} />
                Completion Rate
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">{percentage}%</div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-emerald-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Award className="text-yellow-500" size={20} />
                Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-gray-900">
                {achievements.filter(a => a.unlocked).length}
              </div>
              <div className="text-sm text-gray-600">out of {achievements.length} unlocked</div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-white/60 backdrop-blur-sm border-gray-200 mb-12">
          <CardHeader>
            <CardTitle>Progress by Category</CardTitle>
            <CardDescription>See how you're doing in each element group</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryProgress.map((cat, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-4 h-4 rounded"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="font-medium text-gray-900">{cat.category}</span>
                    </div>
                    <span className="text-sm text-gray-600">
                      {cat.learned}/{cat.total} ({cat.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${cat.percentage}%`,
                        backgroundColor: cat.color
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white/60 backdrop-blur-sm border-gray-200">
          <CardHeader>
            <CardTitle>Achievements</CardTitle>
            <CardDescription>Unlock badges as you progress</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    achievement.unlocked 
                      ? 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-400' 
                      : 'bg-gray-50 border-gray-300 opacity-60'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${
                      achievement.unlocked ? 'bg-yellow-400' : 'bg-gray-300'
                    }`}>
                      <Award size={20} className={achievement.unlocked ? 'text-white' : 'text-gray-500'} />
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-gray-900 mb-1">{achievement.title}</div>
                      <div className="text-sm text-gray-600">{achievement.description}</div>
                      {achievement.unlocked && (
                        <Badge className="mt-2 bg-emerald-500 text-white">Unlocked</Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </main>

      <footer className="border-t border-gray-200/50 bg-white/30 backdrop-blur-md mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center text-gray-600">
          <p>© 2025 Element Atlas. Learn chemistry beautifully.</p>
        </div>
      </footer>
    </div>
  );
};

export default ProgressPage;