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
      return "🌟 Amazing! You've reached your hydration goal for today!";
    } else if (progressPercentage >= 75) {
      return "💫 You're almost there! Keep sipping, goddess!";
    } else if (progressPercentage >= 50) {
      return "🌸 Great progress! Your body is loving this hydration.";
    } else if (progressPercentage >= 25) {
      return "🌱 Good start! Remember to sip throughout the day.";
    } else {
      return "💧 Let's begin your hydration journey today!";
    }
  };

  return (
    <Card className="bg-gradient-to-br from-cyan-50 to-blue-50 border-cyan-200">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Droplets className="h-6 w-6 text-cyan-600" />
          <CardTitle className="text-cyan-800">Daily Water Tracker</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Progress Display */}
        <div className="text-center space-y-4">
          <div className="text-4xl font-bold text-cyan-700">
            {waterIntake}ml
          </div>
          <div className="text-sm text-cyan-600">
            of {dailyGoal}ml daily goal
          </div>
          
          <Progress 
            value={progressPercentage} 
            className="h-4 bg-cyan-100" 
          />
          
          <div className="text-sm font-medium text-cyan-700">
            {Math.round(progressPercentage)}% complete
          </div>
        </div>

        {/* Quick Add Buttons */}
        <div className="grid grid-cols-4 gap-2">
          <Button 
            onClick={() => addWater(250)} 
            variant="outline" 
            className="border-cyan-300 text-cyan-700 hover:bg-cyan-100"
          >
            +250ml
          </Button>
          <Button 
            onClick={() => addWater(500)} 
            variant="outline"
            className="border-cyan-300 text-cyan-700 hover:bg-cyan-100"
          >
            +500ml
          </Button>
          <Button 
            onClick={() => addWater(750)} 
            variant="outline"
            className="border-cyan-300 text-cyan-700 hover:bg-cyan-100"
          >
            +750ml
          </Button>
          <Button 
            onClick={() => removeWater(250)} 
            variant="outline"
            className="border-red-300 text-red-700 hover:bg-red-100"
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
            className="text-gray-600 hover:text-gray-800"
          >
            <Minus className="h-4 w-4" />
          </Button>
          <span className="text-sm text-gray-600">Adjust by 100ml</span>
          <Button 
            onClick={() => addWater(100)} 
            variant="ghost" 
            size="sm"
            className="text-gray-600 hover:text-gray-800"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {/* Encouragement Message */}
        <div className="bg-white bg-opacity-60 p-4 rounded-lg border border-cyan-200 text-center">
          <p className="text-cyan-800 font-medium">
            {getEncouragementMessage()}
          </p>
        </div>

        {/* Hydration Tips */}
        <div className="text-xs text-cyan-600 space-y-1">
          <p className="font-medium">💡 Hydration tips for your cycle:</p>
          <p>• Drink more during menstruation to replenish lost fluids</p>
          <p>• Add lemon or cucumber for extra nutrients and taste</p>
          <p>• Herbal teas count towards your daily intake!</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default WaterTracker;