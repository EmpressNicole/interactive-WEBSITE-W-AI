import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  UserPlus, MessageCircle, Heart, Star, Crown, Users, 
  Calendar, MapPin, Coffee, Gem, Eye 
} from 'lucide-react';

const CommunityMembers = ({ theme = 'light' }) => {
  const [connectionRequests, setConnectionRequests] = useState({});
  const [connections, setConnections] = useState({});

  // Community members with diverse representation and phases
  const communityMembers = [
    {
      id: "1",
      username: "EmpressNicole",
      displayName: "Nicole",
      avatar: "https://images.unsplash.com/photo-1503957572538-b54b4d85388b?w=150&h=150&fit=crop&crop=face",
      isFounder: true,
      location: "New York, NY",
      joinDate: "2024-01-01",
      phase: "Menstrual",
      cycleDay: 5,
      bio: "Sacred feminine wellness creator and divine feminine embodiment coach 🌙",
      interests: ["Sacred Sexuality", "Moon Cycles", "Crystal Healing"],
      currentGuidance: {
        tea: "Red Raspberry Leaf & Rose Hips",
        crystal: "Red Jasper",
        tarot: "Death (Transformation)"
      },
      isOnline: true,
      mutualConnections: 0
    },
    {
      id: "2", 
      username: "moon_goddess_luna",
      displayName: "Luna",
      avatar: "https://images.unsplash.com/photo-1612659513025-fe37f67574d6?w=150&h=150&fit=crop&crop=face",
      location: "Los Angeles, CA",
      joinDate: "2024-02-15",
      phase: "Ovulatory",
      cycleDay: 14,
      bio: "Yoga teacher and lunar cycle enthusiast. Helping women reconnect with their natural rhythms ✨",
      interests: ["Yoga", "Moon Rituals", "Plant Medicine"],
      currentGuidance: {
        tea: "Rose Petal & Hibiscus",
        crystal: "Carnelian",
        tarot: "The Empress"
      },
      isOnline: true,
      mutualConnections: 3
    },
    {
      id: "3",
      username: "crystal_priestess",
      displayName: "Amara",
      avatar: "https://images.unsplash.com/photo-1597206380158-1e9410c098e3?w=150&h=150&fit=crop&crop=face",
      location: "Toronto, Canada", 
      joinDate: "2024-03-10",
      phase: "Luteal",
      cycleDay: 21,
      bio: "Crystal healer and indigenous wisdom keeper. Bridging ancient ways with modern healing 💎",
      interests: ["Crystal Healing", "Indigenous Wisdom", "Energy Work"],
      currentGuidance: {
        tea: "Chamomile & Lavender",
        crystal: "Amethyst", 
        tarot: "The High Priestess"
      },
      isOnline: false,
      mutualConnections: 7
    },
    {
      id: "4",
      username: "sacred_waters",
      displayName: "Asha",
      avatar: "https://images.unsplash.com/photo-1588527962980-72746d95973e?w=150&h=150&fit=crop&crop=face",
      location: "Miami, FL",
      joinDate: "2024-04-22",
      phase: "Follicular",
      cycleDay: 8,
      bio: "Ayurvedic practitioner and sacred water ceremony facilitator. Healing through ancient wisdom 🌊",
      interests: ["Ayurveda", "Water Ceremonies", "Herbal Medicine"],
      currentGuidance: {
        tea: "Nettle & Green Tea",
        crystal: "Green Aventurine",
        tarot: "The Fool"
      },
      isOnline: true,
      mutualConnections: 12
    },
    {
      id: "5",
      username: "divine_frequency",
      displayName: "Zara",
      avatar: "https://images.unsplash.com/photo-1634052117820-f031394e823d?w=150&h=150&fit=crop&crop=face",
      location: "London, UK",
      joinDate: "2024-05-18",
      phase: "Perimenopause",
      cycleDay: null,
      bio: "Sound healer and frequency medicine practitioner. Transforming lives through sacred sound 🎵",
      interests: ["Sound Healing", "Frequency Medicine", "Meditation"],
      currentGuidance: {
        tea: "Sage & Red Clover",
        crystal: "Clear Quartz",
        tarot: "The Hermit"
      },
      isOnline: false,
      mutualConnections: 5
    },
    {
      id: "6",
      username: "wise_woman_elder",
      displayName: "Grandmother Rose",
      avatar: "https://images.unsplash.com/photo-1594736797933-d0c6ba2fb4f9?w=150&h=150&fit=crop&crop=face",
      location: "Santa Fe, NM",
      joinDate: "2024-01-15",
      phase: "Post-Menopause",
      cycleDay: null,
      bio: "Elder wisdom keeper and plant medicine grandmother. Sharing 40+ years of healing wisdom 🌿",
      interests: ["Elder Wisdom", "Plant Medicine", "Ceremony"],
      currentGuidance: {
        tea: "Ginkgo & Gotu Kola",
        crystal: "Amethyst",
        tarot: "The World"
      },
      isOnline: true,
      mutualConnections: 23
    }
  ];

  const getPhaseColor = (phase) => {
    switch (phase) {
      case 'Menstrual': return 'from-red-500 to-rose-600';
      case 'Follicular': return 'from-green-500 to-emerald-600';
      case 'Ovulatory': return 'from-gold-500 to-amber-600';
      case 'Luteal': return 'from-purple-500 to-violet-600';
      case 'Perimenopause': return 'from-orange-500 to-amber-600';
      case 'Post-Menopause': return 'from-indigo-500 to-purple-600';
      default: return 'from-gray-500 to-slate-600';
    }
  };

  const handleAddToCommunity = (memberId) => {
    setConnectionRequests(prev => ({
      ...prev,
      [memberId]: 'pending'
    }));
    
    // Simulate request processing
    setTimeout(() => {
      setConnectionRequests(prev => ({
        ...prev,
        [memberId]: 'accepted'
      }));
      setConnections(prev => ({
        ...prev,
        [memberId]: true
      }));
    }, 2000);
  };

  const getCommunityStatus = (memberId) => {
    if (connections[memberId]) return 'connected';
    if (connectionRequests[memberId] === 'pending') return 'pending';
    if (connectionRequests[memberId] === 'accepted') return 'accepted';
    return 'none';
  };

  const CommunityButton = ({ member }) => {
    const status = getCommunityStatus(member.id);
    
    switch (status) {
      case 'connected':
        return (
          <Button size="sm" className="bg-green-500 hover:bg-green-600 text-white">
            <MessageCircle className="h-4 w-4 mr-2" />
            In My Community
          </Button>
        );
      case 'pending':
        return (
          <Button size="sm" disabled className="bg-gray-400 text-white">
            <div className="animate-spin h-4 w-4 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
            Adding to Community...
          </Button>
        );
      case 'accepted':
        return (
          <Button size="sm" className="bg-purple-500 hover:bg-purple-600 text-white animate-pulse">
            <Heart className="h-4 w-4 mr-2" />
            Welcome to Community!
          </Button>
        );
      default:
        return (
          <Button 
            onClick={() => handleAddToCommunity(member.id)}
            size="sm" 
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Add to My Community
          </Button>
        );
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className={`text-4xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
          Sacred Community Members
        </h2>
        <p className={`text-lg max-w-3xl mx-auto ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
          Connect with sisters on their feminine journey. Each member shares their current phase and sacred guidance.
        </p>
        <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
          {communityMembers.length} Active Sisters
        </Badge>
      </div>

      {/* Members Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {communityMembers.map((member) => (
          <Card key={member.id} className={`${theme === 'light' 
            ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
          } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
            
            {/* Online Status */}
            {member.isOnline && (
              <div className="absolute top-4 right-4 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
            )}

            <CardHeader className="text-center pb-3">
              <div className="relative mx-auto mb-4">
                <img 
                  src={member.avatar} 
                  alt={member.displayName}
                  className="w-20 h-20 rounded-full border-3 border-gold-400 shadow-lg mx-auto"
                />
                {member.isFounder && (
                  <div className="absolute -top-2 -right-2 bg-gradient-to-r from-gold-500 to-amber-500 rounded-full p-1">
                    <Crown className="h-4 w-4 text-white" />
                  </div>
                )}
              </div>
              
              <CardTitle className={`text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                {member.displayName}
                {member.isFounder && (
                  <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white text-xs ml-2">
                    Founder
                  </Badge>
                )}
              </CardTitle>
              
              <p className="text-sm text-gray-500">@{member.username}</p>
              
              {member.phase && (
                <Badge className={`bg-gradient-to-r ${getPhaseColor(member.phase)} text-white mt-2`}>
                  {member.cycleDay ? `Day ${member.cycleDay} - ` : ''}{member.phase}
                </Badge>
              )}
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Bio */}
              <p className={`text-sm text-center ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                {member.bio}
              </p>

              {/* Location & Stats */}
              <div className="flex items-center justify-between text-xs text-gray-500">
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {member.location}
                </div>
                <div className="flex items-center gap-1">
                  <Users className="h-3 w-3" />
                  {member.mutualConnections} mutual
                </div>
              </div>

              {/* Current Guidance Preview */}
              <div className="space-y-2">
                <h6 className={`text-xs font-semibold ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                  Today's Sacred Guidance:
                </h6>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div className="text-center">
                    <Coffee className="h-3 w-3 text-amber-600 mx-auto mb-1" />
                    <p className="text-gray-600 truncate">{member.currentGuidance.tea}</p>
                  </div>
                  <div className="text-center">
                    <Gem className="h-3 w-3 text-purple-600 mx-auto mb-1" />
                    <p className="text-gray-600 truncate">{member.currentGuidance.crystal}</p>
                  </div>
                  <div className="text-center">
                    <Star className="h-3 w-3 text-gold-600 mx-auto mb-1" />
                    <p className="text-gray-600 truncate">{member.currentGuidance.tarot}</p>
                  </div>
                </div>
              </div>

              {/* Interests */}
              <div className="flex flex-wrap gap-1">
                {member.interests.slice(0, 3).map((interest, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {interest}
                  </Badge>
                ))}
              </div>

              {/* Community Button */}
              <div className="pt-2">
                <CommunityButton member={member} />
              </div>

              {/* Join Date */}
              <div className="flex items-center justify-center gap-1 text-xs text-gray-400">
                <Calendar className="h-3 w-3" />
                Joined {new Date(member.joinDate).toLocaleDateString('en-US', { 
                  month: 'short', 
                  year: 'numeric' 
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Connection Stats */}
      <Card className={`${theme === 'light' 
        ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200' 
        : 'bg-gradient-to-r from-purple-800/60 to-pink-800/60 border-gold-300/20'
      } shadow-lg`}>
        <CardContent className="p-6 text-center">
          <h3 className={`text-xl font-bold mb-4 ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
            Your Sacred Community
          </h3>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <div className="text-2xl font-bold text-purple-600">
                {Object.values(connections).filter(Boolean).length}
              </div>
              <p className="text-sm text-gray-600">In My Community</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-pink-600">
                {Object.values(connectionRequests).filter(status => status === 'pending').length}
              </div>
              <p className="text-sm text-gray-600">Pending Invites</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-gold-600">
                {communityMembers.filter(m => m.isOnline).length}
              </div>
              <p className="text-sm text-gray-600">Online Now</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CommunityMembers;