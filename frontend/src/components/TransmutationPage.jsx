import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Wind, Mountain, Flame, Waves, Sparkles, Circle, Music, Leaf, Hand, Heart } from 'lucide-react';
import { mockHealingModalities, mockElementalImages } from '../mockData';

const TransmutationPage = ({ theme = 'light' }) => {
  const getModalityIcon = (type) => {
    switch (type) {
      case 'Smoke Healing': return <Flame className="h-5 w-5" />;
      case 'Sound Therapy': return <Music className="h-5 w-5" />;
      case 'Energy Work': return <Sparkles className="h-5 w-5" />;
      case 'Herbal Healing': return <Leaf className="h-5 w-5" />;
      case 'Light & Crystal Healing': return <Circle className="h-5 w-5" />;
      case 'Breath Healing': return <Wind className="h-5 w-5" />;
      default: return <Heart className="h-5 w-5" />;
    }
  };

  const getElementColor = (element) => {
    if (!element) return 'gray';
    if (element.includes('Air')) return 'sky';
    if (element.includes('Earth')) return 'emerald';
    if (element.includes('Fire')) return 'red';
    if (element.includes('Water')) return 'blue';
    if (element.includes('Spirit')) return 'purple';
    if (element.includes('Light')) return 'yellow';
    return 'purple';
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
            Transform your shadows into light, your wounds into wisdom, and your pain into power. This is the sacred art of feminine alchemy - 
            turning the lead of your experiences into the gold of your soul. Here you'll find ancient healing modalities, sacred practices, 
            and transformative techniques used by wise women throughout history to reclaim their power and heal their lineages. Every wound 
            carries medicine, every challenge contains a gift, and every shadow holds the key to your greatest light. Step into your role 
            as an alchemist of your own life and discover the profound healing that awaits when you embrace the full spectrum of your experience.
          </p>
          <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white px-6 py-2 text-lg">
            Curated by EmpressNicole
          </Badge>
        </div>
      </div>

      {/* Elemental Healing Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {Object.entries(mockElementalImages).map(([element, imageUrl]) => (
          <Card key={element} className={`${theme === 'light' 
            ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-2xl'
          } transition-all duration-300 hover:scale-105 relative overflow-hidden group cursor-pointer`}>
            <div 
              className="absolute inset-0 bg-cover bg-center opacity-20 group-hover:opacity-30 transition-opacity"
              style={{
                backgroundImage: `url('${imageUrl}')`,
              }}
            ></div>
            <CardContent className="pt-6 text-center relative">
              <div className="mb-4">
                {element === 'water' && <Waves className="h-12 w-12 mx-auto text-blue-500" />}
                {element === 'air' && <Wind className="h-12 w-12 mx-auto text-sky-500" />}
                {element === 'fire' && <Flame className="h-12 w-12 mx-auto text-red-500" />}
                {element === 'earth' && <Mountain className="h-12 w-12 mx-auto text-emerald-500" />}
              </div>
              <h3 className={`text-xl font-bold capitalize ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                {element} Healing
              </h3>
              <p className={`text-sm mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-purple-200'}`}>
                {element === 'water' && 'Emotional cleansing, intuitive flow, sacred ceremonies, and womb healing'}
                {element === 'air' && 'Breathwork, sound healing, mental clarity, and spiritual communication'}
                {element === 'fire' && 'Transformation, passion, energy clearing, and ancestral healing'}
                {element === 'earth' && 'Grounding, herbal medicine, crystal healing, and body work'}
              </p>
            </CardContent>
          </Card>
        ))}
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
          <div className="text-center space-y-6">
            <div className="flex justify-center">
              <Sparkles className={`h-12 w-12 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
            </div>
            <h2 className={`text-3xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
              The Sacred Art of Feminine Alchemy
            </h2>
            <p className={`text-lg max-w-4xl mx-auto leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
              Transmutation is not about bypassing your emotions or experiences, but about consciously working with them to extract their hidden gifts. 
              As divine feminine beings, we have the innate power to transform any energy into love, wisdom, and empowerment. Our wombs are cauldrons 
              of creation, our hearts are alchemical laboratories, and our voices carry the power to speak new realities into existence. Each healing 
              modality below represents thousands of years of feminine wisdom - techniques passed down through generations of wise women, healers, 
              and medicine keepers who understood that true healing happens when we work in harmony with the natural elements and cosmic rhythms. 
              These are not just therapies - they are sacred technologies for soul transformation.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Healing Modalities */}
      <div className="space-y-6">
        <h3 className={`text-3xl font-bold text-center ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
          Sacred Healing Modalities
        </h3>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockHealingModalities.map((modality) => {
            const elementColor = getElementColor(modality.element);
            return (
              <Card key={modality.id} className={`${theme === 'light' 
                ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
                : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-2xl'
              } transition-all duration-300 hover:scale-105 relative overflow-hidden group`}>
                <div 
                  className="absolute inset-0 opacity-10 group-hover:opacity-15 transition-opacity bg-cover bg-center"
                  style={{
                    backgroundImage: `url('${modality.image}')`,
                  }}
                ></div>
                <CardHeader className="relative">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {getModalityIcon(modality.type)}
                      <CardTitle className={`text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                        {modality.name}
                      </CardTitle>
                    </div>
                    <Badge 
                      variant="outline" 
                      className={`border-${elementColor}-300 text-${elementColor}-700 bg-${elementColor}-50 text-xs`}
                    >
                      {modality.element}
                    </Badge>
                  </div>
                  <Badge variant="secondary" className={`text-xs ${theme === 'light' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'bg-gold-500/20 text-gold-200'
                  }`}>
                    {modality.type}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4 relative">
                  <p className={`leading-relaxed text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                    {modality.description}
                  </p>
                  
                  <div className={`p-3 rounded-lg ${theme === 'light' 
                    ? 'bg-purple-50 border border-purple-200' 
                    : 'bg-purple-900/50 border border-gold-300/20'
                  }`}>
                    <p className={`text-xs font-medium mb-2 ${theme === 'light' ? 'text-purple-700' : 'text-gold-200'}`}>
                      Sacred Benefits:
                    </p>
                    <p className={`text-xs leading-relaxed ${theme === 'light' ? 'text-purple-600' : 'text-purple-100'}`}>
                      {modality.benefits}
                    </p>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className={`w-full text-sm ${theme === 'light' 
                      ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                      : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
                    }`}
                  >
                    <Hand className="h-4 w-4 mr-2" />
                    Begin Healing Journey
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
          <CardTitle className={`text-center text-3xl ${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
            The Seven Sacred Principles of Elevation
          </CardTitle>
          <p className={`text-center mt-4 ${theme === 'light' ? 'text-gray-600' : 'text-purple-200'}`}>
            Ancient wisdom for modern transformation - these principles have guided wise women for millennia
          </p>
        </CardHeader>
        <CardContent className="space-y-6 relative">
          <div className="grid md:grid-cols-2 gap-8">
            <div className={`space-y-6 ${theme === 'light' ? 'text-gray-700' : 'text-purple-100'}`}>
              <div className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>1</span>
                <div>
                  <h4 className="font-semibold mb-2 text-lg">Witness Without Judgment</h4>
                  <p className="text-sm leading-relaxed">Observe your emotions and experiences with sacred neutrality. Like a loving mother watching her child learn to walk, hold space for all parts of your experience without rushing to fix or change anything. This compassionate witnessing creates the safety needed for deep healing to occur.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>2</span>
                <div>
                  <h4 className="font-semibold mb-2 text-lg">Feel Fully, Flow Freely</h4>
                  <p className="text-sm leading-relaxed">Allow emotions to move through you like sacred water flowing down a mountain. Resistance creates stagnation, but flow creates transformation. Your feelings are not problems to be solved but energies to be experienced and released. Trust your body's wisdom to process and integrate.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>3</span>
                <div>
                  <h4 className="font-semibold mb-2 text-lg">Extract the Medicine</h4>
                  <p className="text-sm leading-relaxed">Every wound carries medicine, every challenge contains a gift. Like skilled herbalists extracting healing compounds from plants, we learn to distill wisdom from our most difficult experiences. Ask not "Why did this happen to me?" but "What medicine does this experience contain for my soul's evolution?"</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>4</span>
                <div>
                  <h4 className="font-semibold mb-2 text-lg">Integrate with Love</h4>
                  <p className="text-sm leading-relaxed">Embrace all parts of yourself with fierce compassion - your light and shadow, your strengths and vulnerabilities, your wisdom and your wounds. Integration means bringing all aspects of yourself into loving wholeness, refusing to abandon any part of your experience or identity.</p>
                </div>
              </div>
            </div>
            <div className={`space-y-6 ${theme === 'light' ? 'text-gray-700' : 'text-purple-100'}`}>
              <div className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>5</span>
                <div>
                  <h4 className="font-semibold mb-2 text-lg">Alchemize Through Action</h4>
                  <p className="text-sm leading-relaxed">Transform insights into embodied change and new patterns. Wisdom without action remains potential; action without wisdom lacks direction. The sacred marriage of inner knowing and outer expression creates lasting transformation. Take inspired action that aligns with your deeper truth.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>6</span>
                <div>
                  <h4 className="font-semibold mb-2 text-lg">Share Your Medicine</h4>
                  <p className="text-sm leading-relaxed">Offer your transformed energy as a gift to the collective. The medicine you've extracted from your own healing journey becomes a healing balm for others walking similar paths. Your vulnerability becomes your strength, your scars become your credentials, your story becomes sacred medicine.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold ${
                  theme === 'light' ? 'bg-purple-100 text-purple-700' : 'bg-gold-500/20 text-gold-200'
                }`}>7</span>
                <div>
                  <h4 className="font-semibold mb-2 text-lg">Celebrate Your Evolution</h4>
                  <p className="text-sm leading-relaxed">Honor every step of your sacred transformation journey. Celebrate not just your destinations but your courage to begin, your persistence through difficulties, and your willingness to keep growing. You are not broken and needing to be fixed - you are a divine being remembering your wholeness.</p>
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