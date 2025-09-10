import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Badge } from "./components/ui/badge";
import { 
  Moon, Droplets, BookOpen, Sparkles, Heart, Leaf, Crown, Flame, Sun, 
  User, MessageCircle, Users, Calendar, Zap, Menu, Plus
} from "lucide-react";
import MoonCycleTracker from "./components/MoonCycleTracker";
import PersonalizedGuidance from "./components/PersonalizedGuidance";
import WaterTracker from "./components/WaterTracker";
import BlogSystem from "./components/BlogSystem";
import SubscriptionPage from "./components/SubscriptionPage";
import ComprehensiveHealing from "./components/ComprehensiveHealing";
import PersonalizedGuidance from "./components/PersonalizedGuidance";
import WaterTracker from "./components/WaterTracker";
import MoonCycleTracker from "./components/MoonCycleTracker";
import CommunityWall from "./components/CommunityWall";
import CommunityMembers from "./components/CommunityMembers";
import ForumPage from "./components/ForumPage";
import ProfilePage from "./components/ProfilePage";
import { mockVeganRecipes, getCurrentMoonPhase, mockUserProfile } from "./mockData";

const HomePage = () => {
  const currentPhase = getCurrentMoonPhase();
  const [theme, setTheme] = useState('light');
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
                  ReclaimRoot
                </h1>
                <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  By EmpressNicole • Sacred Feminine Wisdom • $10/month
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
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-6xl mx-auto px-4 py-8">
        <Tabs defaultValue="today" className="space-y-8">
          <TabsList className={`grid w-full grid-cols-6 ${theme === 'light' 
            ? 'bg-white/80 border border-amber-200 shadow-lg' 
            : 'bg-gradient-to-r from-purple-800/80 via-pink-700/80 to-red-800/80 backdrop-blur-sm border border-gold-300/30'
          }`}>
            <TabsTrigger value="today" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Sparkles className="h-4 w-4" />
              Today
            </TabsTrigger>
            <TabsTrigger value="moon-cycle" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Moon className="h-4 w-4" />
              Moon Cycle
            </TabsTrigger>
            <TabsTrigger value="blog" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <BookOpen className="h-4 w-4" />
              Blog
            </TabsTrigger>
            <TabsTrigger value="healing" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Zap className="h-4 w-4" />
              Healing
            </TabsTrigger>
            <TabsTrigger value="community" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Users className="h-4 w-4" />
              Community
            </TabsTrigger>
            <TabsTrigger value="forum" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <MessageCircle className="h-4 w-4" />
              Forum
            </TabsTrigger>
            <TabsTrigger value="profile" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="subscription" className={`flex items-center gap-2 text-xs ${theme === 'light' 
              ? 'text-gray-700 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-400 data-[state=active]:to-gold-500 data-[state=active]:text-white' 
              : 'text-white data-[state=active]:bg-gradient-to-r data-[state=active]:from-gold-500 data-[state=active]:to-amber-500 data-[state=active]:text-white'
            }`}>
              <Crown className="h-4 w-4" />
              Subscribe
            </TabsTrigger>
          </TabsList>

          {/* Today Tab - Collective Hub with Personal Guidance */}
          <TabsContent value="today" className="space-y-8">
            {/* Hero Section - Diverse Women Collective */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 grid grid-cols-3 gap-1 opacity-60">
                {[
                  'https://images.unsplash.com/photo-1503957572538-b54b4d85388b',
                  'https://images.unsplash.com/photo-1612659513025-fe37f67574d6', 
                  'https://images.unsplash.com/photo-1597206380158-1e9410c098e3',
                  'https://images.unsplash.com/photo-1588527962980-72746d95973e',
                  'https://images.unsplash.com/photo-1594736797933-d0c6ba2fb4f9',
                  'https://images.unsplash.com/photo-1634052117820-f031394e823d'
                ].map((img, index) => (
                  <div key={index} className="relative">
                    <img 
                      src={img} 
                      alt="Divine Feminine"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
              <div className="relative text-center space-y-6 py-20 px-8">
                <h2 className="text-6xl font-bold text-white drop-shadow-lg">
                  Sacred Collective Hub
                </h2>
                <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
                  Every phase of our feminine journey is sacred. From first moon to wise woman, 
                  we honor all expressions of divine femininity. Your personalized guidance awaits below.
                </p>
                <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white text-lg px-6 py-2">
                  🌙 All Phases Sacred, All Women Honored 🌙
                </Badge>
              </div>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
              {/* Your Personal Daily Guidance - Based on DOB 5.3.83 */}
              <div className="lg:col-span-3">
                <Card className={`${theme === 'light' 
                  ? 'bg-gradient-to-br from-gold-50 to-amber-50 border-gold-300 shadow-2xl' 
                  : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
                } mb-8`}>
                  <CardHeader className="text-center">
                    <div className="flex items-center justify-center gap-3 mb-2">
                      <Crown className="h-6 w-6 text-gold-500" />
                      <CardTitle className={`text-2xl ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                        Your Sacred Guidance Today
                      </CardTitle>
                      <Crown className="h-6 w-6 text-gold-500" />
                    </div>
                    <Badge className="bg-gradient-to-r from-red-500 to-rose-600 text-white">
                      Cycle Day {userCycleData.day} - {userCycleData.phase} Phase
                    </Badge>
                    <p className={`text-sm mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                      Personalized guidance aligned with your sacred cycle
                    </p>
                  </CardHeader>
                  <CardContent>
                    <PersonalizedGuidance theme={theme} userCycleData={userCycleData} />
                  </CardContent>
                </Card>

                {/* Inspiring Quotes from Diverse Women */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    {
                      image: "https://images.unsplash.com/photo-1503957572538-b54b4d85388b",
                      quote: "My cycle connects me to my ancestors' wisdom",
                      ethnicity: "Black"
                    },
                    {
                      image: "https://images.unsplash.com/photo-1612659513025-fe37f67574d6",
                      quote: "Perimenopause is teaching me new depths of power",
                      ethnicity: "Afro-Caribbean"
                    },
                    {
                      image: "https://images.unsplash.com/photo-1597206380158-1e9410c098e3",
                      quote: "In menopause, I've found my truest self",
                      ethnicity: "Indigenous"
                    }
                  ].map((woman, index) => (
                    <Card key={index} className={`${theme === 'light' 
                      ? 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200' 
                      : 'bg-gradient-to-br from-purple-800/40 to-pink-800/40 border-gold-300/20'
                    } relative overflow-hidden`}>
                      <CardContent className="p-4 text-center">
                        <img 
                          src={woman.image} 
                          alt="Sacred Sister"
                          className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-gold-400"
                        />
                        <p className={`text-sm italic ${theme === 'light' ? 'text-gray-700' : 'text-pink-200'}`}>
                          "{woman.quote}"
                        </p>
                        <Badge className="mt-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                          {woman.ethnicity}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Water Tracker */}
                <WaterTracker theme={theme} />
                
                {/* Add to Community Button */}
                <Card className={`${theme === 'light' 
                  ? 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200' 
                  : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 border-gold-300/20'
                } shadow-xl`}>
                  <CardContent className="p-6 text-center">
                    <div className="space-y-4">
                      <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
                        <Users className="h-8 w-8 text-white" />
                      </div>
                      <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                        Join Our Sacred Community
                      </h3>
                      <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                        Connect with like-minded sisters on their feminine journey. Share wisdom, support, and sacred experiences.
                      </p>
                      <Button 
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add to My Community
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Moon Cycle Tracking Tab (Combined) */}
          <TabsContent value="moon-cycle">
            <MoonCycleTracker 
              theme={theme} 
              userCycleData={userCycleData} 
              onCycleUpdate={handleCycleUpdate}
            />
          </TabsContent>

          {/* Blog System Tab */}
          <TabsContent value="blog">
            <BlogSystem theme={theme} isAdmin={mockUserProfile.isAdmin} />
          </TabsContent>

          {/* Healing Tab - Comprehensive Healing Arts */}
          <TabsContent value="healing">
            <ComprehensiveHealing theme={theme} />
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

          {/* Subscription Tab */}
          <TabsContent value="subscription">
            <SubscriptionPage theme={theme} />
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
            🌙 ReclaimRoot - Reclaim Your Ancestral Feminine Wisdom 🌙
          </p>
          <p className={`text-sm mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
            Created with love by EmpressNicole • Honor your cycles • Transform your shadows into light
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