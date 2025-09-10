import React, { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Search, X, Smile, Heart, Sparkles, Flame } from 'lucide-react';

const GifPicker = ({ onGifSelect, onClose, theme = 'light' }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [gifs, setGifs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('trending');

  // Popular categories for divine feminine content
  const categories = [
    { id: 'trending', name: 'Trending', icon: <Sparkles className="h-4 w-4" />, search: 'trending' },
    { id: 'love', name: 'Love', icon: <Heart className="h-4 w-4" />, search: 'love heart divine' },
    { id: 'goddess', name: 'Goddess', icon: <Sparkles className="h-4 w-4" />, search: 'goddess queen divine feminine' },
    { id: 'moon', name: 'Moon', icon: <Smile className="h-4 w-4" />, search: 'moon phases lunar' },
    { id: 'crystals', name: 'Crystals', icon: <Sparkles className="h-4 w-4" />, search: 'crystals gems sparkle' },
    { id: 'fire', name: 'Fire', icon: <Flame className="h-4 w-4" />, search: 'fire flame energy' },
    { id: 'celebration', name: 'Celebrate', icon: <Sparkles className="h-4 w-4" />, search: 'celebration party joy' },
    { id: 'healing', name: 'Healing', icon: <Heart className="h-4 w-4" />, search: 'healing peace zen meditation' }
  ];

  // Mock GIF data since we don't have Giphy API key
  const mockGifs = {
    trending: [
      { id: '1', url: 'https://media1.giphy.com/media/3o6Zt6KHxJTbXCnSvu/giphy.gif', title: 'Sparkles' },
      { id: '2', url: 'https://media2.giphy.com/media/xT5LMHxhOfscxPVT8O/giphy.gif', title: 'Heart' },
      { id: '3', url: 'https://media3.giphy.com/media/l1J9wXoC8W8TXvJpS/giphy.gif', title: 'Moon' },
      { id: '4', url: 'https://media4.giphy.com/media/26tknCqiJrBQG6bxC/giphy.gif', title: 'Stars' },
      { id: '5', url: 'https://media0.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif', title: 'Flower' },
      { id: '6', url: 'https://media1.giphy.com/media/l2YWykMPsB5hNa2bK/giphy.gif', title: 'Crystal' }
    ],
    love: [
      { id: '7', url: 'https://media2.giphy.com/media/xT5LMHxhOfscxPVT8O/giphy.gif', title: 'Heart Sparkle' },
      { id: '8', url: 'https://media3.giphy.com/media/26tknCqiJrBQG6bxC/giphy.gif', title: 'Flying Hearts' },
      { id: '9', url: 'https://media4.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif', title: 'Love Energy' },
      { id: '10', url: 'https://media0.giphy.com/media/l1J9wXoC8W8TXvJpS/giphy.gif', title: 'Heart Moon' }
    ],
    goddess: [
      { id: '11', url: 'https://media1.giphy.com/media/3o6Zt6KHxJTbXCnSvu/giphy.gif', title: 'Divine Sparkles' },
      { id: '12', url: 'https://media2.giphy.com/media/l2YWykMPsB5hNa2bK/giphy.gif', title: 'Crown Energy' },
      { id: '13', url: 'https://media3.giphy.com/media/26tknCqiJrBQG6bxC/giphy.gif', title: 'Golden Light' },
      { id: '14', url: 'https://media0.giphy.com/media/3oEjI6SIIHBdRxXI40/giphy.gif', title: 'Divine Feminine' }
    ]
  };

  useEffect(() => {
    loadGifs(selectedCategory);
  }, [selectedCategory]);

  const loadGifs = async (category) => {
    setLoading(true);
    
    // Simulate API delay
    setTimeout(() => {
      const categoryGifs = mockGifs[category] || mockGifs.trending;
      setGifs(categoryGifs);
      setLoading(false);
    }, 500);
  };

  const searchGifs = async () => {
    if (!searchTerm.trim()) return;
    
    setLoading(true);
    
    // Simulate search
    setTimeout(() => {
      // Filter existing gifs based on search term
      const filteredGifs = Object.values(mockGifs).flat().filter(gif => 
        gif.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setGifs(filteredGifs.length > 0 ? filteredGifs : mockGifs.trending);
      setLoading(false);
    }, 500);
  };

  const handleGifClick = (gif) => {
    onGifSelect(gif);
    onClose();
  };

  return (
    <Card className={`${theme === 'light' 
      ? 'bg-white border-amber-200 shadow-2xl' 
      : 'bg-gradient-to-br from-purple-800/90 to-pink-800/90 text-white border-gold-300/30'
    } w-full max-w-2xl mx-auto relative overflow-hidden`}>
      
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <Smile className={`h-5 w-5 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
          <h3 className={`font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
            Choose a GIF
          </h3>
        </div>
        <Button 
          onClick={onClose}
          variant="ghost" 
          size="sm"
          className={theme === 'light' 
            ? 'text-gray-500 hover:bg-gray-100' 
            : 'text-pink-300 hover:bg-pink-500/20'
          }
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      <CardContent className="p-4 space-y-4">
        {/* Search */}
        <div className="flex gap-2">
          <Input
            placeholder="Search for divine GIFs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && searchGifs()}
            className={`flex-1 ${theme === 'light' 
              ? 'border-amber-200 focus:border-amber-400' 
              : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
            }`}
          />
          <Button 
            onClick={searchGifs}
            className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              variant={selectedCategory === category.id ? "default" : "ghost"}
              size="sm"
              className={`flex items-center gap-1 ${
                selectedCategory === category.id 
                  ? "bg-gradient-to-r from-gold-500 to-amber-500 text-white" 
                  : theme === 'light' 
                    ? 'text-amber-600 hover:bg-amber-50' 
                    : 'text-gold-300 hover:bg-gold-500/20'
              }`}
            >
              {category.icon}
              {category.name}
            </Button>
          ))}
        </div>

        {/* GIF Grid */}
        <div className="max-h-96 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gold-500"></div>
              <span className={`ml-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                Loading divine GIFs...
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {gifs.map((gif) => (
                <div
                  key={gif.id}
                  onClick={() => handleGifClick(gif)}
                  className="relative group cursor-pointer rounded-lg overflow-hidden aspect-square hover:scale-105 transition-all duration-200 bg-gradient-to-br from-amber-100 to-gold-100"
                >
                  {/* Placeholder image */}
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-200 to-pink-200">
                    <div className="text-center">
                      <Sparkles className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                      <p className="text-xs text-purple-700 font-medium">{gif.title}</p>
                    </div>
                  </div>
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                    <div className="bg-white/90 rounded-full p-2">
                      <Heart className="h-4 w-4 text-purple-600" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Note */}
        <div className="text-center">
          <p className={`text-xs ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
            ✨ Express your divine energy with sacred GIFs ✨
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default GifPicker;