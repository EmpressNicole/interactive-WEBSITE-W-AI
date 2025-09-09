import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Leaf, Gem, Sparkles, Apple, Quote } from 'lucide-react';
import { mockDailyGuidance } from '../mockData';

const DailyGuidance = () => {
  const guidance = mockDailyGuidance;

  return (
    <div className="space-y-6">
      {/* Daily Quote */}
      <Card className="bg-gradient-to-br from-gold-500/20 via-amber-400/20 to-orange-500/20 backdrop-blur-sm border-gold-300/50 shadow-2xl">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Quote className="h-10 w-10 text-gold-300 flex-shrink-0 mt-1" />
            <div>
              <p className="text-gold-100 font-medium italic text-xl leading-relaxed">
                "{guidance.quote}"
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Recommendations Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Tea of the Day */}
        <Card className="bg-gradient-to-br from-green-600/80 via-emerald-500/80 to-teal-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-gold-300" />
              <CardTitle className="text-gold-200">Sacred Tea</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-xl text-gold-100">{guidance.tea.name}</h3>
            <p className="text-green-100">{guidance.tea.benefits}</p>
            <div className="bg-gradient-to-r from-green-800/50 to-teal-800/50 p-3 rounded-lg border border-gold-300/20">
              <p className="text-sm text-gold-200 font-medium">Sacred Preparation:</p>
              <p className="text-sm text-green-100">{guidance.tea.preparation}</p>
            </div>
          </CardContent>
        </Card>

        {/* Crystal of the Day */}
        <Card className="bg-gradient-to-br from-purple-600/80 via-pink-600/80 to-red-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Gem className="h-5 w-5 text-gold-300" />
              <CardTitle className="text-gold-200">Crystal Energy</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-xl text-gold-100">{guidance.crystal.name}</h3>
            <p className="text-purple-100">{guidance.crystal.meaning}</p>
            <div className="bg-gradient-to-r from-purple-800/50 to-pink-800/50 p-3 rounded-lg border border-gold-300/20">
              <p className="text-sm text-gold-200 font-medium">Sacred Placement:</p>
              <p className="text-sm text-purple-100">{guidance.crystal.placement}</p>
            </div>
          </CardContent>
        </Card>

        {/* Tarot Card */}
        <Card className="bg-gradient-to-br from-indigo-600/80 via-purple-600/80 to-pink-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-gold-300" />
              <CardTitle className="text-gold-200">Tarot Wisdom</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-xl text-gold-100">{guidance.tarot.card}</h3>
            <p className="text-indigo-100">{guidance.tarot.meaning}</p>
            <div className="bg-gradient-to-r from-indigo-800/50 to-purple-800/50 p-3 rounded-lg border border-gold-300/20">
              <p className="text-sm text-gold-200 font-medium">Divine Guidance:</p>
              <p className="text-sm text-indigo-100">{guidance.tarot.guidance}</p>
            </div>
          </CardContent>
        </Card>

        {/* Fruit of the Day */}
        <Card className="bg-gradient-to-br from-red-600/80 via-pink-600/80 to-rose-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl transition-all duration-300 hover:scale-105">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Apple className="h-5 w-5 text-gold-300" />
              <CardTitle className="text-gold-200">Sacred Fruit</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-xl text-gold-100">{guidance.fruit.name}</h3>
            <p className="text-red-100">{guidance.fruit.benefits}</p>
            <div className="bg-gradient-to-r from-red-800/50 to-pink-800/50 p-3 rounded-lg border border-gold-300/20">
              <p className="text-sm text-gold-200 font-medium">Divine Season:</p>
              <p className="text-sm text-red-100">{guidance.fruit.season}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DailyGuidance;