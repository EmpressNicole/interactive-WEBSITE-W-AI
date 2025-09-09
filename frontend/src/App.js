import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { Moon, Droplets, BookOpen, Sparkles, Heart, Leaf, Crown, Flame, Sun } from "lucide-react";
import MoonTracker from "./components/MoonTracker";
import DailyGuidance from "./components/DailyGuidance";
import WaterTracker from "./components/WaterTracker";
import SexualWellness from "./components/SexualWellness";
import { mockVeganRecipes, getCurrentMoonPhase } from "./mockData";

const HomePage = () => {
  const currentPhase = getCurrentMoonPhase();
  const [theme, setTheme] = useState('light'); // Theme toggle state
  
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const themeClasses = theme === 'light' 
    ? 'bg-white text-black' 
    : 'bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 text-white';
  
  return (
    <div className={`min-h-screen ${themeClasses} relative`}>
      {/* Regal Geode Background Overlay */}
      <div 
        className="absolute inset-0 opacity-5 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1646449702858-f7fe6f8ec1b7')`,
          backgroundBlendMode: 'multiply'
        }}
      ></div>
      
      {/* Secondary crystal overlay */}
      <div 
        className="absolute inset-0 opacity-3 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: `url('https://images.pexels.com/photos/8068653/pexels-photo-8068653.jpeg')`,
          backgroundPosition: 'bottom right',
          backgroundSize: '50%'
        }}
      ></div>
      
      {/* Header */}
      <header className={`relative ${theme === 'light' 
        ? 'bg-white/90 border-b border-amber-200' 
        : 'bg-gradient-to-r from-purple-800/90 via-pink-700/90 to-red-800/90 border-b border-gold-300/30'
      } backdrop-blur-sm sticky top-0 z-50`}>
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-gold-400 to-amber-500 p-3 rounded-full shadow-lg">
                <Moon className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className={`text-3xl font-bold ${theme === 'light' 
                  ? 'bg-gradient-to-r from-amber-600 via-gold-600 to-amber-700 bg-clip-text text-transparent' 
                  : 'bg-gradient-to-r from-gold-300 via-pink-300 to-red-300 bg-clip-text text-transparent'
                }`}>
                  Lunar Sisters
                </h1>
                <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  Sacred Feminine Wellness Community
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={toggleTheme}
                variant="outline"
                size="sm"
                className={theme === 'light' 
                  ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                  : 'border-gold-300/50 text-gold-200 hover:bg-gold-500/20'
                }
              >
                {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </Button>
              <Badge variant="secondary" className={theme === 'light' 
                ? 'bg-gradient-to-r from-amber-100 to-gold-100 text-amber-800 border-amber-300/50 px-4 py-2' 
                : 'bg-gradient-to-r from-purple-200 to-pink-200 text-purple-800 border-gold-300/50 px-4 py-2'
              }>
                {currentPhase.phase}
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="today" className="space-y-8">
          <TabsList className={`grid w-full grid-cols-5 ${theme === 'light' 
            ? 'bg-white/80 border border-amber-200 shadow-lg' 
            : 'bg-gradient-to-r from-purple-800/80 via-pink-700/80 to-red-800/80 backdrop-blur-sm border border-gold-300/30'
          }`}>
            <TabsTrigger value="today" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Sparkles className="h-4 w-4" />
              Today
            </TabsTrigger>
            <TabsTrigger value="moon" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Moon className="h-4 w-4" />
              Moon Cycle
            </TabsTrigger>
            <TabsTrigger value="wellness" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Heart className="h-4 w-4" />
              Wellness
            </TabsTrigger>
            <TabsTrigger value="empowerment" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Crown className="h-4 w-4" />
              Sacred Power
            </TabsTrigger>
            <TabsTrigger value="recipes" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Leaf className="h-4 w-4" />
              Recipes
            </TabsTrigger>
          </TabsList>

          {/* Today Tab */}
          <TabsContent value="today" className="space-y-8">
            {/* Hero Section with Goddess Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1597792039969-cb85fcac5eb5')`,
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
              <div className="relative text-center space-y-6 py-20 px-8">
                <h2 className="text-6xl font-bold text-white drop-shadow-lg">
                  Welcome to Your Sacred Space
                </h2>
                <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
                  Connect with your divine feminine energy through the wisdom of lunar cycles, 
                  sacred sexuality, nourishing recipes, and fearless self-empowerment.
                </p>
              </div>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <DailyGuidance theme={theme} />
              </div>
              <div>
                <WaterTracker theme={theme} />
              </div>
            </div>
          </TabsContent>

          {/* Moon Cycle Tab */}
          <TabsContent value="moon">
            <MoonTracker theme={theme} />
          </TabsContent>

          {/* Wellness Tab */}
          <TabsContent value="wellness" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <WaterTracker theme={theme} />
              <Card className={`${theme === 'light' 
                ? 'bg-white border-amber-200 shadow-xl' 
                : 'bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 border-gold-300/30 text-white shadow-2xl'
              } relative overflow-hidden`}>
                <div 
                  className="absolute inset-0 opacity-10 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1634052139259-b287252fdec8')`,
                  }}
                ></div>
                <CardContent className="pt-6 space-y-4 relative">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className={`h-6 w-6 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
                    <h3 className={`text-xl font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
                      Cycle Wisdom
                    </h3>
                  </div>
                  <div className={`space-y-3 ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
                    <p className={`font-medium ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
                      Understanding Your Sacred Phases:
                    </p>
                    <div className="space-y-2 text-sm">
                      <p><strong className={theme === 'light' ? 'text-amber-600' : 'text-gold-300'}>
                        Menstrual (Days 1-5):
                      </strong> Time for rest, reflection, and inner wisdom</p>
                      <p><strong className={theme === 'light' ? 'text-amber-600' : 'text-gold-300'}>
                        Follicular (Days 1-13):
                      </strong> Energy building, new projects, fresh starts</p>
                      <p><strong className={theme === 'light' ? 'text-amber-600' : 'text-gold-300'}>
                        Ovulatory (Days 14):
                      </strong> Peak energy, creativity, and magnetic power</p>
                      <p><strong className={theme === 'light' ? 'text-amber-600' : 'text-gold-300'}>
                        Luteal (Days 15-28):
                      </strong> Focus inward, prepare for renewal</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Sacred Power Tab */}
          <TabsContent value="empowerment">
            <SexualWellness theme={theme} />
          </TabsContent>

          {/* Recipes Tab */}
          <TabsContent value="recipes">
            <div className="space-y-8">
              {/* Recipe Hero */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1580910655586-0ee74cf4f57e')`,
                  }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent"></div>
                <div className="relative text-center space-y-4 py-16 px-8">
                  <h2 className="text-5xl font-bold text-white drop-shadow-lg">
                    Goddess Nourishment
                  </h2>
                  <p className="text-xl text-white/90 leading-relaxed drop-shadow-lg">
                    Vibrant plant-based recipes aligned with your cycle and lunar energy
                  </p>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {mockVeganRecipes.map((recipe) => (
                  <Card key={recipe.id} className={`${theme === 'light' 
                    ? 'bg-white border-amber-200 shadow-xl hover:shadow-2xl' 
                    : 'bg-gradient-to-br from-purple-800/80 via-pink-700/80 to-red-800/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
                  } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
                    <div 
                      className="absolute inset-0 opacity-5 bg-cover bg-center"
                      style={{
                        backgroundImage: `url('https://images.pexels.com/photos/7233189/pexels-photo-7233189.jpeg')`,
                      }}
                    ></div>
                    <CardContent className="pt-6 space-y-4 relative">
                      <div className="flex items-start justify-between">
                        <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
                          {recipe.name}
                        </h3>
                        <Badge variant="outline" className={`text-xs ${theme === 'light' 
                          ? 'border-amber-400 text-amber-700' 
                          : 'border-gold-300 text-gold-200'
                        }`}>
                          {recipe.category}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <Badge variant="secondary" className={theme === 'light' 
                          ? 'bg-gradient-to-r from-amber-100 to-gold-100 text-amber-800 border-none' 
                          : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none'
                        }>
                          {recipe.moon_phase}
                        </Badge>
                        <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                          {recipe.benefits}
                        </p>
                      </div>
                      
                      <div className="space-y-2">
                        <p className={`text-sm font-medium ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
                          Sacred Ingredients:
                        </p>
                        <ul className={`text-xs space-y-1 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                          {recipe.ingredients.slice(0, 4).map((ingredient, index) => (
                            <li key={index}>• {ingredient}</li>
                          ))}
                          {recipe.ingredients.length > 4 && (
                            <li className={theme === 'light' ? 'text-amber-600' : 'text-gold-300'}>
                              • +{recipe.ingredients.length - 4} more magical ingredients...
                            </li>
                          )}
                        </ul>
                      </div>
                      
                      <Button variant="outline" className={`w-full text-sm ${theme === 'light' 
                        ? 'border-amber-400 text-amber-700 hover:bg-gradient-to-r hover:from-amber-400 hover:to-gold-500 hover:text-white hover:border-transparent' 
                        : 'border-gold-300 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent'
                      }`}>
                        <Flame className="h-4 w-4 mr-2" />
                        Reveal Full Recipe
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className={`relative ${theme === 'light' 
        ? 'bg-white/90 border-t border-amber-200' 
        : 'bg-gradient-to-r from-purple-900/90 via-pink-800/90 to-red-900/90 backdrop-blur-sm border-t border-gold-300/30'
      } mt-16`}>
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <p className={`text-lg ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
            🌙 Lunar Sisters - Where Sacred Femininity Blooms 🌙
          </p>
          <p className={`text-sm mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
            Embrace your divine power • Honor your cycles • Celebrate your sacred sexuality
          </p>
        </div>
      </footer>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;