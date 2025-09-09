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
      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <Quote className="h-8 w-8 text-amber-600 flex-shrink-0 mt-1" />
            <div>
              <p className="text-amber-800 font-medium italic text-lg leading-relaxed">
                "{guidance.quote}"
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Recommendations Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Tea of the Day */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Leaf className="h-5 w-5 text-green-600" />
              <CardTitle className="text-green-800">Tea of the Day</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-lg text-green-700">{guidance.tea.name}</h3>
            <p className="text-gray-600">{guidance.tea.benefits}</p>
            <div className="bg-green-50 p-3 rounded-lg border border-green-100">
              <p className="text-sm text-green-700 font-medium">Preparation:</p>
              <p className="text-sm text-green-600">{guidance.tea.preparation}</p>
            </div>
          </CardContent>
        </Card>

        {/* Crystal of the Day */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Gem className="h-5 w-5 text-purple-600" />
              <CardTitle className="text-purple-800">Crystal Energy</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-lg text-purple-700">{guidance.crystal.name}</h3>
            <p className="text-gray-600">{guidance.crystal.meaning}</p>
            <div className="bg-purple-50 p-3 rounded-lg border border-purple-100">
              <p className="text-sm text-purple-700 font-medium">How to use:</p>
              <p className="text-sm text-purple-600">{guidance.crystal.placement}</p>
            </div>
          </CardContent>
        </Card>

        {/* Tarot Card */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <CardTitle className="text-indigo-800">Tarot Wisdom</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-lg text-indigo-700">{guidance.tarot.card}</h3>
            <p className="text-gray-600">{guidance.tarot.meaning}</p>
            <div className="bg-indigo-50 p-3 rounded-lg border border-indigo-100">
              <p className="text-sm text-indigo-700 font-medium">Today's guidance:</p>
              <p className="text-sm text-indigo-600">{guidance.tarot.guidance}</p>
            </div>
          </CardContent>
        </Card>

        {/* Fruit of the Day */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Apple className="h-5 w-5 text-red-600" />
              <CardTitle className="text-red-800">Nourishing Fruit</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <h3 className="font-semibold text-lg text-red-700">{guidance.fruit.name}</h3>
            <p className="text-gray-600">{guidance.fruit.benefits}</p>
            <div className="bg-red-50 p-3 rounded-lg border border-red-100">
              <p className="text-sm text-red-700 font-medium">Seasonal note:</p>
              <p className="text-sm text-red-600">{guidance.fruit.season}</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DailyGuidance;