import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { User, Edit3, Camera, MapPin, Clock, Calendar, Crown, Eye, EyeOff, Users, Heart, MessageCircle, Share2, Send } from 'lucide-react';
import { mockUserProfile } from '../mockData';
import EnhancedTextEditor from './EnhancedTextEditor';

const ProfilePage = ({ theme = 'light' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(mockUserProfile);
  const [activeTab, setActiveTab] = useState('wall');
  const [wallPosts, setWallPosts] = useState([
    {
      id: 1,
      author: {
        name: 'goddess_luna',
        avatar: 'https://images.unsplash.com/photo-1503957572538-b54b4d85388b',
        isCurrentUser: true
      },
      content: "Feeling grateful for this sacred journey and all the beautiful sisters I've connected with! 🌙✨",
      gifs: [],
      timestamp: '2 hours ago',
      likes: 12,
      comments: 3,
      isLiked: false
    },
    {
      id: 2,
      author: {
        name: 'moon_goddess',
        avatar: 'https://images.unsplash.com/photo-1612659513025-fe37f67574d6',
        isCurrentUser: false
      },
      content: "Your energy is so beautiful, sister! Thank you for sharing your wisdom with our sacred circle. 💕",
      gifs: [],
      timestamp: '1 day ago',
      likes: 8,
      comments: 1,
      isLiked: true
    },
    {
      id: 3,
      author: {
        name: 'crystal_queen',
        avatar: 'https://images.unsplash.com/photo-1597206380158-1e9410c098e3',
        isCurrentUser: false
      },
      content: "Sending you love and light on your healing journey! 🔮✨ The universe has perfect timing.",
      gifs: [],
      timestamp: '3 days ago',
      likes: 15,
      comments: 5,
      isLiked: false
    }
  ]);
  const [privacySettings, setPrivacySettings] = useState({
    showBirthDate: 'private', // private, community, public
    showPeriodInfo: 'private',
    showLocation: 'community',
    allowWallPosts: 'community' // private, community, public
  });

  const handleSave = () => {
    // In real app, this would save to backend
    setIsEditing(false);
  };

  const handlePrivacyChange = (setting, value) => {
    setPrivacySettings(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const handleWallPost = async (postData) => {
    const newPost = {
      id: Date.now(),
      author: {
        name: mockUserProfile.username,
        avatar: mockUserProfile.avatar,
        isCurrentUser: false // This would be determined by auth context
      },
      content: postData.content,
      gifs: postData.gifs || [],
      links: postData.links || [],
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      isLiked: false
    };

    setWallPosts(prev => [newPost, ...prev]);
  };

  const handleLikePost = (postId) => {
    setWallPosts(prev => prev.map(post => 
      post.id === postId 
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ));
  };

  const handleDeletePost = (postId) => {
    setWallPosts(prev => prev.filter(post => post.id !== postId));
  };

  const getPrivacyIcon = (setting) => {
    switch (setting) {
      case 'public': return <Eye className="h-4 w-4 text-green-500" />;
      case 'community': return <Users className="h-4 w-4 text-blue-500" />;
      case 'private': return <EyeOff className="h-4 w-4 text-gray-500" />;
      default: return <EyeOff className="h-4 w-4 text-gray-500" />;
    }
  };

  const getPrivacyLabel = (setting) => {
    switch (setting) {
      case 'public': return 'Everyone can see';
      case 'community': return 'Community members only';
      case 'private': return 'Only you can see';
      default: return 'Private';
    }
  };

  return (
    <div className="space-y-8">
      {/* Profile Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${profile.avatar}')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative py-20 px-8">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img 
                src={profile.avatar} 
                alt="Profile" 
                className="w-32 h-32 rounded-full border-4 border-gold-400 shadow-xl"
              />
              <Button 
                size="sm" 
                className="absolute bottom-0 right-0 rounded-full bg-gold-500 hover:bg-gold-600"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-white">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold">{profile.username}</h1>
                {profile.isAdmin && (
                  <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                    <Crown className="h-3 w-3 mr-1" />
                    Founder
                  </Badge>
                )}
              </div>
              <p className="text-xl text-gold-200 mb-4 max-w-2xl">{profile.bio}</p>
              <div className="flex gap-3">
                <Badge className="bg-gold-500 text-white px-4 py-2">
                  Premium Member
                </Badge>
                <Badge variant="outline" className="border-gold-300 text-gold-200 px-4 py-2">
                  Sacred Feminine
                </Badge>
                <Badge variant="outline" className="border-pink-300 text-pink-200 px-4 py-2">
                  Day {profile.cycleData.currentDay}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Content - Left Side */}
        <div className="lg:col-span-2 space-y-6">
          {/* Navigation Tabs */}
          <Card className={`${theme === 'light' 
            ? 'bg-white border-amber-200 shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
          }`}>
            <CardContent className="p-4">
              <div className="flex space-x-1">
                {[
                  { id: 'wall', label: 'Wall', icon: MessageCircle },
                  { id: 'about', label: 'About', icon: User },
                  { id: 'photos', label: 'Photos', icon: Camera }
                ].map((tab) => {
                  const IconComponent = tab.icon;
                  return (
                    <Button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      variant={activeTab === tab.id ? "default" : "ghost"}
                      className={`flex items-center gap-2 ${
                        activeTab === tab.id 
                          ? 'bg-gradient-to-r from-gold-500 to-amber-500 text-white' 
                          : theme === 'light' 
                            ? 'text-amber-700 hover:bg-amber-50' 
                            : 'text-gold-200 hover:bg-gold-500/20'
                      }`}
                    >
                      <IconComponent className="h-4 w-4" />
                      {tab.label}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Wall Tab */}
          {activeTab === 'wall' && (
            <div className="space-y-6">
              {/* Post Creation */}
              <Card className={`${theme === 'light' 
                ? 'bg-white border-amber-200 shadow-xl' 
                : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
              }`}>
                <CardHeader>
                  <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
                    <Send className="h-5 w-5" />
                    Share with your sacred circle
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <EnhancedTextEditor
                    onSubmit={handleWallPost}
                    placeholder="Share your thoughts, wisdom, or ask for support from your sisters..."
                    context="profile"
                    theme={theme}
                    allowGifs={true}
                    allowEmojis={true}
                    allowLinks={true}
                  />
                </CardContent>
              </Card>

              {/* Wall Posts */}
              <div className="space-y-4">
                {wallPosts.map((post) => (
                  <Card key={post.id} className={`${theme === 'light' 
                    ? 'bg-white border-gray-200 shadow-lg' 
                    : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20'
                  }`}>
                    <CardContent className="p-6">
                      <div className="flex gap-4">
                        <img 
                          src={post.author.avatar} 
                          alt={post.author.name} 
                          className="w-12 h-12 rounded-full border-2 border-gold-400"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <h4 className={`font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                                {post.author.name}
                              </h4>
                              <Badge variant="outline" className={theme === 'light' 
                                ? 'border-purple-300 text-purple-700' 
                                : 'border-gold-300 text-gold-200'
                              }>
                                Sacred Sister
                              </Badge>
                              <span className={`text-sm ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
                                {post.timestamp}
                              </span>
                            </div>
                            {post.author.isCurrentUser && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeletePost(post.id)}
                                className="text-gray-400 hover:text-red-500"
                              >
                                ×
                              </Button>
                            )}
                          </div>
                          
                          <p className={`mb-4 leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
                            {post.content}
                          </p>
                          
                          {/* Display GIFs */}
                          {post.gifs && post.gifs.length > 0 && (
                            <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                              {post.gifs.map((gif) => (
                                <div key={gif.id} className="rounded-lg overflow-hidden">
                                  <img 
                                    src={gif.url} 
                                    alt={gif.title} 
                                    className="w-full h-auto"
                                  />
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Display Links */}
                          {post.links && post.links.length > 0 && (
                            <div className="mb-4 space-y-2">
                              {post.links.map((link, index) => (
                                <div key={index} className={`p-3 rounded-lg border-l-4 ${
                                  theme === 'light' 
                                    ? 'bg-blue-50 border-l-blue-400' 
                                    : 'bg-blue-900/50 border-l-blue-400'
                                }`}>
                                  <a 
                                    href={link.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-blue-500 hover:underline text-sm"
                                  >
                                    {link.url}
                                  </a>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          <div className="flex items-center gap-6">
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => handleLikePost(post.id)}
                              className={`${post.isLiked 
                                ? 'text-pink-600' 
                                : theme === 'light' 
                                  ? 'text-gray-600 hover:text-pink-600' 
                                  : 'text-pink-300 hover:text-pink-200'
                              }`}
                            >
                              <Heart className={`h-4 w-4 mr-1 ${post.isLiked ? 'fill-current' : ''}`} />
                              {post.likes}
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className={theme === 'light' 
                                ? 'text-gray-600 hover:text-blue-600' 
                                : 'text-blue-300 hover:text-blue-200'
                              }
                            >
                              <MessageCircle className="h-4 w-4 mr-1" />
                              {post.comments}
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              className={theme === 'light' 
                                ? 'text-gray-600 hover:text-green-600' 
                                : 'text-green-300 hover:text-green-200'
                              }
                            >
                              <Share2 className="h-4 w-4 mr-1" />
                              Share
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* About Tab */}
          {activeTab === 'about' && (
            <div className="space-y-6">
              {/* Personal Information */}
              <Card className={`${theme === 'light' 
                ? 'bg-white border-amber-200 shadow-xl' 
                : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
              } relative overflow-hidden`}>
                <div 
                  className="absolute inset-0 opacity-5 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1646449702858-f7fe6f8ec1b7')`,
                  }}
                ></div>
                <CardHeader className="relative flex flex-row items-center justify-between">
                  <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                    className={theme === 'light' 
                      ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                      : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
                    }
                  >
                    <Edit3 className="h-4 w-4 mr-2" />
                    {isEditing ? 'Cancel' : 'Edit'}
                  </Button>
                </CardHeader>
                <CardContent className="space-y-6 relative">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className={`text-sm font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                        Username
                      </label>
                      {isEditing ? (
                        <Input 
                          value={profile.username} 
                          onChange={(e) => setProfile({...profile, username: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                          {profile.username}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className={`text-sm font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                        Email
                      </label>
                      <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                        {profile.email}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className={`text-sm font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                      Bio
                    </label>
                    {isEditing ? (
                      <Textarea 
                        value={profile.bio} 
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        className="mt-1"
                        rows={4}
                      />
                    ) : (
                      <p className={`mt-1 leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                        {profile.bio}
                      </p>
                    )}
                  </div>

                  {isEditing && (
                    <Button 
                      onClick={handleSave}
                      className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white"
                    >
                      Save Changes
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Birth Chart Information */}
          <Card className={`${theme === 'light' 
            ? 'bg-white border-purple-200 shadow-xl' 
            : 'bg-gradient-to-br from-indigo-800/80 to-purple-800/80 text-white border-gold-300/30'
          } relative overflow-hidden`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1600429753199-5376c2738737')`,
              }}
            ></div>
            <CardHeader className="relative">
              <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
                <Clock className="h-5 w-5" />
                Birth Chart Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 relative">
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                      <Calendar className="h-4 w-4" />
                      Birth Date
                    </label>
                    <div className="flex items-center gap-2">
                      {getPrivacyIcon(privacySettings.showBirthDate)}
                      <Select value={privacySettings.showBirthDate} onValueChange={(value) => handlePrivacyChange('showBirthDate', value)}>
                        <SelectTrigger className="w-32 h-8 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="community">Community</SelectItem>
                          <SelectItem value="public">Public</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  {isEditing ? (
                    <Input 
                      type="date"
                      value={profile.birthDate} 
                      onChange={(e) => setProfile({...profile, birthDate: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-purple-100'}`}>
                      {privacySettings.showBirthDate === 'private' ? 'Private' : new Date(profile.birthDate).toLocaleDateString()}
                    </p>
                  )}
                  <p className={`text-xs mt-1 ${theme === 'light' ? 'text-gray-500' : 'text-purple-300'}`}>
                    {getPrivacyLabel(privacySettings.showBirthDate)}
                  </p>
                </div>
                
                <div>
                  <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    <Clock className="h-4 w-4" />
                    Birth Time
                  </label>
                  {isEditing ? (
                    <Input 
                      type="time"
                      value={profile.birthTime} 
                      onChange={(e) => setProfile({...profile, birthTime: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-purple-100'}`}>
                      {profile.birthTime}
                    </p>
                  )}
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                      <MapPin className="h-4 w-4" />
                      Birth Place
                    </label>
                    <div className="flex items-center gap-2">
                      {getPrivacyIcon(privacySettings.showLocation)}
                      <Select value={privacySettings.showLocation} onValueChange={(value) => handlePrivacyChange('showLocation', value)}>
                        <SelectTrigger className="w-32 h-8 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="community">Community</SelectItem>
                          <SelectItem value="public">Public</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
              {/* Birth Chart Information */}
              <Card className={`${theme === 'light' 
                ? 'bg-white border-purple-200 shadow-xl' 
                : 'bg-gradient-to-br from-indigo-800/80 to-purple-800/80 text-white border-gold-300/30'
              } relative overflow-hidden`}>
                <div 
                  className="absolute inset-0 opacity-5 bg-cover bg-center"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1600429753199-5376c2738737')`,
                  }}
                ></div>
                <CardHeader className="relative">
                  <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
                    <Clock className="h-5 w-5" />
                    Birth Chart Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6 relative">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                          <Calendar className="h-4 w-4" />
                          Birth Date
                        </label>
                        <div className="flex items-center gap-2">
                          {getPrivacyIcon(privacySettings.showBirthDate)}
                          <Select value={privacySettings.showBirthDate} onValueChange={(value) => handlePrivacyChange('showBirthDate', value)}>
                            <SelectTrigger className="w-32 h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="private">Private</SelectItem>
                              <SelectItem value="community">Community</SelectItem>
                              <SelectItem value="public">Public</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {isEditing ? (
                        <Input 
                          type="date"
                          value={profile.birthDate} 
                          onChange={(e) => setProfile({...profile, birthDate: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-purple-100'}`}>
                          {privacySettings.showBirthDate === 'private' ? 'Private' : new Date(profile.birthDate).toLocaleDateString()}
                        </p>
                      )}
                      <p className={`text-xs mt-1 ${theme === 'light' ? 'text-gray-500' : 'text-purple-300'}`}>
                        {getPrivacyLabel(privacySettings.showBirthDate)}
                      </p>
                    </div>
                    
                    <div>
                      <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                        <Clock className="h-4 w-4" />
                        Birth Time
                      </label>
                      {isEditing ? (
                        <Input 
                          type="time"
                          value={profile.birthTime} 
                          onChange={(e) => setProfile({...profile, birthTime: e.target.value})}
                          className="mt-1"
                        />
                      ) : (
                        <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-purple-100'}`}>
                          {profile.birthTime}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                          <MapPin className="h-4 w-4" />
                          Birth Place
                        </label>
                        <div className="flex items-center gap-2">
                          {getPrivacyIcon(privacySettings.showLocation)}
                          <Select value={privacySettings.showLocation} onValueChange={(value) => handlePrivacyChange('showLocation', value)}>
                            <SelectTrigger className="w-32 h-8 text-xs">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="private">Private</SelectItem>
                              <SelectItem value="community">Community</SelectItem>
                              <SelectItem value="public">Public</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      {isEditing ? (
                        <Input 
                          value={profile.birthPlace} 
                          onChange={(e) => setProfile({...profile, birthPlace: e.target.value})}
                          className="mt-1"
                          placeholder="City, State/Country"
                        />
                      ) : (
                        <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-purple-100'}`}>
                          {privacySettings.showLocation === 'private' ? 'Private' : profile.birthPlace}
                        </p>
                      )}
                      <p className={`text-xs mt-1 ${theme === 'light' ? 'text-gray-500' : 'text-purple-300'}`}>
                        {getPrivacyLabel(privacySettings.showLocation)}
                      </p>
                    </div>
                  </div>
                  
                  <div className={`p-4 rounded-lg ${theme === 'light' 
                    ? 'bg-purple-50 border border-purple-200' 
                    : 'bg-purple-900/50 border border-gold-300/20'
                  }`}>
                    <p className={`text-sm ${theme === 'light' ? 'text-purple-700' : 'text-purple-200'}`}>
                      ✨ This sacred information helps us provide personalized tarot readings, crystal recommendations, 
                      and align your daily guidance with your unique astrological blueprint. Your privacy settings control 
                      who can see this information in the community.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Photos Tab */}
          {activeTab === 'photos' && (
            <div className="space-y-6">
              <Card className={`${theme === 'light' 
                ? 'bg-white border-amber-200 shadow-xl' 
                : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
              }`}>
                <CardHeader>
                  <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
                    <Camera className="h-5 w-5" />
                    Photos & Memories
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {/* Placeholder for photo gallery */}
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                      <div key={i} className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 rounded-lg flex items-center justify-center">
                        <Camera className="h-8 w-8 text-purple-600" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Cycle Tracking with Privacy */}
          <Card className={`${theme === 'light' 
            ? 'bg-white border-pink-200 shadow-xl' 
            : 'bg-gradient-to-br from-pink-800/80 to-red-800/80 text-white border-gold-300/30'
          } relative overflow-hidden`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1588527962980-72746d95973e')`,
              }}
            ></div>
            <CardHeader className="relative">
              <div className="flex items-center justify-between">
                <CardTitle className={theme === 'light' ? 'text-pink-800' : 'text-gold-200'}>
                  Cycle Information
                </CardTitle>
                <div className="flex items-center gap-2">
                  {getPrivacyIcon(privacySettings.showPeriodInfo)}
                  <Select value={privacySettings.showPeriodInfo} onValueChange={(value) => handlePrivacyChange('showPeriodInfo', value)}>
                    <SelectTrigger className="w-32 h-8 text-xs">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="private">Private</SelectItem>
                      <SelectItem value="community">Community</SelectItem>
                      <SelectItem value="public">Public</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 relative">
              <div className="text-center">
                <div className={`text-3xl font-bold ${theme === 'light' ? 'text-pink-700' : 'text-gold-200'}`}>
                  Day {profile.cycleData.currentDay}
                </div>
                <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  of your sacred cycle
                </p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className={`text-xs ${theme === 'light' ? 'text-gray-500' : 'text-pink-200'}`}>
                    Last Period Start Date
                  </label>
                  <p className={`font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    {privacySettings.showPeriodInfo === 'private' ? 'Private' : new Date(profile.cycleData.lastPeriod).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className={`text-xs ${theme === 'light' ? 'text-gray-500' : 'text-pink-200'}`}>
                    Average Cycle Length
                  </label>
                  <p className={`font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    {profile.cycleData.cycleLength} days
                  </p>
                </div>
                <div>
                  <label className={`text-xs ${theme === 'light' ? 'text-gray-500' : 'text-pink-200'}`}>
                    Period Length
                  </label>
                  <p className={`font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    {profile.cycleData.periodLength} days
                  </p>
                </div>
              </div>

              <p className={`text-xs ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
                {getPrivacyLabel(privacySettings.showPeriodInfo)}
              </p>

              <Button 
                variant="outline" 
                className={`w-full ${theme === 'light' 
                  ? 'border-pink-300 text-pink-700 hover:bg-pink-50' 
                  : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
                }`}
              >
                Update Cycle Data
              </Button>
            </CardContent>
          </Card>

          {/* Community Connection */}
          <Card className={`${theme === 'light' 
            ? 'bg-white border-gold-200 shadow-xl' 
            : 'bg-gradient-to-br from-gold-800/80 to-amber-800/80 text-white border-gold-300/30'
          } relative overflow-hidden`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15')`,
              }}
            ></div>
            <CardHeader className="relative">
              <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-gold-800' : 'text-gold-200'}`}>
                <Users className="h-5 w-5" />
                Community Connection
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 relative">
              <div className="text-center">
                <div className={`text-2xl font-bold ${theme === 'light' ? 'text-gold-700' : 'text-gold-200'}`}>
                  247
                </div>
                <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gold-300'}`}>
                  Sacred Sisters in your community
                </p>
              </div>

              <Button 
                className={`w-full ${theme === 'light' 
                  ? 'bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white' 
                  : 'bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white'
                }`}
              >
                <Users className="h-4 w-4 mr-2" />
                Find More Sisters
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;