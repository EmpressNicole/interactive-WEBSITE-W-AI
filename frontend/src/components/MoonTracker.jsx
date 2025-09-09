import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Moon, Sparkles } from 'lucide-react';
import { getCurrentMoonPhase, mockMoonPhases } from '../mockData';

const MoonTracker = ({ theme = 'light' }) => {
  const currentPhase = getCurrentMoonPhase();
  
  const getMoonIcon = (phase) => {
    switch (phase) {
      case 'New Moon': return '🌑';
      case 'Waxing Crescent': return '🌒';
      case 'First Quarter': return '🌓';
      case 'Waxing Gibbous': return '🌔';
      case 'Full Moon': return '🌕';
      case 'Waning Gibbous': return '🌖';
      case 'Third Quarter': return '🌗';
      case 'Waning Crescent': return '🌘';
      default: return '🌙';
    }
  };

  return (
    <div className="space-y-8">
      {/* Moon Hero Section */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1753482555853-ca7e474b2c8a')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        <div className="relative text-center space-y-6 py-16 px-8">
          <h2 className="text-5xl font-bold text-white drop-shadow-lg">
            Sacred Lunar Wisdom
          </h2>
          <p className="text-xl text-white/90 leading-relaxed drop-shadow-lg max-w-3xl mx-auto">
            Your feminine cycle mirrors the sacred moon phases. Honor each stage of your divine rhythm.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Current Moon Phase */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-amber-200 shadow-xl' 
          : 'bg-gradient-to-br from-purple-600/80 via-pink-600/80 to-red-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl'
        } relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1646449702858-f7fe6f8ec1b7')`,
            }}
          ></div>
          <CardHeader className="text-center relative">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Moon className={`h-8 w-8 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
              <CardTitle className={`text-2xl ${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
                Sacred Moon Phase
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="text-center space-y-4 relative">
            <div className="text-8xl filter drop-shadow-lg">{getMoonIcon(currentPhase.phase)}</div>
            <div>
              <h3 className={`text-3xl font-bold mb-3 ${theme === 'light' ? 'text-amber-700' : 'text-gold-100'}`}>
                {currentPhase.phase}
              </h3>
              <Badge variant="secondary" className={`mb-4 px-4 py-2 ${theme === 'light' 
                ? 'bg-gradient-to-r from-amber-100 to-gold-100 text-amber-800 border-none' 
                : 'bg-gradient-to-r from-gold-400 to-amber-500 text-white border-none'
              }`}>
                Cycle Day {currentPhase.cycle_day}
              </Badge>
              <p className={`font-medium text-lg leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
                {currentPhase.energy}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Moon Cycle Calendar */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-amber-200 shadow-xl' 
          : 'bg-gradient-to-br from-indigo-600/80 via-purple-600/80 to-pink-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl'
        } relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/8068653/pexels-photo-8068653.jpeg')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Sparkles className={`h-6 w-6 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
              <CardTitle className={`text-xl ${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
                7-Day Sacred Cycle
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="relative">
            <div className="grid grid-cols-7 gap-3">
              {mockMoonPhases.map((phase, index) => (
                <div 
                  key={index}
                  className={`p-4 rounded-lg text-center border transition-all hover:shadow-xl hover:scale-105 ${
                    phase.date === currentPhase.date 
                      ? theme === 'light'
                        ? 'bg-gradient-to-br from-amber-400 to-gold-500 border-gold-300 shadow-xl text-white'
                        : 'bg-gradient-to-br from-gold-500 to-amber-500 border-gold-300 shadow-xl text-white'
                      : theme === 'light'
                        ? 'bg-amber-50 border-amber-200 hover:border-amber-300 hover:bg-amber-100'
                        : 'bg-gradient-to-br from-purple-700/50 to-pink-700/50 border-gold-300/30 hover:border-gold-300/50 backdrop-blur-sm'
                  }`}
                >
                  <div className="text-3xl mb-2 filter drop-shadow-sm">{getMoonIcon(phase.phase)}</div>
                  <div className={`text-xs font-medium mb-1 ${
                    phase.date === currentPhase.date 
                      ? 'text-white' 
                      : theme === 'light' 
                        ? 'text-amber-700' 
                        : 'text-gold-200'
                  }`}>
                    Day {phase.cycle_day}
                  </div>
                  <div className={`text-xs ${
                    phase.date === currentPhase.date 
                      ? 'text-white' 
                      : theme === 'light' 
                        ? 'text-gray-600' 
                        : 'text-purple-200'
                  }`}>
                    {new Date(phase.date).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric' 
                    })}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Lunar Wisdom Card */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-amber-200 shadow-xl' 
          : 'bg-gradient-to-br from-red-600/80 via-pink-600/80 to-purple-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl'
        } relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-10 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1636987050384-9b079c700f63')`,
            }}
          ></div>
          <CardContent className="pt-6 space-y-4 relative">
            <div className="text-center space-y-3">
              <div className="flex justify-center">
                <Sparkles className={`h-10 w-10 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
              </div>
              <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
                Lunar Goddess Wisdom
              </h3>
              <p className={`leading-relaxed max-w-2xl mx-auto ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
                Your menstrual cycle mirrors the sacred moon phases. Honor each stage - from the 
                introspective new moon energy of menstruation to the powerful full moon radiance 
                of ovulation. You are cyclical, not linear, and that's your divine power.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MoonTracker;