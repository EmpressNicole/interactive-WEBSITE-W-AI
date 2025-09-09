import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { Moon, Droplets, BookOpen, Sparkles, Heart, Leaf } from "lucide-react";
import MoonTracker from "./components/MoonTracker";
import DailyGuidance from "./components/DailyGuidance";
import WaterTracker from "./components/WaterTracker";
import { mockVeganRecipes, getCurrentMoonPhase } from "./mockData";

const HomePage = () => {
  const currentPhase = getCurrentMoonPhase();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50">
      {/* Header */}
      <header className="bg-white bg-opacity-80 backdrop-blur-sm border-b border-rose-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-rose-400 to-pink-500 p-2 rounded-full">
                <Moon className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                Yoni Garden
              </h1>
            </div>
            <Badge variant="secondary" className="bg-rose-100 text-rose-700">
              {currentPhase.phase}
            </Badge>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="today" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4 bg-white bg-opacity-60 backdrop-blur-sm">
            <TabsTrigger value="today" className="flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              Today
            </TabsTrigger>
            <TabsTrigger value="moon" className="flex items-center gap-2">
              <Moon className="h-4 w-4" />
              Moon Cycle
            </TabsTrigger>
            <TabsTrigger value="wellness" className="flex items-center gap-2">
              <Heart className="h-4 w-4" />
              Wellness
            </TabsTrigger>
            <TabsTrigger value="recipes" className="flex items-center gap-2">
              <Leaf className="h-4 w-4" />
              Recipes
            </TabsTrigger>
          </TabsList>

          {/* Today Tab */}
          <TabsContent value="today" className="space-y-8">
            <div className="text-center space-y-4 mb-8">
              <h2 className="text-4xl font-bold text-gray-800">
                Welcome to Your Sacred Space
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Connect with your feminine energy through the wisdom of lunar cycles, 
                nourishing recipes, and daily spiritual guidance.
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
              <Card className="bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <Heart className="h-6 w-6 text-purple-600" />
                    <h3 className="text-xl font-semibold text-purple-800">Cycle Wisdom</h3>
                  </div>
                  <div className="space-y-3 text-purple-700">
                    <p className="font-medium">Understanding Your Phases:</p>
                    <div className="space-y-2 text-sm">
                      <p><strong>Menstrual (Days 1-5):</strong> Time for rest and reflection</p>
                      <p><strong>Follicular (Days 1-13):</strong> Energy building, new projects</p>
                      <p><strong>Ovulatory (Days 14):</strong> Peak energy and creativity</p>
                      <p><strong>Luteal (Days 15-28):</strong> Focus inward, prepare for rest</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Recipes Tab */}
          <TabsContent value="recipes">
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-gray-800">Nourishing Vegan Recipes</h2>
                <p className="text-gray-600">Plant-based recipes aligned with your cycle and the moon</p>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockVeganRecipes.map((recipe) => (
                  <Card key={recipe.id} className="hover:shadow-lg transition-shadow">
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start justify-between">
                        <h3 className="text-lg font-semibold text-gray-800">{recipe.name}</h3>
                        <Badge variant="outline" className="text-xs">
                          {recipe.category}
                        </Badge>
                      </div>
                      
                      <div className="space-y-2">
                        <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                          {recipe.moon_phase}
                        </Badge>
                        <p className="text-sm text-gray-600">{recipe.benefits}</p>
                      </div>
                      
                      <div className="space-y-2">
                        <p className="text-sm font-medium text-gray-700">Ingredients:</p>
                        <ul className="text-xs text-gray-600 space-y-1">
                          {recipe.ingredients.slice(0, 3).map((ingredient, index) => (
                            <li key={index}>• {ingredient}</li>
                          ))}
                          {recipe.ingredients.length > 3 && (
                            <li className="text-purple-600">• +{recipe.ingredients.length - 3} more...</li>
                          )}
                        </ul>
                      </div>
                      
                      <Button variant="outline" className="w-full text-sm">
                        View Full Recipe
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
      <footer className="bg-white bg-opacity-60 backdrop-blur-sm border-t border-rose-200 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600">
            🌙 Yoni Garden - Honoring the sacred feminine through lunar wisdom 🌙
          </p>
          <p className="text-sm text-gray-500 mt-2">
            Track your cycles, nourish your body, and connect with your divine feminine energy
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