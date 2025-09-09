import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Leaf, Gem, Sparkles, Apple, Quote } from 'lucide-react';
import { mockDailyGuidance } from '../mockData';

const DailyGuidance = ({ theme = 'light' }) => {
  const guidance = mockDailyGuidance;

  return (
    <div className="space-y-6">
      {/* Daily Quote with Goddess Image */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-amber-200 shadow-xl' 
        : 'bg-gradient-to-br from-gold-500/20 via-amber-400/20 to-orange-500/20 backdrop-blur-sm border-gold-300/50 shadow-2xl'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1534804649950-a1077ae87c5d')`,
          }}
        ></div>
        <CardContent className="pt-6 relative">
          <div className="flex items-start gap-4">
            <Quote className={`h-10 w-10 flex-shrink-0 mt-1 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
            <div>
              <p className={`font-medium italic text-xl leading-relaxed ${theme === 'light' ? 'text-gray-800' : 'text-gold-100'}`}>
                "{guidance.quote}"
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Daily Recommendations Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Tea of the Day */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-green-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-green-600/80 via-emerald-500/80 to-teal-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/1121123/pexels-photo-1121123.jpeg')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Leaf className={`h-5 w-5 ${theme === 'light' ? 'text-green-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-green-800' : 'text-gold-200'}>Sacred Tea</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-green-700' : 'text-gold-100'}`}>
              {guidance.tea.name}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-green-100'}>{guidance.tea.benefits}</p>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-green-50 border-green-200' 
              : 'bg-gradient-to-r from-green-800/50 to-teal-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-green-700' : 'text-gold-200'}`}>
                Sacred Preparation:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-green-600' : 'text-green-100'}`}>
                {guidance.tea.preparation}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Crystal of the Day */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-purple-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-purple-600/80 via-pink-600/80 to-red-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1626470408813-f0059745d58b')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Gem className={`h-5 w-5 ${theme === 'light' ? 'text-purple-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-purple-800' : 'text-gold-200'}>Crystal Energy</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-purple-700' : 'text-gold-100'}`}>
              {guidance.crystal.name}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-purple-100'}>{guidance.crystal.meaning}</p>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-purple-50 border-purple-200' 
              : 'bg-gradient-to-r from-purple-800/50 to-pink-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-purple-700' : 'text-gold-200'}`}>
                Sacred Placement:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-purple-600' : 'text-purple-100'}`}>
                {guidance.crystal.placement}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Tarot Card */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-indigo-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-indigo-600/80 via-purple-600/80 to-pink-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1517187654069-ba29110a1d9e')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Sparkles className={`h-5 w-5 ${theme === 'light' ? 'text-indigo-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-indigo-800' : 'text-gold-200'}>Tarot Wisdom</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-indigo-700' : 'text-gold-100'}`}>
              {guidance.tarot.card}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-indigo-100'}>{guidance.tarot.meaning}</p>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-indigo-50 border-indigo-200' 
              : 'bg-gradient-to-r from-indigo-800/50 to-purple-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-indigo-700' : 'text-gold-200'}`}>
                Divine Guidance:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-indigo-600' : 'text-indigo-100'}`}>
                {guidance.tarot.guidance}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Fruit of the Day */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-red-200 shadow-xl hover:shadow-2xl' 
          : 'bg-gradient-to-br from-red-600/80 via-pink-600/80 to-rose-600/80 backdrop-blur-sm border-gold-300/30 text-white hover:shadow-2xl'
        } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/5961622/pexels-photo-5961622.jpeg')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center gap-2">
              <Apple className={`h-5 w-5 ${theme === 'light' ? 'text-red-600' : 'text-gold-300'}`} />
              <CardTitle className={theme === 'light' ? 'text-red-800' : 'text-gold-200'}>Sacred Fruit</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 relative">
            <h3 className={`font-semibold text-xl ${theme === 'light' ? 'text-red-700' : 'text-gold-100'}`}>
              {guidance.fruit.name}
            </h3>
            <p className={theme === 'light' ? 'text-gray-600' : 'text-red-100'}>{guidance.fruit.benefits}</p>
            <div className={`p-3 rounded-lg border ${theme === 'light' 
              ? 'bg-red-50 border-red-200' 
              : 'bg-gradient-to-r from-red-800/50 to-pink-800/50 border-gold-300/20'
            }`}>
              <p className={`text-sm font-medium ${theme === 'light' ? 'text-red-700' : 'text-gold-200'}`}>
                Divine Season:
              </p>
              <p className={`text-sm ${theme === 'light' ? 'text-red-600' : 'text-red-100'}`}>
                {guidance.fruit.season}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DailyGuidance;