import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Droplets, Plus, Minus } from 'lucide-react';
import { getWaterIntakeGoal } from '../mockData';

const WaterTracker = () => {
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
    <Card className="bg-gradient-to-br from-cyan-600/80 via-blue-600/80 to-indigo-600/80 backdrop-blur-sm border-gold-300/30 text-white shadow-2xl">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Droplets className="h-6 w-6 text-gold-300" />
          <CardTitle className="text-gold-200">Sacred Water Ritual</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Display */}
        <div className="text-center space-y-4">
          <div className="text-5xl font-bold text-gold-200">
            {waterIntake}ml
          </div>
          <div className="text-sm text-cyan-100">
            of {dailyGoal}ml divine goal
          </div>
          
          <Progress 
            value={progressPercentage} 
            className="h-4 bg-cyan-800/50" 
          />
          
          <div className="text-sm font-medium text-gold-300">
            {Math.round(progressPercentage)}% complete
          </div>
        </div>

        {/* Quick Add Buttons */}
        <div className="grid grid-cols-4 gap-2">
          <Button 
            onClick={() => addWater(250)} 
            variant="outline" 
            className="border-gold-300/50 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent bg-cyan-700/30"
          >
            +250ml
          </Button>
          <Button 
            onClick={() => addWater(500)} 
            variant="outline"
            className="border-gold-300/50 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent bg-cyan-700/30"
          >
            +500ml
          </Button>
          <Button 
            onClick={() => addWater(750)} 
            variant="outline"
            className="border-gold-300/50 text-gold-200 hover:bg-gradient-to-r hover:from-gold-500 hover:to-amber-500 hover:text-white hover:border-transparent bg-cyan-700/30"
          >
            +750ml
          </Button>
          <Button 
            onClick={() => removeWater(250)} 
            variant="outline"
            className="border-red-300/50 text-red-200 hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 hover:text-white hover:border-transparent bg-red-700/30"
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
            className="text-cyan-200 hover:text-white hover:bg-cyan-700/50"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="text-sm text-cyan-100">Adjust by 100ml</span>
          <Button 
            onClick={() => addWater(100)} 
            variant="ghost" 
            size="sm"
            className="text-cyan-200 hover:text-white hover:bg-cyan-700/50"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Encouragement Message */}
        <div className="bg-gradient-to-r from-gold-500/20 to-amber-500/20 p-4 rounded-lg border border-gold-300/30 text-center backdrop-blur-sm">
          <p className="text-gold-100 font-medium">
            {getEncouragementMessage()}
          </p>
        </div>

        {/* Hydration Tips */}
        <div className="text-xs text-cyan-100 space-y-1">
          <p className="font-medium text-gold-200">💡 Sacred hydration wisdom:</p>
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