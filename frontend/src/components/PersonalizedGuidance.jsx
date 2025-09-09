import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Leaf, Gem, Sparkles, Apple, Quote, RefreshCw, Info, Circle } from 'lucide-react';
import { 
  mockCrystals, 
  mockTarotCards, 
  mockUserProfile 
} from '../mockData';

const PersonalizedGuidance = ({ theme = 'light', userCycleData }) => {
  const [personalizedContent, setPersonalizedContent] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  // Calculate current cycle phase
  const getCyclePhase = (cycleDay) => {
    if (cycleDay <= 5) return 'Menstrual';
    if (cycleDay <= 13) return 'Follicular';
    if (cycleDay >= 14 && cycleDay <= 16) return 'Ovulatory';
    return 'Luteal';
  };

  // Get personalized content based on cycle phase, birth chart, and preferences
  const getPersonalizedContent = (cycleDay, birthData) => {
    const phase = getCyclePhase(cycleDay);
    
    // Cycle-aligned tea recommendations
    const teasByPhase = {
      'Menstrual': {
        name: "Red Raspberry Leaf & Ginger",
        benefits: "Supports menstrual comfort and reduces cramping",
        preparation: "Steep 1 tsp of each herb in hot water for 7-10 minutes",
        image: "https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg"
      },
      'Follicular': {
        name: "Nettle & Spearmint",
        benefits: "Energizes and supports hormone balance as estrogen rises",
        preparation: "Steep 1 tsp in hot water for 5-7 minutes",
        image: "https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg"
      },
      'Ovulatory': {
        name: "Rose Petals & Hibiscus",
        benefits: "Celebrates feminine radiance and supports peak energy",
        preparation: "Steep 1 tsp in hot water for 5 minutes for a beautiful pink tea",
        image: "https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg"
      },
      'Luteal': {
        name: "Chamomile & Lavender",
        benefits: "Calms PMS symptoms and supports peaceful transition",
        preparation: "Steep 1 tsp in hot water for 10 minutes before bed",
        image: "https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg"
      }
    };

    // Cycle-aligned crystal recommendations
    const crystalsByPhase = {
      'Menstrual': mockCrystals[1], // Amethyst for spiritual protection and rest
      'Follicular': mockCrystals[2], // Clear Quartz for clarity and new beginnings
      'Ovulatory': mockCrystals[3], // Citrine for confidence and manifestation
      'Luteal': mockCrystals[0] // Rose Quartz for self-love and emotional balance
    };

    // Birth chart influenced tarot (simplified - in real app would use actual astrology)
    const getTarotByBirthChart = (birthDate) => {
      const month = new Date(birthDate).getMonth();
      const cardIndex = month % mockTarotCards.length;
      return mockTarotCards[cardIndex];
    };

    // Personalized quotes by phase
    const quotesByPhase = {
      'Menstrual': "In your sacred pause, you reconnect with the infinite wisdom within. This bleeding time is your monthly rebirth - honor it deeply.",
      'Follicular': "Like spring awakening, your creative energy is rising. Plant the seeds of your dreams - they are ready to grow through you.",
      'Ovulatory': "You are magnetic, powerful, and radiant. This is your time to shine your light fully and share your gifts with the world.",
      'Luteal': "In this time of turning inward, you gather the wisdom of this cycle. Trust what your body and soul are teaching you."
    };

    // Chakra focus by phase
    const chakraByPhase = {
      'Menstrual': { name: 'Root Chakra', color: 'red', focus: 'Grounding and safety' },
      'Follicular': { name: 'Sacral Chakra', color: 'orange', focus: 'Creativity and flow' },
      'Ovulatory': { name: 'Solar Plexus', color: 'yellow', focus: 'Personal power and confidence' },
      'Luteal': { name: 'Heart Chakra', color: 'green', focus: 'Self-love and emotional balance' }
    };

    return {
      tea: teasByPhase[phase],
      crystal: crystalsByPhase[phase],
      tarot: getTarotByBirthChart(birthData?.birthDate || '1990-01-01'),
      quote: quotesByPhase[phase],
      chakra: chakraByPhase[phase],
      phase: phase
    };
  };

  useEffect(() => {
    const cycleDay = userCycleData?.currentDay || 1;
    const content = getPersonalizedContent(cycleDay, mockUserProfile);
    setPersonalizedContent(content);
  }, [userCycleData]);

  const refreshGuidance = async () => {
    setIsLoading(true);
    // Simulate API call for personalized content
    setTimeout(() => {
      const cycleDay = userCycleData?.currentDay || 1;
      const content = getPersonalizedContent(cycleDay, mockUserProfile);
      setPersonalizedContent(content);
      setIsLoading(false);
    }, 1000);
  };

  if (!personalizedContent.phase) {
    return <div>Loading your personalized guidance...</div>;
  }

  return (
    <div className="space-y-6">
      {/* Personalization Info */}
      <Card className={`${theme === 'light' 
        ? 'bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200' 
        : 'bg-gradient-to-r from-blue-900/50 to-purple-900/50 border-blue-500/30'
      }`}>
        <CardContent className="pt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className={`h-5 w-5 ${theme === 'light' ? 'text-blue-600' : 'text-blue-300'}`} />
              <span className={`text-sm font-medium ${theme === 'light' ? 'text-blue-800' : 'text-blue-200'}`}>
                Personalized for your {personalizedContent.phase} phase (Birth chart integrated)
              </span>
            </div>
            <Button 
              onClick={refreshGuidance}
              disabled={isLoading}
              variant="ghost"
              size="sm"
              className={theme === 'light' 
                ? 'text-blue-600 hover:bg-blue-100' 
                : 'text-blue-300 hover:bg-blue-500/20'
              }
            >
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Daily Quote */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-amber-200 shadow-xl' 
        : 'bg-gradient-to-br from-gold-500/20 via-amber-400/20 to-orange-500/20 backdrop-blur-sm border-gold-300/50 shadow-2xl'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1503957572538-b54b4d85388b')`,
          }}
        ></div>
        <CardContent className="pt-6 relative">
          <div className="flex items-start gap-4">
            <Quote className={`h-10 w-10 flex-shrink-0 mt-1 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
            <div>
              <p className={`font-medium italic text-xl leading-relaxed ${theme === 'light' ? 'text-gray-800' : 'text-gold-100'}`}>
                "{personalizedContent.quote}"
              </p>
              <Badge className="mt-3 bg-gradient-to-r from-amber-500 to-gold-500 text-white">
                {personalizedContent.phase} Phase
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Recommendations Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Personalized Tea */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-green-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-green-600/80 via-emerald-500/80 to-teal-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('${personalizedContent.tea?.image}')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Leaf className={`h-5 w-5 ${theme === 'light' ? 'text-green-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-green-800' : 'text-gold-200'}>
                Your Cycle Tea
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-green-700' : 'text-gold-100'}`}>
              {personalizedContent.tea?.name}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-green-100'}>
              {personalizedContent.tea?.benefits}
            </p>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-green-50 border-green-200' 
              : 'bg-gradient-to-r from-green-800/50 to-teal-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-green-700' : 'text-gold-200'}`}>
                Sacred Preparation:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-green-600' : 'text-green-100'}`}>
                {personalizedContent.tea?.preparation}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Personalized Crystal */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-purple-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-purple-600/80 via-pink-600/80 to-red-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('${personalizedContent.crystal?.image}')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Gem className={`h-5 w-5 ${theme === 'light' ? 'text-purple-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-purple-800' : 'text-gold-200'}>
                Your Cycle Crystal
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-purple-700' : 'text-gold-100'}`}>
              {personalizedContent.crystal?.name}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-purple-100'}>
              {personalizedContent.crystal?.meaning}
            </p>
            <div className="flex gap-2 mb-3">
              {personalizedContent.crystal?.properties?.map((prop, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {prop}
                </Badge>
              ))}
            </div>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-purple-50 border-purple-200' 
              : 'bg-gradient-to-r from-purple-800/50 to-pink-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-purple-700' : 'text-gold-200'}`}>
                Sacred Placement:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-purple-600' : 'text-purple-100'}`}>
                {personalizedContent.crystal?.placement}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Personalized Tarot */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-indigo-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-indigo-600/80 via-purple-600/80 to-pink-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('${personalizedContent.tarot?.image}')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Sparkles className={`h-5 w-5 ${theme === 'light' ? 'text-indigo-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-indigo-800' : 'text-gold-200'}>
                Your Birth Chart Card
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-indigo-700' : 'text-gold-100'}`}>
              {personalizedContent.tarot?.name}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-indigo-100'}>
              {personalizedContent.tarot?.meaning}
            </p>
            <div className="flex gap-2 mb-3">
              {personalizedContent.tarot?.keywords?.map((keyword, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {keyword}
                </Badge>
              ))}
            </div>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-indigo-50 border-indigo-200' 
              : 'bg-gradient-to-r from-indigo-800/50 to-purple-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-indigo-700' : 'text-gold-200'}`}>
                Divine Guidance:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-indigo-600' : 'text-indigo-100'}`}>
                {personalizedContent.tarot?.guidance}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Chakra Focus */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-orange-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-orange-600/80 via-red-600/80 to-pink-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1651507225850-4721bd4b537e')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Circle className={`h-5 w-5 ${theme === 'light' ? 'text-orange-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-orange-800' : 'text-gold-200'}>
                Chakra Focus
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-orange-700' : 'text-gold-100'}`}>
              {personalizedContent.chakra?.name}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-orange-100'}>
              {personalizedContent.chakra?.focus}
            </p>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-orange-50 border-orange-200' 
              : 'bg-gradient-to-r from-orange-800/50 to-red-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-orange-700' : 'text-gold-200'}`}>
                Today's Practice:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-orange-600' : 'text-orange-100'}`}>
                Meditate on the color {personalizedContent.chakra?.color} and repeat: 
                "I am {personalizedContent.chakra?.focus?.toLowerCase()} and aligned with my divine power."
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PersonalizedGuidance;