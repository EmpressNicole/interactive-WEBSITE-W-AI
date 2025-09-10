import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Wind, Mountain, Flame, Waves, Sparkles, ArrowRight, Users, MessageCircle, Plus } from 'lucide-react';
import { mockElementalImages } from '../mockData';

const ElementalHealingForums = ({ theme = 'light', selectedElement, onBackToElements }) => {
  const [activeDiscussion, setActiveDiscussion] = useState(null);

  const elementData = {
    water: {
      name: "Water Healing Forum",
      icon: Waves,
      color: "blue",
      description: "Sacred water ceremonies, emotional cleansing, womb healing, moon water creation, and intuitive flow practices",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5",
      topics: [
        { id: 1, title: "Moon Water Creation - Full Moon Charging Rituals", replies: 45, author: "water_priestess", lastActivity: "2 hours ago" },
        { id: 2, title: "Yoni Steaming with Sacred Herbs", replies: 78, author: "sacred_waters", lastActivity: "4 hours ago" },
        { id: 3, title: "Emotional Release Through Water Ceremony", replies: 23, author: "flow_goddess", lastActivity: "1 day ago" },
        { id: 4, title: "Sacred Bath Rituals for Each Menstrual Phase", replies: 56, author: "moon_baths", lastActivity: "2 days ago" },
        { id: 5, title: "Womb Healing with Rose and Calendula", replies: 34, author: "herbal_womb", lastActivity: "3 days ago" }
      ]
    },
    air: {
      name: "Air Healing Forum", 
      icon: Wind,
      color: "sky",
      description: "Breathwork, sound healing, vocal toning, mental clarity practices, and spiritual communication",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      topics: [
        { id: 1, title: "Breathwork for Trauma Release - Somatic Techniques", replies: 67, author: "breath_keeper", lastActivity: "1 hour ago" },
        { id: 2, title: "Sound Bath Healing - Crystal Bowl Frequencies", replies: 89, author: "sound_priestess", lastActivity: "3 hours ago" },
        { id: 3, title: "Vocal Toning for Chakra Activation", replies: 45, author: "voice_medicine", lastActivity: "6 hours ago" },
        { id: 4, title: "Pranayama for Menstrual Cycle Support", replies: 38, author: "breathing_goddess", lastActivity: "1 day ago" },
        { id: 5, title: "Singing Your Soul Back Home - Voice as Medicine", replies: 52, author: "song_weaver", lastActivity: "2 days ago" }
      ]
    },
    fire: {
      name: "Fire Healing Forum",
      icon: Flame, 
      color: "red",
      description: "Energy clearing, passion reclamation, anger alchemy, sacred rage work, and transformational practices",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b",
      topics: [
        { id: 1, title: "Sacred Rage - Transforming Anger into Power", replies: 95, author: "fire_keeper", lastActivity: "30 minutes ago" },
        { id: 2, title: "Kundalini Rising - Working with Sexual Energy", replies: 123, author: "sacred_fire", lastActivity: "2 hours ago" },
        { id: 3, title: "Candle Magic for Manifestation", replies: 67, author: "flame_weaver", lastActivity: "5 hours ago" },
        { id: 4, title: "Burning Ceremony - Releasing What No Longer Serves", replies: 78, author: "fire_medicine", lastActivity: "8 hours ago" },
        { id: 5, title: "Dragon Energy - Claiming Your Fierce Feminine", replies: 56, author: "dragon_priestess", lastActivity: "1 day ago" }
      ]
    },
    earth: {
      name: "Earth Healing Forum",
      icon: Mountain,
      color: "emerald", 
      description: "Herbal medicine, crystal healing, body work, grounding practices, and connection to Gaia's wisdom",
      image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      topics: [
        { id: 1, title: "Herbal Allies for Each Menstrual Phase", replies: 134, author: "plant_medicine", lastActivity: "1 hour ago" },
        { id: 2, title: "Crystal Healing for Reproductive Health", replies: 89, author: "crystal_womb", lastActivity: "3 hours ago" },
        { id: 3, title: "Forest Bathing for Nervous System Healing", replies: 45, author: "earth_keeper", lastActivity: "6 hours ago" },
        { id: 4, title: "Sacred Clay and Mud Healing Rituals", replies: 67, author: "mud_medicine", lastActivity: "12 hours ago" },
        { id: 5, title: "Grounding Practices for Highly Sensitive Women", replies: 78, author: "grounded_goddess", lastActivity: "1 day ago" }
      ]
    },
    spirit: {
      name: "Spirit Healing Forum",
      icon: Sparkles,
      color: "purple",
      description: "Ancestral healing, past life work, spirit communication, psychic development, and soul retrieval",
      image: "https://images.unsplash.com/photo-1588527962980-72746d95973e",
      topics: [
        { id: 1, title: "Ancestral Healing - Breaking Generational Patterns", replies: 156, author: "ancestor_keeper", lastActivity: "45 minutes ago" },
        { id: 2, title: "Psychic Development for Menstruating Women", replies: 98, author: "psychic_priestess", lastActivity: "2 hours ago" },
        { id: 3, title: "Soul Retrieval and Inner Child Work", replies: 73, author: "soul_keeper", lastActivity: "4 hours ago" },
        { id: 4, title: "Working with Spirit Guides and Teachers", replies: 87, author: "spirit_walker", lastActivity: "8 hours ago" },
        { id: 5, title: "Past Life Healing and Karmic Release", replies: 56, author: "karma_healer", lastActivity: "1 day ago" }
      ]
    }
  };

  const currentElement = elementData[selectedElement];
  const IconComponent = currentElement.icon;

  return (
    <div className="space-y-8">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button 
          onClick={onBackToElements}
          variant="outline"
          className={theme === 'light' 
            ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
            : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
          }
        >
          ← Back to Elements
        </Button>
        <Badge variant="outline" className={`border-${currentElement.color}-300 text-${currentElement.color}-700`}>
          {currentElement.name}
        </Badge>
      </div>

      {/* Element Forum Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${currentElement.image}')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-16 px-8">
          <div className="flex justify-center mb-4">
            <IconComponent className={`h-16 w-16 text-white drop-shadow-lg`} />
          </div>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            {currentElement.name}
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            {currentElement.description}
          </p>
          <Button className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white text-lg px-8 py-3">
            <Plus className="h-5 w-5 mr-2" />
            Start New Discussion
          </Button>
        </div>
      </div>

      {/* Forum Stats */}
      <div className="grid md:grid-cols-4 gap-6">
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gray-200 shadow-lg' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        }`}>
          <CardContent className="pt-6 text-center">
            <div className={`text-2xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
              {currentElement.topics.length * 23}
            </div>
            <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-purple-200'}`}>
              Active Topics
            </p>
          </CardContent>
        </Card>
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gray-200 shadow-lg' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        }`}>
          <CardContent className="pt-6 text-center">
            <div className={`text-2xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
              847
            </div>
            <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-purple-200'}`}>
              Sacred Sisters
            </p>
          </CardContent>
        </Card>
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gray-200 shadow-lg' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        }`}>
          <CardContent className="pt-6 text-center">
            <div className={`text-2xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
              2.1k
            </div>
            <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-purple-200'}`}>
              Posts This Week
            </p>
          </CardContent>
        </Card>
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gray-200 shadow-lg' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        }`}>
          <CardContent className="pt-6 text-center">
            <div className={`text-2xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
              156
            </div>
            <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-purple-200'}`}>
              Online Now
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Forum Topics */}
      <div className="space-y-4">
        <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
          Active Discussions
        </h3>
        
        {currentElement.topics.map((topic) => (
          <Card key={topic.id} className={`${theme === 'light' 
            ? 'bg-white border-gray-200 shadow-lg hover:shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-2xl'
          } transition-all duration-300 hover:scale-[1.02] cursor-pointer relative overflow-hidden`}>
            <div 
              className="absolute inset-0 opacity-3 bg-cover bg-center"
              style={{
                backgroundImage: `url('${currentElement.image}')`,
              }}
            ></div>
            <CardContent className="p-6 relative">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className={`text-xl font-semibold mb-2 ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                    {topic.title}
                  </h4>
                  <div className="flex items-center gap-4 text-sm">
                    <span className={theme === 'light' ? 'text-gray-600' : 'text-pink-200'}>
                      by <strong>{topic.author}</strong>
                    </span>
                    <span className={`flex items-center gap-1 ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
                      <MessageCircle className="h-4 w-4" />
                      {topic.replies} replies
                    </span>
                    <span className={theme === 'light' ? 'text-gray-500' : 'text-pink-300'}>
                      {topic.lastActivity}
                    </span>
                  </div>
                </div>
                <IconComponent className={`h-6 w-6 text-${currentElement.color}-500`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

const ElementalHealing = ({ theme = 'light' }) => {
  const [selectedElement, setSelectedElement] = useState(null);

  const elements = [
    {
      key: 'water',
      name: 'Water Healing',
      icon: Waves,
      color: 'blue',
      description: 'Sacred water ceremonies, emotional cleansing, womb healing, moon water creation, and intuitive flow practices that connect you to the feminine mysteries of the water element.',
      image: mockElementalImages.water,
      memberCount: '847'
    },
    {
      key: 'air', 
      name: 'Air Healing',
      icon: Wind,
      color: 'sky',
      description: 'Breathwork, sound healing, vocal toning, mental clarity practices, and spiritual communication techniques that harness the power of the air element for transformation.',
      image: mockElementalImages.air,
      memberCount: '623'
    },
    {
      key: 'fire',
      name: 'Fire Healing', 
      icon: Flame,
      color: 'red',
      description: 'Energy clearing, passion reclamation, anger alchemy, sacred rage work, and transformational practices that work with the fierce feminine fire within.',
      image: mockElementalImages.fire,
      memberCount: '756'
    },
    {
      key: 'earth',
      name: 'Earth Healing',
      icon: Mountain,
      color: 'emerald', 
      description: 'Herbal medicine, crystal healing, body work, grounding practices, and deep connection to Gaia\'s wisdom for healing and nourishment of the feminine form.',
      image: mockElementalImages.earth,
      memberCount: '934'
    },
    {
      key: 'spirit',
      name: 'Spirit Healing',
      icon: Sparkles,
      color: 'purple',
      description: 'Ancestral healing, past life work, spirit communication, psychic development, soul retrieval, and working with the unseen realms for deep feminine healing.',
      image: "https://images.unsplash.com/photo-1588527962980-72746d95973e",
      memberCount: '1.2k'
    }
  ];

  if (selectedElement) {
    return (
      <ElementalHealingForums 
        theme={theme}
        selectedElement={selectedElement}
        onBackToElements={() => setSelectedElement(null)}
      />
    );
  }

  return (
    <div className="space-y-8">
      {/* Elemental Healing Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1706714134209-bb8e32070586')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <h1 className="text-6xl font-bold text-white drop-shadow-lg">
            Elemental Healing Communities
          </h1>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            Connect with sisters who share your passion for specific healing modalities. Each element offers unique 
            medicine and wisdom. Choose your elemental healing community and dive deep into practices that resonate 
            with your soul. Whether you're drawn to the flowing wisdom of water, the transformative power of fire, 
            the grounding medicine of earth, the expansive breath of air, or the mystical realm of spirit - 
            your healing tribe awaits.
          </p>
        </div>
      </div>

      {/* Elemental Healing Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {elements.map((element) => {
          const IconComponent = element.icon;
          return (
            <Card key={element.key} 
              onClick={() => setSelectedElement(element.key)}
              className={`${theme === 'light' 
                ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
                : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-2xl'
              } transition-all duration-300 hover:scale-105 relative overflow-hidden group cursor-pointer`}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center opacity-15 group-hover:opacity-25 transition-opacity"
                style={{
                  backgroundImage: `url('${element.image}')`,
                }}
              ></div>
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-4">
                  <IconComponent className={`h-12 w-12 text-${element.color}-500`} />
                  <Badge variant="outline" className={`border-${element.color}-300 text-${element.color}-700`}>
                    {element.memberCount} members
                  </Badge>
                </div>
                <CardTitle className={`text-2xl ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  {element.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 relative">
                <p className={`leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                  {element.description}
                </p>
                
                <Button 
                  variant="outline" 
                  className={`w-full ${theme === 'light' 
                    ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                    : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
                  } group-hover:bg-gradient-to-r group-hover:from-gold-500 group-hover:to-amber-500 group-hover:text-white group-hover:border-transparent`}
                >
                  Enter {element.name} Forum
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Elemental Wisdom Teaching */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-amber-200 shadow-xl' 
        : 'bg-gradient-to-br from-amber-800/80 to-gold-800/80 text-white border-gold-300/30'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1651507225850-4721bd4b537e')`,
          }}
        ></div>
        <CardContent className="pt-8 pb-8 relative">
          <div className="text-center space-y-6">
            <h2 className={`text-3xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
              Elemental Healing Wisdom
            </h2>
            <p className={`text-lg max-w-4xl mx-auto leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-amber-100'}`}>
              Ancient wisdom keepers understood that all healing happens through relationship with the elements. 
              Your body is made of earth (bones, flesh), water (blood, tears), fire (passion, life force), 
              air (breath, thoughts), and spirit (soul essence). When these elements are in harmony within you, 
              you experience wholeness. When they are out of balance, dis-ease manifests. Each elemental healing 
              community offers specific practices, wisdom, and support for working with these fundamental forces 
              of nature to restore balance, vitality, and spiritual connection.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ElementalHealing;