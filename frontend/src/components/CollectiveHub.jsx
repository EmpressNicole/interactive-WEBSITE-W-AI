import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Crown, Heart, Sparkles, Moon, Star, Droplets, Coffee, Gem, Eye, Flower, Sunrise, Sunset } from 'lucide-react';
import { mockLifePhases, mockDiverseWomen, mockDailyGuidance } from '../mockData';

const DynamicHomepage = ({ theme = 'light' }) => {
  const [selectedPhase, setSelectedPhase] = useState('all');
  const [selectedLifePhase, setSelectedLifePhase] = useState(null);

  const getPhaseColor = (phase) => {
    switch (phase) {
      case 'Menstrual': return 'from-red-500 to-rose-600';
      case 'Follicular': return 'from-green-500 to-emerald-600';
      case 'Ovulatory': return 'from-gold-500 to-amber-600';
      case 'Luteal': return 'from-purple-500 to-violet-600';
      case 'Pre-Ovulatory': return 'from-pink-500 to-rose-600';
      case 'Late Luteal': return 'from-indigo-500 to-purple-600';
      default: return 'from-gray-500 to-slate-600';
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

  const DetailedGuidanceModal = ({ member, onClose }) => {
    if (!member) return null;

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gold-300 shadow-2xl' 
          : 'bg-gradient-to-br from-purple-800/90 to-pink-800/90 text-white border-gold-300/30'
        } w-full max-w-4xl max-h-[90vh] overflow-y-auto relative`}>
          
          <CardHeader className="text-center pb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src={member.avatar} 
                  alt={member.username}
                  className="w-12 h-12 rounded-full border-2 border-gold-400"
                />
                <div>
                  <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                    {member.username}
                    {member.isFounder && <Crown className="inline h-5 w-5 ml-2 text-gold-500" />}
                  </h3>
                  <Badge className={`bg-gradient-to-r ${getPhaseColor(member.phase)} text-white`}>
                    Day {member.cycleDay} - {member.phase}
                  </Badge>
                </div>
              </div>
              <Button onClick={onClose} variant="ghost" size="sm">
                ✕
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-8">
            {/* Tea of the Day */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Coffee className="h-6 w-6 text-amber-600" />
                <h4 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  Sacred Tea of the Day
                </h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img 
                    src={member.dailyGuidance.tea.image} 
                    alt={member.dailyGuidance.tea.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h5 className="text-white font-semibold text-lg">{member.dailyGuidance.tea.name}</h5>
                    <p className="text-white/80 text-sm italic">{member.dailyGuidance.tea.wombMessage}</p>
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
                  Sacred Crystal of the Day
                </h4>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative rounded-xl overflow-hidden">
                  <img 
                    src={member.dailyGuidance.crystal.image} 
                    alt={member.dailyGuidance.crystal.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h5 className="text-white font-semibold text-lg">{member.dailyGuidance.crystal.name}</h5>
                    <p className="text-white/80 text-sm italic">{member.dailyGuidance.crystal.wombMessage}</p>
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
                  Sacred Tarot of the Day
                </h4>
                <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                  ✨ Gold Foil Deck ✨
                </Badge>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative rounded-xl overflow-hidden">
                  <div className="relative">
                    <img 
                      src={member.dailyGuidance.tarot.image} 
                      alt={member.dailyGuidance.tarot.name}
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
                    <h5 className="text-gold-600 font-bold text-xl">{member.dailyGuidance.tarot.name}</h5>
                    <p className="text-gold-500 text-sm italic mt-2">{member.dailyGuidance.tarot.wombMessage}</p>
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
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1503957572538-b54b4d85388b')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-transparent"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <h2 className="text-6xl font-bold text-white drop-shadow-lg">
            Sacred Collective Hub
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Witness the divine feminine in all her phases. Each sister's personalized tea, crystal, and tarot card 
            reflects her unique journey through the sacred cycle. We are all connected by the same moon.
          </p>
          <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white text-lg px-6 py-2">
            🌙 Sacred Sisterhood Collective 🌙
          </Badge>
        </div>
      </div>

      {/* Filter Options */}
      <div className="flex flex-wrap gap-2 justify-center">
        {['all', 'Menstrual', 'Follicular', 'Ovulatory', 'Luteal'].map((phase) => (
          <Button
            key={phase}
            onClick={() => setSelectedView(phase)}
            variant={selectedView === phase ? "default" : "ghost"}
            className={`${selectedView === phase 
              ? "bg-gradient-to-r from-gold-500 to-amber-500 text-white"
              : theme === 'light' 
                ? 'text-amber-600 hover:bg-amber-50' 
                : 'text-gold-300 hover:bg-gold-500/20'
            }`}
          >
            {phase === 'all' ? 'All Sisters' : phase}
          </Button>
        ))}
      </div>

      {/* Community Members Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCommunityMembers
          .filter(member => selectedView === 'all' || member.phase === selectedView)
          .map((member) => (
            <Card key={member.id} className={`${theme === 'light' 
              ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
              : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
            } transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden`}
            onClick={() => setSelectedMember(member)}>
              
              {/* Background pattern */}
              <div 
                className="absolute inset-0 opacity-5 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1597206380158-1e9410c098e3')`,
                }}
              />

              <CardHeader className="relative text-center pb-3">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <img 
                    src={member.avatar} 
                    alt={member.username}
                    className="w-16 h-16 rounded-full border-3 border-gold-400 shadow-lg"
                  />
                  {member.isFounder && (
                    <Crown className="h-6 w-6 text-gold-500" />
                  )}
                </div>
                <CardTitle className={`${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  {member.username}
                </CardTitle>
                <Badge className={`bg-gradient-to-r ${getPhaseColor(member.phase)} text-white`}>
                  Day {member.cycleDay} - {member.phase}
                </Badge>
              </CardHeader>

              <CardContent className="relative space-y-4">
                {/* Tea */}
                <div className="flex items-center gap-3 p-3 bg-amber-50 rounded-lg">
                  <img 
                    src={member.dailyGuidance.tea.image} 
                    alt="Sacred Tea"
                    className="w-12 h-12 rounded-full object-cover border-2 border-amber-300"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-amber-800">Sacred Tea</p>
                    <p className="text-xs text-amber-600 truncate">{member.dailyGuidance.tea.name}</p>
                  </div>
                  <Coffee className="h-4 w-4 text-amber-600" />
                </div>

                {/* Crystal */}
                <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                  <img 
                    src={member.dailyGuidance.crystal.image} 
                    alt="Sacred Crystal"
                    className="w-12 h-12 rounded-full object-cover border-2 border-purple-300"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-purple-800">Sacred Crystal</p>
                    <p className="text-xs text-purple-600 truncate">{member.dailyGuidance.crystal.name}</p>
                  </div>
                  <Gem className="h-4 w-4 text-purple-600" />
                </div>

                {/* Tarot */}
                <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-gold-50 to-amber-50 rounded-lg relative">
                  <div className="relative">
                    <img 
                      src={member.dailyGuidance.tarot.image} 
                      alt="Sacred Tarot"
                      className="w-12 h-12 rounded object-cover border-2 border-gold-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-gold-300/30 to-transparent rounded"></div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-1">
                      <p className="text-xs font-medium text-gold-800">Sacred Tarot</p>
                      <Sparkles className="h-3 w-3 text-gold-500" />
                    </div>
                    <p className="text-xs text-gold-600 truncate">{member.dailyGuidance.tarot.name}</p>
                  </div>
                  <Star className="h-4 w-4 text-gold-600" />
                </div>

                <div className="text-center pt-2">
                  <Button 
                    size="sm" 
                    variant="ghost"
                    className="text-xs text-purple-600 hover:bg-purple-50"
                  >
                    View Full Guidance ✨
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {/* Detailed Modal */}
      {selectedMember && (
        <DetailedGuidanceModal 
          member={selectedMember} 
          onClose={() => setSelectedMember(null)} 
        />
      )}
    </div>
  );
};

export default CollectiveHub;