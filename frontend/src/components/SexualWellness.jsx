import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Heart, Flame, Shield, Crown } from 'lucide-react';
import { mockSexualHealthTips, mockEmpowermentTips } from '../mockData';

const SexualWellness = ({ theme = 'light' }) => {
  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Vaginal Health': return <Heart className="h-4 w-4" />;
      case 'Self-Care': return <Flame className="h-4 w-4" />;
      case 'Physical Health': return <Shield className="h-4 w-4" />;
      case 'Sexual Wellness': return <Crown className="h-4 w-4" />;
      case 'Empowerment': return <Crown className="h-4 w-4" />;
      default: return <Heart className="h-4 w-4" />;
    }
  };

  const getEmpowermentIcon = (category) => {
    switch (category) {
      case 'Body Autonomy': return <Crown className="h-4 w-4 text-gold-500" />;
      case 'Professional Life': return <Shield className="h-4 w-4 text-purple-500" />;
      case 'Communication': return <Flame className="h-4 w-4 text-red-500" />;
      case 'Mindful Living': return <Heart className="h-4 w-4 text-pink-500" />;
      case 'Financial Power': return <Crown className="h-4 w-4 text-amber-500" />;
      default: return <Heart className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Empowerment Hero Section */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1592530392525-9d8469678dac')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <h2 className="text-5xl font-bold text-white drop-shadow-lg">
            Sacred Sexuality & Empowerment
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Embrace your divine feminine power through sacred sexuality, body autonomy, and fearless self-expression.
          </p>
        </div>
      </div>

      {/* Sexual Health Tips */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 p-2 rounded-full">
            <Flame className="h-6 w-6 text-white" />
          </div>
          <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
            Sexual Health Wisdom
          </h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockSexualHealthTips.map((tip) => (
            <Card key={tip.id} className={`${theme === 'light' 
              ? 'bg-white border-pink-200 shadow-xl hover:shadow-2xl' 
              : 'bg-gradient-to-br from-red-50 via-pink-50 to-purple-50 border-pink-200 hover:shadow-xl'
            } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
              <div 
                className="absolute inset-0 opacity-5 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1634052117820-f031394e823d')`,
                }}
              ></div>
              <CardHeader className="relative">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(tip.category)}
                    <CardTitle className={`text-lg ${theme === 'light' ? 'text-red-800' : 'text-red-800'}`}>
                      {tip.title}
                    </CardTitle>
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={theme === 'light' 
                      ? 'bg-gradient-to-r from-pink-100 to-red-100 text-red-700 border-red-200' 
                      : 'bg-gradient-to-r from-pink-100 to-red-100 text-red-700 border-red-200'
                    }
                  >
                    {tip.phase}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative">
                <Badge variant="outline" className="border-purple-300 text-purple-700">
                  {tip.category}
                </Badge>
                <p className="text-gray-700 leading-relaxed">{tip.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Empowerment Section */}
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-purple-500 to-gold-500 p-2 rounded-full">
            <Crown className="h-6 w-6 text-white" />
          </div>
          <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
            Goddess Empowerment
          </h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockEmpowermentTips.map((tip) => (
            <Card key={tip.id} className={`${theme === 'light' 
              ? 'bg-white border-purple-200 shadow-xl hover:shadow-2xl' 
              : 'bg-gradient-to-br from-purple-50 via-gold-50 to-amber-50 border-purple-200 hover:shadow-xl'
            } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
              <div 
                className="absolute inset-0 opacity-5 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1636986905406-758b0e280f49')`,
                }}
              ></div>
              <CardHeader className="relative">
                <div className="flex items-center gap-2">
                  {getEmpowermentIcon(tip.category)}
                  <CardTitle className={`text-lg ${theme === 'light' ? 'text-purple-800' : 'text-purple-800'}`}>
                    {tip.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 relative">
                <Badge 
                  variant="outline" 
                  className="border-amber-300 text-amber-700 bg-gradient-to-r from-gold-50 to-amber-50"
                >
                  {tip.category}
                </Badge>
                <p className="text-gray-700 leading-relaxed">{tip.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Sacred Practices Card */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-amber-200 shadow-2xl' 
        : 'bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 text-white border-none shadow-2xl'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-10 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1636987050384-9b079c700f63')`,
          }}
        ></div>
        <CardContent className="pt-8 pb-8 relative">
          <div className="text-center space-y-4">
            <div className="flex justify-center">
              <Crown className={`h-12 w-12 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
            </div>
            <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-white'}`}>
              Your Body, Your Temple
            </h3>
            <p className={`text-lg max-w-2xl mx-auto leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
              Remember: You are the goddess of your own body. Honor your desires, set fierce boundaries, 
              and never apologize for taking up space. Your pleasure, your power, your choice - always.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SexualWellness;