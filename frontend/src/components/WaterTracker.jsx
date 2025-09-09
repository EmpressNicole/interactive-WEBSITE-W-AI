import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Droplets, Plus, Minus } from 'lucide-react';
import { getWaterIntakeGoal } from '../mockData';

const WaterTracker = ({ theme = 'light' }) => {
  const [waterIntake, setWaterIntake] = useState(0);
  const dailyGoal = getWaterIntakeGoal();
  const progressPercentage = Math.min((waterIntake / dailyGoal) * 100, 100);

  // Load from localStorage on component mount
  useEffect(() => {
    const savedIntake = localStorage.getItem('waterIntake');
    const savedDate = localStorage.getItem('waterTrackingDate');
    const today = new Date().toDateString();
    
    if (savedDate === today && savedIntake) {
      setWaterIntake(parseInt(savedIntake));
    } else {
      // New day, reset tracker
      setWaterIntake(0);
      localStorage.removeItem('waterIntake');
      localStorage.removeItem('waterTrackingDate');
    }
  }, []);

  // Save to localStorage when waterIntake changes
  useEffect(() => {
    if (waterIntake > 0) {
      localStorage.setItem('waterIntake', waterIntake.toString());
      localStorage.setItem('waterTrackingDate', new Date().toDateString());
    }
  }, [waterIntake]);

  const addWater = (amount) => {
    setWaterIntake(prev => Math.min(prev + amount, dailyGoal + 500));
  };

  const removeWater = (amount) => {
    setWaterIntake(prev => Math.max(prev - amount, 0));
  };

  const getEncouragementMessage = () => {
    if (progressPercentage >= 100) {
      return "🌟 Divine goddess! You've reached your sacred hydration goal!";
    } else if (progressPercentage >= 75) {
      return "💫 Almost there, powerful one! Your body temple is singing!";
    } else if (progressPercentage >= 50) {
      return "🔥 Magnificent progress! Your feminine energy is flowing beautifully.";
    } else if (progressPercentage >= 25) {
      return "✨ Beautiful start! Let the sacred waters nourish your divine vessel.";
    } else {
      return "💧 Begin your sacred hydration ritual, goddess!";
    }
  };

  return (
    <Card className={`${theme === 'light' 
      ? 'bg-white border-cyan-200 shadow-xl' 
      : 'bg-gradient-to-br from-cyan-600/80 via-blue-600/80 to-indigo-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl'
    } relative overflow-hidden`}>
      <div 
        className="absolute inset-0 opacity-5 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1634052139259-b287252fdec8')`,
        }}
      ></div>
      <CardHeader className="relative">
        <div className="flex items-center gap-2">
          <Droplets className={`h-6 w-6 ${theme === 'light' ? 'text-cyan-600' : 'text-gold-300'}`} />
          <CardTitle className={theme === 'light' ? 'text-cyan-800' : 'text-gold-200'}>Sacred Water Ritual</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 relative">
        {/* Progress Display */}
        <div className="text-center space-y-4">
          <div className={`text-5xl font-bold ${theme === 'light' ? 'text-cyan-700' : 'text-gold-200'}`}>
            {waterIntake}ml
          </div>
          <div className={`text-sm ${theme === 'light' ? 'text-cyan-600' : 'text-cyan-100'}`}>
            of {dailyGoal}ml divine goal
          </div>
          
          <Progress 
            value={progressPercentage} 
            className={`h-4 ${theme === 'light' ? 'bg-cyan-100' : 'bg-cyan-800/50'}`}
          />
          
          <div className={`text-sm font-medium ${theme === 'light' ? 'text-cyan-700' : 'text-gold-300'}`}>
            {Math.round(progressPercentage)}% complete
          </div>
        </div>

        {/* Quick Add Buttons */}
        <div className="grid grid-cols-4 gap-2">
          <Button 
            onClick={() => addWater(250)} 
            variant="outline" 
            className={theme === 'light' 
              ? 'border-cyan-300 text-cyan-700 hover:bg-cyan-100' 
              : 'border-gold-300/50 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent bg-cyan-700/30'
            }
          >
            +250ml
          </Button>
          <Button 
            onClick={() => addWater(500)} 
            variant="outline"
            className={theme === 'light' 
              ? 'border-cyan-300 text-cyan-700 hover:bg-cyan-100' 
              : 'border-gold-300/50 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent bg-cyan-700/30'
            }
          >
            +500ml
          </Button>
          <Button 
            onClick={() => addWater(750)} 
            variant="outline"
            className={theme === 'light' 
              ? 'border-cyan-300 text-cyan-700 hover:bg-cyan-100' 
              : 'border-gold-300/50 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent bg-cyan-700/30'
            }
          >
            +750ml
          </Button>
          <Button 
            onClick={() => removeWater(250)} 
            variant="outline"
            className={theme === 'light' 
              ? 'border-red-300 text-red-700 hover:bg-red-100' 
              : 'border-red-300/50 text-red-200 hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 hover:text-white hover:border-transparent bg-red-700/30'
            }
          >
            <Minus className="h-4 w-4" />
          </Button>
        </div>

        {/* Custom Amount Controls */}
        <div className="flex items-center justify-center gap-4">
          <Button 
            onClick={() => removeWater(100)} 
            variant="ghost" 
            size="sm"
            className={theme === 'light' 
              ? 'text-gray-600 hover:text-gray-800' 
              : 'text-cyan-200 hover:text-white hover:bg-cyan-700/50'
            }
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-cyan-100'}`}>
            Adjust by 100ml
          </span>
          <Button 
            onClick={() => addWater(100)} 
            variant="ghost" 
            size="sm"
            className={theme === 'light' 
              ? 'text-gray-600 hover:text-gray-800' 
              : 'text-cyan-200 hover:text-white hover:bg-cyan-700/50'
            }
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Encouragement Message */}
        <div className={`p-4 rounded-lg border text-center backdrop-blur-sm ${theme === 'light' 
          ? 'bg-cyan-50 border-cyan-200' 
          : 'bg-gradient-to-r from-gold-500/20 to-amber-500/20 border-gold-300/30'
        }`}>
          <p className={`font-medium ${theme === 'light' ? 'text-cyan-800' : 'text-gold-100'}`}>
            {getEncouragementMessage()}
          </p>
        </div>

        {/* Hydration Tips */}
        <div className={`text-xs space-y-1 ${theme === 'light' ? 'text-gray-600' : 'text-cyan-100'}`}>
          <p className={`font-medium ${theme === 'light' ? 'text-cyan-700' : 'text-gold-200'}`}>
            💡 Sacred hydration wisdom:
          </p>
          <p>• Honor your menstrual flow with extra sacred waters</p>
          <p>• Infuse with rose petals or cucumber for divine essence</p>
          <p>• Sacred herbal teas count towards your goddess goal!</p>
          <p>• Your womb temple thrives with proper hydration</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default WaterTracker;