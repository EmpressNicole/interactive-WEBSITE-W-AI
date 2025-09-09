import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Moon, Sparkles } from 'lucide-react';
import { getCurrentMoonPhase, mockMoonPhases } from '../mockData';

const MoonTracker = () => {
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
    <div className="space-y-6">
      {/* Current Moon Phase */}
      <Card className="bg-gradient-to-br from-purple-600/80 via-pink-600/80 to-red-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Moon className="h-8 w-8 text-gold-300" />
            <CardTitle className="text-gold-200 text-2xl">Sacred Moon Phase</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="text-8xl filter drop-shadow-lg">{getMoonIcon(currentPhase.phase)}</div>
          <div>
            <h3 className="text-3xl font-bold text-gold-100 mb-3">{currentPhase.phase}</h3>
            <Badge variant="secondary" className="bg-gradient-to-r from-gold-400 to-amber-500 text-white border-none mb-4 px-4 py-2">
              Cycle Day {currentPhase.cycle_day}
            </Badge>
            <p className="text-pink-100 font-medium text-lg leading-relaxed">{currentPhase.energy}</p>
          </div>
        </CardContent>
      </Card>

      {/* Moon Cycle Calendar */}
      <Card className="bg-gradient-to-br from-indigo-600/80 via-purple-600/80 to-pink-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-gold-300" />
            <CardTitle className="text-gold-200 text-xl">7-Day Sacred Cycle</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-3">
            {mockMoonPhases.map((phase, index) => (
              <div 
                key={index}
                className={`p-4 rounded-lg text-center border transition-all hover:shadow-xl hover:scale-105 ${
                  phase.date === currentPhase.date 
                    ? 'bg-gradient-to-br from-gold-500 to-amber-500 border-gold-300 shadow-xl text-white' 
                    : 'bg-gradient-to-br from-purple-700/50 to-pink-700/50 border-gold-300/30 hover:border-gold-300/50 backdrop-blur-sm'
                }`}
              >
                <div className="text-3xl mb-2 filter drop-shadow-sm">{getMoonIcon(phase.phase)}</div>
                <div className={`text-xs font-medium mb-1 ${
                  phase.date === currentPhase.date ? 'text-white' : 'text-gold-200'
                }`}>
                  Day {phase.cycle_day}
                </div>
                <div className={`text-xs ${
                  phase.date === currentPhase.date ? 'text-white' : 'text-purple-200'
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
      <Card className="bg-gradient-to-br from-red-600/80 via-pink-600/80 to-purple-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl">
        <CardContent className="pt-6 space-y-4">
          <div className="text-center space-y-3">
            <div className="flex justify-center">
              <Sparkles className="h-10 w-10 text-gold-300" />
            </div>
            <h3 className="text-2xl font-bold text-gold-200">Lunar Goddess Wisdom</h3>
            <p className="text-pink-100 leading-relaxed max-w-2xl mx-auto">
              Your menstrual cycle mirrors the sacred moon phases. Honor each stage - from the 
              introspective new moon energy of menstruation to the powerful full moon radiance 
              of ovulation. You are cyclical, not linear, and that's your divine power.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MoonTracker;