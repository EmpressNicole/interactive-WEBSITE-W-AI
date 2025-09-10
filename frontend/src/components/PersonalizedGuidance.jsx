import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Sparkles, Heart, RefreshCw, Crown, Star, Coffee, Gem, Eye, Droplets } from 'lucide-react';
import { 
  calculateCurrentPhase, 
  getPersonalizedTea, 
  getPersonalizedCrystal, 
  getPersonalizedTarot,
  getCollectiveGuidance 
} from '../utils/aiPersonalization';

const PersonalizedGuidance = ({ theme = 'light', userCycleData = {} }) => {
  const [currentGuidance, setCurrentGuidance] = useState(null);
  const [collectiveGuidance, setCollectiveGuidance] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    // AI Personalization - Calculate current phase and get guidance
    const birthDate = "1983-03-05"; // Your DOB
    const lastPeriod = "2025-01-05"; // Based on mockUserProfile
    
    const phaseData = calculateCurrentPhase(birthDate, lastPeriod);
    const personalizedTea = getPersonalizedTea(phaseData.phase, phaseData.cycleDay, birthDate);
    const personalizedCrystal = getPersonalizedCrystal(phaseData.phase, phaseData.cycleDay, birthDate);
    const personalizedTarot = getPersonalizedTarot(phaseData.phase, phaseData.cycleDay, birthDate);
    const collective = getCollectiveGuidance();
    
    setCurrentGuidance({
      phase: phaseData,
      tea: personalizedTea,
      crystal: personalizedCrystal,
      tarot: personalizedTarot
    });
    
    setCollectiveGuidance(collective);
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    // Simulate AI recalculation
    setTimeout(() => {
      const collective = getCollectiveGuidance();
      setCollectiveGuidance(collective);
      setIsRefreshing(false);
    }, 1000);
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

  const DetailModal = ({ item, type, onClose }) => {
    if (!item) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gold-300 shadow-2xl' 
          : 'bg-gradient-to-br from-purple-800/90 to-pink-800/90 text-white border-gold-300/30'
        } w-full max-w-3xl max-h-[90vh] overflow-y-auto relative`}>
          
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-between">
              <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                {item.name}
              </h3>
              <Button onClick={onClose} variant="ghost" size="sm">✕</Button>
            </div>
            {item.goldFoil && (
              <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                ✨ Gold Foil Sacred Deck ✨
              </Badge>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              {/* Image */}
              <div className="relative rounded-xl overflow-hidden h-64">
                <img 
                  src={item.image} 
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.goldFoil && (
                  <div className="absolute inset-0 bg-gradient-to-br from-gold-300/20 via-transparent to-gold-500/20"></div>
                )}
              </div>

              {/* Benefits */}
              <div className="space-y-3">
                <h6 className={`font-semibold text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  Sacred Benefits:
                </h6>
                {Object.entries(item.benefits).map(([type, benefit]) => (
                  <Card key={type} className={`${theme === 'light' 
                    ? 'bg-gradient-to-r from-amber-50 to-orange-50 border-amber-200' 
                    : 'bg-gradient-to-r from-amber-900/20 to-orange-900/20 border-amber-500/30'
                  } p-3`}>
                    <div className="flex items-center gap-2 mb-2">
                      {getBenefitIcon(type)}
                      <span className="font-semibold text-sm capitalize text-amber-700">
                        {type}
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 leading-relaxed">{benefit}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* Womb Connection */}
            <Card className={`${theme === 'light' 
              ? 'bg-gradient-to-r from-rose-50 to-pink-50 border-rose-200' 
              : 'bg-gradient-to-r from-rose-900/30 to-pink-900/30 border-rose-500/30'
            } p-6`}>
              <div className="flex items-center gap-2 mb-4">
                <Crown className="h-6 w-6 text-rose-600" />
                <h6 className="font-bold text-lg text-rose-700">Sacred Womb Connection</h6>
              </div>
              <p className="text-rose-600 leading-relaxed">{item.wombConnection}</p>
            </Card>

            {/* Preparation/Guidance */}
            {item.preparation && (
              <Card className={`${theme === 'light' 
                ? 'bg-blue-50 border-blue-200' 
                : 'bg-blue-900/30 border-blue-500/30'
              } p-4`}>
                <h6 className="font-semibold text-blue-700 mb-2">Sacred Preparation:</h6>
                <p className="text-sm text-blue-600">{item.preparation}</p>
              </Card>
            )}

            {item.guidance && (
              <Card className={`${theme === 'light' 
                ? 'bg-purple-50 border-purple-200' 
                : 'bg-purple-900/30 border-purple-500/30'
              } p-4`}>
                <h6 className="font-semibold text-purple-700 mb-2">Divine Guidance:</h6>
                <p className="text-sm text-purple-600">{item.guidance}</p>
              </Card>
            )}
          </CardContent>
        </Card>
      </div>
    );
  };

  const [selectedItem, setSelectedItem] = useState(null);

  if (!currentGuidance) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-500"></div>
        <span className="ml-2">AI is personalizing your guidance...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Phase Info */}
      <Card className={`${theme === 'light' 
        ? 'bg-gradient-to-r from-gold-50 to-amber-50 border-gold-300' 
        : 'bg-gradient-to-r from-gold-900/30 to-amber-900/30 border-gold-500/30'
      } p-4 text-center`}>
        <div className="flex items-center justify-between">
          <div>
            <Badge className="bg-gradient-to-r from-red-500 to-rose-600 text-white mb-2">
              Day {currentGuidance.phase.cycleDay} - {currentGuidance.phase.phase} Phase
            </Badge>
            <p className="text-sm text-gray-600">
              Personalized for your {currentGuidance.phase.phase} phase (Birth chart integrated)
            </p>
          </div>
          <Button 
            onClick={handleRefresh}
            variant="ghost" 
            size="sm"
            disabled={isRefreshing}
            className="text-amber-600 hover:bg-amber-100"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </Card>

      {/* Personal Guidance Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Sacred Tea */}
        <Card 
          className={`${theme === 'light' 
            ? 'bg-white border-amber-200 shadow-lg hover:shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
          } transition-all duration-300 hover:scale-105 cursor-pointer`}
          onClick={() => setSelectedItem(currentGuidance.tea)}
        >
          <CardHeader className="text-center pb-3">
            <Coffee className="h-8 w-8 text-amber-600 mx-auto mb-2" />
            <CardTitle className="text-lg">Sacred Tea of the Day</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="relative h-32 rounded-lg overflow-hidden">
              <img 
                src={currentGuidance.tea.image} 
                alt={currentGuidance.tea.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h5 className="font-semibold text-sm text-center">{currentGuidance.tea.name}</h5>
            <p className="text-xs text-gray-600 text-center leading-relaxed">
              {currentGuidance.tea.wombConnection.substring(0, 80)}...
            </p>
            <Button size="sm" variant="ghost" className="w-full text-xs">
              View Sacred Benefits ✨
            </Button>
          </CardContent>
        </Card>

        {/* Sacred Crystal */}
        <Card 
          className={`${theme === 'light' 
            ? 'bg-white border-purple-200 shadow-lg hover:shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
          } transition-all duration-300 hover:scale-105 cursor-pointer`}
          onClick={() => setSelectedItem(currentGuidance.crystal)}
        >
          <CardHeader className="text-center pb-3">
            <Gem className="h-8 w-8 text-purple-600 mx-auto mb-2" />
            <CardTitle className="text-lg">Sacred Crystal of the Day</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="relative h-32 rounded-lg overflow-hidden">
              <img 
                src={currentGuidance.crystal.image} 
                alt={currentGuidance.crystal.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h5 className="font-semibold text-sm text-center">{currentGuidance.crystal.name}</h5>
            <p className="text-xs text-gray-600 text-center leading-relaxed">
              {currentGuidance.crystal.wombConnection.substring(0, 80)}...
            </p>
            <Button size="sm" variant="ghost" className="w-full text-xs">
              View Sacred Benefits ✨
            </Button>
          </CardContent>
        </Card>

        {/* Sacred Tarot */}
        <Card 
          className={`${theme === 'light' 
            ? 'bg-white border-gold-200 shadow-lg hover:shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
          } transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden`}
          onClick={() => setSelectedItem(currentGuidance.tarot)}
        >
          <CardHeader className="text-center pb-3">
            <div className="flex items-center justify-center gap-2">
              <Star className="h-6 w-6 text-gold-600" />
              <CardTitle className="text-lg">Sacred Tarot of the Day</CardTitle>
              <Sparkles className="h-4 w-4 text-gold-500" />
            </div>
            <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white text-xs">
              Gold Foil Deck
            </Badge>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="relative h-32 rounded-lg overflow-hidden">
              <img 
                src={currentGuidance.tarot.image} 
                alt={currentGuidance.tarot.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-gold-300/20 via-transparent to-gold-500/20"></div>
            </div>
            <h5 className="font-semibold text-sm text-center">{currentGuidance.tarot.name}</h5>
            <p className="text-xs text-gray-600 text-center leading-relaxed">
              {currentGuidance.tarot.wombConnection.substring(0, 80)}...
            </p>
            <Button size="sm" variant="ghost" className="w-full text-xs">
              View Sacred Benefits ✨
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Collective Guidance */}
      <Card className={`${theme === 'light' 
        ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200' 
        : 'bg-gradient-to-r from-purple-800/60 to-pink-800/60 border-gold-300/20'
      } shadow-lg`}>
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center gap-2">
            <Sparkles className="h-5 w-5 text-purple-600" />
            Collective Sacred Message
            <Sparkles className="h-5 w-5 text-purple-600" />
          </CardTitle>
          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
            {collectiveGuidance?.theme}
          </Badge>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-lg font-medium text-purple-700 mb-4">
            {collectiveGuidance?.message}
          </p>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <Coffee className="h-4 w-4 text-amber-600 mx-auto mb-1" />
              <p className="font-medium">Collective Tea</p>
              <p className="text-xs text-gray-600">{collectiveGuidance?.tea}</p>
            </div>
            <div>
              <Gem className="h-4 w-4 text-purple-600 mx-auto mb-1" />
              <p className="font-medium">Collective Crystal</p>
              <p className="text-xs text-gray-600">{collectiveGuidance?.crystal}</p>
            </div>
            <div>
              <Star className="h-4 w-4 text-gold-600 mx-auto mb-1" />
              <p className="font-medium">Collective Card</p>
              <p className="text-xs text-gray-600">{collectiveGuidance?.tarot}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detail Modal */}
      {selectedItem && (
        <DetailModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </div>
  );
};

export default PersonalizedGuidance;