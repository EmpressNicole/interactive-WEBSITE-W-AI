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
      <Card className="bg-gradient-to-br from-rose-50 to-pink-50 border-rose-200">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Moon className="h-6 w-6 text-rose-600" />
            <CardTitle className="text-rose-800">Today's Moon Phase</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="text-center space-y-4">
          <div className="text-6xl">{getMoonIcon(currentPhase.phase)}</div>
          <div>
            <h3 className="text-2xl font-semibold text-rose-800 mb-2">{currentPhase.phase}</h3>
            <Badge variant="secondary" className="bg-rose-100 text-rose-700 mb-3">
              Cycle Day {currentPhase.cycle_day}
            </Badge>
            <p className="text-rose-700 font-medium">{currentPhase.energy}</p>
          </div>
        </CardContent>
      </Card>

      {/* Moon Cycle Calendar */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            <CardTitle className="text-gray-800">7-Day Moon Cycle</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-2">
            {mockMoonPhases.map((phase, index) => (
              <div 
                key={index}
                className={`p-3 rounded-lg text-center border transition-all hover:shadow-md ${
                  phase.date === currentPhase.date 
                    ? 'bg-rose-100 border-rose-300 shadow-md' 
                    : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <div className="text-2xl mb-1">{getMoonIcon(phase.phase)}</div>
                <div className="text-xs font-medium text-gray-600 mb-1">
                  Day {phase.cycle_day}
                </div>
                <div className="text-xs text-gray-500">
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
    </div>
  );
};

export default MoonTracker;