import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { Moon, Droplets, BookOpen, Sparkles, Heart, Leaf, Crown, Flame } from "lucide-react";
import MoonTracker from "./components/MoonTracker";
import DailyGuidance from "./components/DailyGuidance";
import WaterTracker from "./components/WaterTracker";
import SexualWellness from "./components/SexualWellness";
import { mockVeganRecipes, getCurrentMoonPhase } from "./mockData";

const HomePage = () => {
  const currentPhase = getCurrentMoonPhase();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900">
      {/* Decorative overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold-400/10 via-transparent to-purple-400/10 pointer-events-none"></div>
      
      {/* Header */}
      <header className="relative bg-gradient-to-r from-purple-800/90 via-pink-700/90 to-red-800/90 backdrop-blur-sm border-b border-gold-300/30 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-gold-400 to-amber-500 p-3 rounded-full shadow-lg">
                <Moon className="h-7 w-7 text-white" />
              </div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gold-300 via-pink-300 to-red-300 bg-clip-text text-transparent">
                Yoni Garden
              </h1>
            </div>
            <Badge variant="secondary" className="bg-gradient-to-r from-purple-200 to-pink-200 text-purple-800 border-gold-300/50 px-4 py-2">
              {currentPhase.phase}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="today" className="space-y-8">
          <TabsList className="grid w-full grid-cols-5 bg-gradient-to-r from-purple-800/80 via-pink-700/80 to-red-800/80 backdrop-blur-sm border border-gold-300/30">
            <TabsTrigger value="today" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white">
              <Sparkles className="h-4 w-4" />
              Today
            </TabsTrigger>
            <TabsTrigger value="moon" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white">
              <Moon className="h-4 w-4" />
              Moon Cycle
            </TabsTrigger>
            <TabsTrigger value="wellness" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white">
              <Heart className="h-4 w-4" />
              Wellness
            </TabsTrigger>
            <TabsTrigger value="empowerment" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white">
              <Crown className="h-4 w-4" />
              Sacred Power
            </TabsTrigger>
            <TabsTrigger value="recipes" className="flex items-center gap-2 text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white">
              <Leaf className="h-4 w-4" />
              Recipes
            </TabsTrigger>
          </TabsList>

          {/* Today Tab */}
          <TabsContent value="today" className="space-y-8">
            <div className="text-center space-y-4 mb-8">
              <h2 className="text-5xl font-bold bg-gradient-to-r from-gold-300 via-pink-300 to-red-300 bg-clip-text text-transparent">
                Welcome to Your Sacred Space
              </h2>
              <p className="text-xl text-pink-100 max-w-3xl mx-auto leading-relaxed">
                Connect with your divine feminine energy through the wisdom of lunar cycles, 
                sacred sexuality, nourishing recipes, and fearless self-empowerment.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <DailyGuidance />
              </div>
              <div>
                <WaterTracker />
              </div>
            </div>
          </TabsContent>

          {/* Moon Cycle Tab */}
          <TabsContent value="moon">
            <MoonTracker />
          </TabsContent>

          {/* Wellness Tab */}
          <TabsContent value="wellness" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <WaterTracker />
              <Card className="bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 border-gold-300/30 text-white shadow-2xl">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className="h-6 w-6 text-gold-300" />
                    <h3 className="text-xl font-semibold">Cycle Wisdom</h3>
                  </div>
                  <div className="space-y-3 text-pink-100">
                    <p className="font-medium text-gold-200">Understanding Your Sacred Phases:</p>
                    <div className="space-y-2 text-sm">
                      <p><strong className="text-gold-300">Menstrual (Days 1-5):</strong> Time for rest, reflection, and inner wisdom</p>
                      <p><strong className="text-gold-300">Follicular (Days 1-13):</strong> Energy building, new projects, fresh starts</p>
                      <p><strong className="text-gold-300">Ovulatory (Days 14):</strong> Peak energy, creativity, and magnetic power</p>
                      <p><strong className="text-gold-300">Luteal (Days 15-28):</strong> Focus inward, prepare for renewal</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Sacred Power Tab */}
          <TabsContent value="empowerment">
            <SexualWellness />
          </TabsContent>

          {/* Recipes Tab */}
          <TabsContent value="recipes">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-4xl font-bold bg-gradient-to-r from-gold-300 via-pink-300 to-red-300 bg-clip-text text-transparent">
                  Goddess Nourishment
                </h2>
                <p className="text-pink-100 text-lg">Vibrant plant-based recipes aligned with your cycle and lunar energy</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
                {mockVeganRecipes.map((recipe) => (
                  <Card key={recipe.id} className="bg-gradient-to-br from-purple-800/80 via-pink-700/80 to-red-800/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105">
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-bold text-gold-200">{recipe.name}</h3>
                        <Badge variant="outline" className="text-xs border-gold-300 text-gold-200">
                          {recipe.category}
                        </Badge>
                      </div>
                      
                      <div className="space-y-3">
                        <Badge variant="secondary" className="bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none">
                          {recipe.moon_phase}
                        </Badge>
                        <p className="text-sm text-pink-100 leading-relaxed">{recipe.benefits}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gold-200">Sacred Ingredients:</p>
                        <ul className="text-xs text-pink-200 space-y-1">
                          {recipe.ingredients.slice(0, 4).map((ingredient, index) => (
                            <li key={index}>• {ingredient}</li>
                          ))}
                          {recipe.ingredients.length > 4 && (
                            <li className="text-gold-300">• +{recipe.ingredients.length - 4} more magical ingredients...</li>
                          )}
                        </ul>
                      </div>
                      
                      <Button variant="outline" className="w-full text-sm border-gold-300 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent">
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
      <footer className="relative bg-gradient-to-r from-purple-900/90 via-pink-800/90 to-red-900/90 backdrop-blur-sm border-t border-gold-300/30 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <p className="text-gold-200 text-lg">
            🌙 Yoni Garden - Where Sacred Femininity Blooms 🌙
          </p>
          <p className="text-sm text-pink-200 mt-2">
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