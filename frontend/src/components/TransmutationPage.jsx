import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Wind, Mountain, Flame, Waves, Sparkles, Circle } from 'lucide-react';
import { mockTransmutationTips } from '../mockData';

const TransmutationPage = ({ theme = 'light' }) => {
  const getElementIcon = (element) => {
    switch (element) {
      case 'Air': return <Wind className="h-5 w-5" />;
      case 'Earth': return <Mountain className="h-5 w-5" />;
      case 'Fire': return <Flame className="h-5 w-5" />;
      case 'Water': return <Waves className="h-5 w-5" />;
      case 'Spirit': return <Sparkles className="h-5 w-5" />;
      default: return <Circle className="h-5 w-5" />;
    }
  };

  const getElementColor = (element) => {
    switch (element) {
      case 'Air': return 'sky';
      case 'Earth': return 'emerald';
      case 'Fire': return 'red';
      case 'Water': return 'blue';
      case 'Spirit': return 'purple';
      default: return 'gray';
    }
  };

  return (
    <div className="space-y-8">
      {/* Transmutation Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1655943508401-5f1e2cce820e')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <h1 className="text-6xl font-bold text-white drop-shadow-lg">
            Transmutation & Elevation
          </h1>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            Transform your shadows into light, your wounds into wisdom, and your pain into power. 
            This is the sacred art of feminine alchemy - turning the lead of your experiences into the gold of your soul.
          </p>
        </div>
      </div>

      {/* Sacred Alchemy Introduction */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-amber-200 shadow-xl' 
        : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1651507225850-4721bd4b537e')`,
          }}
        ></div>
        <CardContent className="pt-8 pb-8 relative">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Sparkles className={`h-12 w-12 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
            </div>
            <h2 className={`text-3xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
              The Sacred Art of Feminine Alchemy
            </h2>
            <p className={`text-lg max-w-3xl mx-auto leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
              Transmutation is not about bypassing your emotions or experiences, but about consciously working with them. 
              As divine feminine beings, we have the innate power to transform any energy into love, wisdom, and empowerment. 
              Each practice below works with the five sacred elements to support your alchemical journey.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Transmutation Practices */}
      <div className="space-y-6">
        <h3 className={`text-2xl font-bold text-center ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
          Sacred Transmutation Practices
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTransmutationTips.map((practice) => {
            const elementColor = getElementColor(practice.element);
            return (
              <Card key={practice.id} className={`${theme === 'light' 
                ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
                : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-2xl'
              } transition-all duration-300 hover:scale-105 relative overflow-hidden group`}>
                <div 
                  className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1706714134209-bb8e32070586')`,
                  }}
                ></div>
                <CardHeader className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getElementIcon(practice.element)}
                      <CardTitle className={`text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                        {practice.title}
                      </CardTitle>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`border-${elementColor}-300 text-${elementColor}-700 bg-${elementColor}-50`}
                    >
                      {practice.element}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 relative">
                  <p className={`leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                    {practice.content}
                  </p>
                  <div className="flex items-center justify-between">
                    <Badge 
                      variant="secondary" 
                      className={theme === 'light' 
                        ? 'bg-amber-100 text-amber-800' 
                        : 'bg-gold-500/20 text-gold-200'
                      }
                    >
                      Practice: {practice.practice}
                    </Badge>
                  </div>
                  <Button 
                    variant="outline" 
                    className={`w-full ${theme === 'light' 
                      ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                      : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
                    }`}
                  >
                    Begin Practice
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Sacred Elevation Principles */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-purple-200 shadow-xl' 
        : 'bg-gradient-to-br from-indigo-800/80 to-purple-800/80 text-white border-gold-300/30'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1588527962980-72746d95973e')`,
          }}
        ></div>
        <CardHeader className="relative">
          <CardTitle className={`text-center text-2xl ${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
            The Seven Sacred Principles of Elevation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 relative">
          <div className="grid md:grid-cols-2 gap-6">
            <div className={`space-y-4 ${theme === 'light' ? 'text-gray-700' : 'text-purple-100'}`}>
              <div className="flex items-start gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>1</span>
                <div>
                  <h4 className="font-semibold mb-1">Witness Without Judgment</h4>
                  <p className="text-sm">Observe your emotions and experiences with sacred neutrality.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>2</span>
                <div>
                  <h4 className="font-semibold mb-1">Feel Fully, Flow Freely</h4>
                  <p className="text-sm">Allow emotions to move through you like sacred water.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>3</span>
                <div>
                  <h4 className="font-semibold mb-1">Extract the Medicine</h4>
                  <p className="text-sm">Find the wisdom and gifts hidden within challenges.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>4</span>
                <div>
                  <h4 className="font-semibold mb-1">Integrate with Love</h4>
                  <p className="text-sm">Embrace all parts of yourself with fierce compassion.</p>
                </div>
              </div>
            </div>
            <div className={`space-y-4 ${theme === 'light' ? 'text-gray-700' : 'text-purple-100'}`}>
              <div className="flex items-start gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>5</span>
                <div>
                  <h4 className="font-semibold mb-1">Alchemize Through Action</h4>
                  <p className="text-sm">Transform insights into embodied change and new patterns.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>6</span>
                <div>
                  <h4 className="font-semibold mb-1">Share Your Medicine</h4>
                  <p className="text-sm">Offer your transformed energy as a gift to the collective.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>7</span>
                <div>
                  <h4 className="font-semibold mb-1">Celebrate Your Evolution</h4>
                  <p className="text-sm">Honor every step of your sacred transformation journey.</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default TransmutationPage;