import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { 
  Moon, Droplets, BookOpen, Sparkles, Heart, Leaf, Crown, Flame, Sun, 
  User, MessageCircle, Users, Calendar, Zap, Menu
} from "lucide-react";
import MoonTracker from "./components/MoonTracker";
import PersonalizedGuidance from "./components/PersonalizedGuidance";
import WaterTracker from "./components/WaterTracker";
import SexualWellness from "./components/SexualWellness";
import ProfilePage from "./components/ProfilePage";
import ForumPage from "./components/ForumPage";
import CommunityWall from "./components/CommunityWall";
import TransmutationPage from "./components/TransmutationPage";
import CycleCalendar from "./components/CycleCalendar";
import { mockVeganRecipes, getCurrentMoonPhase, mockUserProfile } from "./mockData";

const HomePage = () => {
  const currentPhase = getCurrentMoonPhase();
  const [theme, setTheme] = useState('light');
  const [activeSection, setActiveSection] = useState('today');
  const [userCycleData, setUserCycleData] = useState(mockUserProfile.cycleData);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleCycleUpdate = (newCycleData) => {
    setUserCycleData(newCycleData);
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
                  Sacred Feminine Wellness Community • $10/month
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
              <div className="flex items-center gap-2">
                <img 
                  src={mockUserProfile.avatar} 
                  alt="Profile" 
                  className="w-8 h-8 rounded-full border-2 border-gold-400"
                />
                <Badge variant="secondary" className={theme === 'light' 
                  ? 'bg-gradient-to-r from-amber-100 to-gold-100 text-amber-800 border-amber-300/50 px-3 py-1' 
                  : 'bg-gradient-to-r from-purple-200 to-pink-200 text-purple-800 border-gold-300/50 px-3 py-1'
                }>
                  Day {userCycleData.currentDay}
                </Badge>
              </div>
              <Button
                className="md:hidden"
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
              >
                <Menu className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-6xl mx-auto px-4 py-8">
        <Tabs value={activeSection} onValueChange={setActiveSection} className="space-y-8">
          <TabsList className={`grid w-full grid-cols-7 ${theme === 'light' 
            ? 'bg-white/80 border border-amber-200 shadow-lg' 
            : 'bg-gradient-to-r from-purple-800/80 via-pink-700/80 to-red-800/80 backdrop-blur-sm border border-gold-300/30'
          } ${showMobileMenu ? 'flex flex-col md:grid' : 'hidden md:grid'}`}>
            <TabsTrigger value="today" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Sparkles className="h-4 w-4" />
              Today
            </TabsTrigger>
            <TabsTrigger value="calendar" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Calendar className="h-4 w-4" />
              Cycle
            </TabsTrigger>
            <TabsTrigger value="moon" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Moon className="h-4 w-4" />
              Moon
            </TabsTrigger>
            <TabsTrigger value="transmutation" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Zap className="h-4 w-4" />
              Transform
            </TabsTrigger>
            <TabsTrigger value="community" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Users className="h-4 w-4" />
              Community
            </TabsTrigger>
            <TabsTrigger value="forum" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <MessageCircle className="h-4 w-4" />
              Forum
            </TabsTrigger>
            <TabsTrigger value="profile" className={`flex items-center gap-2 ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Today Tab */}
          <TabsContent value="today" className="space-y-8">
            {/* Hero Section with Diverse Goddess Image */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1503957572538-b54b4d85388b')`,
                }}
              ></div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
              <div className="relative text-center space-y-6 py-20 px-8">
                <h2 className="text-6xl font-bold text-white drop-shadow-lg">
                  Welcome to Your Sacred Space
                </h2>
                <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
                  Your personalized guidance, aligned with your unique cycle and birth chart. 
                  Embrace your divine feminine power every single day.
                </p>
              </div>
            </div>
            
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <PersonalizedGuidance theme={theme} userCycleData={userCycleData} />
              </div>
              <div>
                <WaterTracker theme={theme} />
              </div>
            </div>
          </TabsContent>

          {/* Cycle Calendar Tab */}
          <TabsContent value="calendar">
            <CycleCalendar 
              theme={theme} 
              userCycleData={userCycleData} 
              onCycleUpdate={handleCycleUpdate}
            />
          </TabsContent>

          {/* Moon Cycle Tab */}
          <TabsContent value="moon">
            <MoonTracker theme={theme} />
          </TabsContent>

          {/* Transmutation Tab */}
          <TabsContent value="transmutation">
            <TransmutationPage theme={theme} />
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community">
            <CommunityWall theme={theme} />
          </TabsContent>

          {/* Forum Tab */}
          <TabsContent value="forum">
            <ForumPage theme={theme} />
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <ProfilePage theme={theme} />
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
            Personalized guidance • Sacred community • Cycle wisdom • $10/month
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