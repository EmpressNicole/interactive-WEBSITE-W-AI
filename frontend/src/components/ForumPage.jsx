import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { MessageCircle, Users, Pin, Search, Plus, Flame, Heart, Crown } from 'lucide-react';
import { mockForumTopics } from '../mockData';

const ForumPage = ({ theme = 'light' }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { name: 'All', icon: Users, color: 'amber' },
    { name: 'Menstrual Health', icon: Heart, color: 'pink' },
    { name: 'Crystal Healing', icon: Crown, color: 'purple' },
    { name: 'Sacred Sexuality', icon: Flame, color: 'red' },
    { name: 'Moon Cycles', icon: MessageCircle, color: 'indigo' },
    { name: 'Spirituality', icon: Crown, color: 'gold' }
  ];

  const filteredTopics = mockForumTopics.filter(topic => 
    (selectedCategory === 'All' || topic.category === selectedCategory) &&
    (topic.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
     topic.author.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-8">
      {/* Forum Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1636986905406-758b0e280f49')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-16 px-8">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Sacred Sisters Forum
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Connect, share wisdom, and support each other on our divine feminine journey. 
            This is our sacred space for authentic conversations.
          </p>
          <Button className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white text-lg px-8 py-3">
            <Plus className="h-5 w-5 mr-2" />
            Start New Topic
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Categories Sidebar */}
        <div className="lg:col-span-1">
          <Card className={`${theme === 'light' 
            ? 'bg-white border-amber-200 shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
          } relative overflow-hidden sticky top-24`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1679395283817-39f56e249ea6')`,
              }}
            ></div>
            <CardHeader className="relative">
              <CardTitle className={`${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
                Categories
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 relative">
              {categories.map((category) => {
                const IconComponent = category.icon;
                const isSelected = selectedCategory === category.name;
                return (
                  <Button
                    key={category.name}
                    variant={isSelected ? "default" : "ghost"}
                    className={`w-full justify-start ${
                      isSelected 
                        ? 'bg-gradient-to-r from-gold-500 to-amber-500 text-white' 
                        : theme === 'light'
                          ? 'text-gray-700 hover:bg-amber-50'
                          : 'text-pink-200 hover:bg-gold-500/20'
                    }`}
                    onClick={() => setSelectedCategory(category.name)}
                  >
                    <IconComponent className="h-4 w-4 mr-2" />
                    {category.name}
                  </Button>
                );
              })}
            </CardContent>
          </Card>
        </div>

        {/* Main Forum Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search Bar */}
          <Card className={`${theme === 'light' 
            ? 'bg-white border-amber-200 shadow-lg' 
            : 'bg-gradient-to-r from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
          }`}>
            <CardContent className="pt-6">
              <div className="relative">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 ${
                  theme === 'light' ? 'text-gray-400' : 'text-pink-300'
                }`} />
                <Input
                  placeholder="Search topics, discussions, or users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={`pl-10 ${theme === 'light' 
                    ? 'border-amber-200 focus:border-amber-400' 
                    : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
                  }`}
                />
              </div>
            </CardContent>
          </Card>

          {/* Forum Topics */}
          <div className="space-y-4">
            {filteredTopics.map((topic) => (
              <Card key={topic.id} className={`${theme === 'light' 
                ? 'bg-white border-gray-200 shadow-lg hover:shadow-xl' 
                : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-2xl'
              } transition-all duration-300 hover:scale-[1.02] cursor-pointer relative overflow-hidden`}>
                <div 
                  className="absolute inset-0 opacity-3 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.pexels.com/photos/8068653/pexels-photo-8068653.jpeg')`,
                  }}
                ></div>
                <CardContent className="p-6 relative">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        {topic.isPinned && (
                          <Pin className={`h-4 w-4 ${theme === 'light' ? 'text-amber-600' : 'text-gold-300'}`} />
                        )}
                        <Badge variant="outline" className={theme === 'light' 
                          ? 'border-purple-300 text-purple-700' 
                          : 'border-gold-300 text-gold-200'
                        }>
                          {topic.category}
                        </Badge>
                        {topic.isPinned && (
                          <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                            Pinned
                          </Badge>
                        )}
                      </div>
                      <h3 className={`text-xl font-semibold mb-2 ${
                        theme === 'light' ? 'text-gray-800' : 'text-gold-200'
                      }`}>
                        {topic.title}
                      </h3>
                      <div className="flex items-center gap-4 text-sm">
                        <span className={theme === 'light' ? 'text-gray-600' : 'text-pink-200'}>
                          by <strong>{topic.author}</strong>
                        </span>
                        <span className={`flex items-center gap-1 ${
                          theme === 'light' ? 'text-gray-500' : 'text-pink-300'
                        }`}>
                          <MessageCircle className="h-4 w-4" />
                          {topic.replies} replies
                        </span>
                        <span className={theme === 'light' ? 'text-gray-500' : 'text-pink-300'}>
                          {topic.lastActivity}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center">
            <Button 
              variant="outline" 
              className={theme === 'light' 
                ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
              }
            >
              Load More Topics
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForumPage;