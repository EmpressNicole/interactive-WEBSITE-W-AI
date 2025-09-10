import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Crown, Heart, Sparkles, Moon, Star, Droplets, Coffee, Gem, Eye, Flower, Sunrise, Sunset } from 'lucide-react';
import { mockLifePhases, mockDiverseWomen, mockDailyGuidance } from '../mockData';

const DynamicHomepage = ({ theme = 'light' }) => {
  const [selectedPhase, setSelectedPhase] = useState('all');
  const [selectedLifePhase, setSelectedLifePhase] = useState(null);

  const getPhaseIcon = (phase) => {
    switch (phase) {
      case 'Beginning': return <Sunrise className="h-5 w-5" />;
      case 'Cycling': return <Moon className="h-5 w-5" />;
      case 'Transitioning': return <Star className="h-5 w-5" />;
      case 'Wisdom': return <Crown className="h-5 w-5" />;
      default: return <Heart className="h-5 w-5" />;
    }
  };

  const getBenefitIcon = (type) => {
    switch (type) {
      case 'mental': return <Eye className="h-4 w-4" />;
      case 'spiritual': return <Star className="h-4 w-4" />;
      case 'emotional': return <Heart className="h-4 w-4" />;
      case 'physical': return <Droplets className="h-4 w-4" />;
      case 'financial': return <Crown className="h-4 w-4" />;
      default: return <Sparkles className="h-4 w-4" />;
    }
  };

  const DetailedPhaseModal = ({ lifePhase, onClose }) => {
    if (!lifePhase) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gold-300 shadow-2xl' 
          : 'bg-gradient-to-br from-purple-800/90 to-pink-800/90 text-white border-gold-300/30'
        } w-full max-w-4xl max-h-[90vh] overflow-y-auto relative`}>
          
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`bg-gradient-to-r ${lifePhase.color} p-3 rounded-full text-white`}>
                  {getPhaseIcon(lifePhase.phase)}
                </div>
                <div>
                  <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                    {lifePhase.name}
                  </h3>
                  <Badge className={`bg-gradient-to-r ${lifePhase.color} text-white`}>
                    {lifePhase.ageRange}
                  </Badge>
                </div>
              </div>
              <Button onClick={onClose} variant="ghost" size="sm">
                ✕
              </Button>
            </div>
            <p className={`mt-4 text-center ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
              {lifePhase.description}
            </p>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Tea of the Day */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Coffee className="h-6 w-6 text-amber-600" />
                <h4 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  Sacred Tea for This Life Phase
                </h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img 
                    src={lifePhase.dailyGuidance.tea.image} 
                    alt={lifePhase.dailyGuidance.tea.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h5 className="text-white font-semibold text-lg">{lifePhase.dailyGuidance.tea.name}</h5>
                    <p className="text-white/80 text-sm italic">{lifePhase.dailyGuidance.tea.wombMessage}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(mockDailyGuidance.tea.benefits).map(([type, benefit]) => (
                    <Card key={type} className={`${theme === 'light' 
                      ? 'bg-amber-50 border-amber-200' 
                      : 'bg-amber-900/30 border-amber-500/30'
                    } p-3`}>
                      <div className="flex items-center gap-2 mb-2">
                        {getBenefitIcon(type)}
                        <span className="font-semibold text-sm capitalize text-amber-700">
                          {type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {benefit.substring(0, 80)}...
                      </p>
                    </Card>
                  ))}
                </div>
              </div>

              <Card className={`${theme === 'light' 
                ? 'bg-red-50 border-red-200' 
                : 'bg-red-900/30 border-red-500/30'
              } p-4`}>
                <h6 className="font-semibold text-red-700 mb-2">🌹 Sacred Womb Connection:</h6>
                <p className="text-sm text-red-600 leading-relaxed">
                  {mockDailyGuidance.tea.wombConnection}
                </p>
              </Card>
            </div>

            {/* Crystal of the Day */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Gem className="h-6 w-6 text-purple-600" />
                <h4 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  Sacred Crystal for This Life Phase
                </h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img 
                    src={lifePhase.dailyGuidance.crystal.image} 
                    alt={lifePhase.dailyGuidance.crystal.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h5 className="text-white font-semibold text-lg">{lifePhase.dailyGuidance.crystal.name}</h5>
                    <p className="text-white/80 text-sm italic">{lifePhase.dailyGuidance.crystal.wombMessage}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(mockDailyGuidance.crystal.benefits).map(([type, benefit]) => (
                    <Card key={type} className={`${theme === 'light' 
                      ? 'bg-purple-50 border-purple-200' 
                      : 'bg-purple-900/30 border-purple-500/30'
                    } p-3`}>
                      <div className="flex items-center gap-2 mb-2">
                        {getBenefitIcon(type)}
                        <span className="font-semibold text-sm capitalize text-purple-700">
                          {type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {benefit.substring(0, 80)}...
                      </p>
                    </Card>
                  ))}
                </div>
              </div>

              <Card className={`${theme === 'light' 
                ? 'bg-orange-50 border-orange-200' 
                : 'bg-orange-900/30 border-orange-500/30'
              } p-4`}>
                <h6 className="font-semibold text-orange-700 mb-2">🔮 Sacred Womb Connection:</h6>
                <p className="text-sm text-orange-600 leading-relaxed">
                  {mockDailyGuidance.crystal.wombConnection}
                </p>
              </Card>
            </div>

            {/* Tarot of the Day */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Star className="h-6 w-6 text-gold-600" />
                <h4 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  Sacred Tarot for This Life Phase
                </h4>
                <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                  ✨ Gold Foil Deck ✨
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative rounded-xl overflow-hidden">
                  <div className="relative">
                    <img 
                      src={lifePhase.dailyGuidance.tarot.image} 
                      alt={lifePhase.dailyGuidance.tarot.name}
                      className="w-full h-80 object-cover rounded-xl"
                    />
                    {/* Gold foil effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-300/20 via-transparent to-gold-500/20 rounded-xl"></div>
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                        Gold Foil
                      </Badge>
                    </div>
                  </div>
                  <div className="mt-4 text-center">
                    <h5 className="text-gold-600 font-bold text-xl">{lifePhase.dailyGuidance.tarot.name}</h5>
                    <p className="text-gold-500 text-sm italic mt-2">{lifePhase.dailyGuidance.tarot.wombMessage}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(mockDailyGuidance.tarot.benefits).map(([type, benefit]) => (
                    <Card key={type} className={`${theme === 'light' 
                      ? 'bg-gold-50 border-gold-200' 
                      : 'bg-gold-900/30 border-gold-500/30'
                    } p-3`}>
                      <div className="flex items-center gap-2 mb-2">
                        {getBenefitIcon(type)}
                        <span className="font-semibold text-sm capitalize text-gold-700">
                          {type}
                        </span>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {benefit.substring(0, 80)}...
                      </p>
                    </Card>
                  ))}
                </div>
              </div>

              <Card className={`${theme === 'light' 
                ? 'bg-gold-50 border-gold-200' 
                : 'bg-gold-900/30 border-gold-500/30'
              } p-4`}>
                <h6 className="font-semibold text-gold-700 mb-2">👑 Sacred Womb Connection:</h6>
                <p className="text-sm text-gold-600 leading-relaxed">
                  {mockDailyGuidance.tarot.wombConnection}
                </p>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  };

  return (
    <div className="space-y-8">
      {/* Hero Section - Diverse Women Collective */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div className="absolute inset-0 grid grid-cols-3 gap-1 opacity-60">
          {mockDiverseWomen.slice(0, 6).map((woman) => (
            <div key={woman.id} className="relative">
              <img 
                src={woman.image} 
                alt="Divine Feminine"
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <h2 className="text-6xl font-bold text-white drop-shadow-lg">
            Every Phase is Sacred
          </h2>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            From first moon to wise woman, every phase of our feminine journey deserves honor. 
            Explore personalized tea, crystal, and tarot guidance for each sacred stage of womanhood.
          </p>
          <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white text-lg px-6 py-2">
            🌙 Complete Feminine Journey 🌙
          </Badge>
        </div>
      </div>

      {/* Phase Filter Options */}
      <div className="flex flex-wrap gap-2 justify-center">
        {['all', 'Beginning', 'Cycling', 'Transitioning', 'Wisdom'].map((phase) => (
          <Button
            key={phase}
            onClick={() => setSelectedPhase(phase)}
            variant={selectedPhase === phase ? "default" : "ghost"}
            className={`flex items-center gap-2 ${selectedPhase === phase 
              ? "bg-gradient-to-r from-gold-500 to-amber-500 text-white"
              : theme === 'light' 
                ? 'text-amber-600 hover:bg-amber-50' 
                : 'text-gold-300 hover:bg-gold-500/20'
            }`}
          >
            {phase !== 'all' && getPhaseIcon(phase)}
            {phase === 'all' ? 'All Phases' : phase}
          </Button>
        ))}
      </div>

      {/* Life Phases Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockLifePhases
          .filter(phase => selectedPhase === 'all' || phase.phase === selectedPhase)
          .map((lifePhase) => (
            <Card key={lifePhase.id} className={`${theme === 'light' 
              ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
              : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
            } transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden`}
            onClick={() => setSelectedLifePhase(lifePhase)}>
              
              {/* Background pattern */}
              <div 
                className="absolute inset-0 opacity-5 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1597206380158-1e9410c098e3')`,
                }}
              />

              <CardHeader className="relative text-center pb-3">
                <div className="flex items-center justify-center mb-4">
                  <div className={`bg-gradient-to-r ${lifePhase.color} p-4 rounded-full text-white shadow-lg`}>
                    {getPhaseIcon(lifePhase.phase)}
                  </div>
                </div>
                <CardTitle className={`text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  {lifePhase.name}
                </CardTitle>
                <Badge className={`bg-gradient-to-r ${lifePhase.color} text-white`}>
                  {lifePhase.ageRange}
                </Badge>
                <p className={`text-sm mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  {lifePhase.description}
                </p>
              </CardHeader>

              <CardContent className="relative space-y-4">
                {/* Tea Preview */}
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                  <Coffee className="h-4 w-4 text-amber-600" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-amber-800">Sacred Tea</p>
                    <p className="text-xs text-amber-600 truncate">{lifePhase.dailyGuidance.tea.name}</p>
                  </div>
                </div>

                {/* Crystal Preview */}
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <Gem className="h-4 w-4 text-purple-600" />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-purple-800">Sacred Crystal</p>
                    <p className="text-xs text-purple-600 truncate">{lifePhase.dailyGuidance.crystal.name}</p>
                  </div>
                </div>

                {/* Tarot Preview */}
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-gold-50 to-amber-50 rounded-lg relative">
                  <Star className="h-4 w-4 text-gold-600" />
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-medium text-gold-800">Sacred Tarot</p>
                      <Sparkles className="h-3 w-3 text-gold-500" />
                    </div>
                    <p className="text-xs text-gold-600 truncate">{lifePhase.dailyGuidance.tarot.name}</p>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="text-xs text-purple-600 hover:bg-purple-50"
                  >
                    Explore This Phase ✨
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {/* Inspiring Quotes from Diverse Women */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockDiverseWomen.map((woman) => (
          <Card key={woman.id} className={`${theme === 'light' 
            ? 'bg-gradient-to-br from-amber-50 to-gold-50 border-amber-200' 
            : 'bg-gradient-to-br from-purple-800/40 to-pink-800/40 border-gold-300/20'
          } relative overflow-hidden`}>
            <CardContent className="p-4 text-center">
              <img 
                src={woman.image} 
                alt="Sacred Sister"
                className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-gold-400"
              />
              <p className={`text-sm italic ${theme === 'light' ? 'text-gray-700' : 'text-pink-200'}`}>
                "{woman.quote}"
              </p>
              <Badge className="mt-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
                {woman.ethnicity}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Modal */}
      {selectedLifePhase && (
        <DetailedPhaseModal 
          lifePhase={selectedLifePhase} 
          onClose={() => setSelectedLifePhase(null)} 
        />
      )}
    </div>
  );
};

export default DynamicHomepage;