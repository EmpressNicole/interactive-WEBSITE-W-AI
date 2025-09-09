import React, { useState } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Heart, MessageCircle, Share2, Image as ImageIcon, Send, UserPlus, Users, Camera } from 'lucide-react';
import { mockCommunityPosts } from '../mockData';

const CommunityWall = ({ theme = 'light' }) => {
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState(mockCommunityPosts);
  const [selectedImage, setSelectedImage] = useState(null);

  const handlePost = () => {
    if (newPost.trim()) {
      const post = {
        id: posts.length + 1,
        user: {
          username: "current_user",
          avatar: "https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15"
        },
        content: newPost,
        images: selectedImage ? [selectedImage] : [],
        likes: 0,
        comments: 0,
        timestamp: "Just now"
      };
      setPosts([post, ...posts]);
      setNewPost('');
      setSelectedImage(null);
    }
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  const handleImageSelect = () => {
    // Simulate image selection
    const sampleImages = [
      'https://images.unsplash.com/photo-1600429991827-5224817554f8',
      'https://images.unsplash.com/photo-1588527962980-72746d95973e',
      'https://images.unsplash.com/photo-1679395283817-39f56e249ea6'
    ];
    setSelectedImage(sampleImages[Math.floor(Math.random() * sampleImages.length)]);
  };

  return (
    <div className="space-y-8">
      {/* Community Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1612659513025-fe37f67574d6')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-16 px-8">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Sacred Community
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Share your journey, celebrate your wins, and connect with sisters who understand 
            the sacred path of feminine awakening. This is your divine sisterhood.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              1,247 Sacred Sisters
            </Badge>
            <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2">
              <Heart className="h-4 w-4 mr-2" />
              2,156 Posts Today
            </Badge>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Community Sidebar */}
        <div className="lg:col-span-1">
          <Card className={`${theme === 'light' 
            ? 'bg-white border-amber-200 shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
          } relative overflow-hidden sticky top-24`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1560427450-00fa9481f01e')`,
              }}
            ></div>
            <CardHeader className="relative">
              <h3 className={`font-semibold ${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
                Community Guidelines
              </h3>
            </CardHeader>
            <CardContent className="space-y-4 text-sm relative">
              <div className={theme === 'light' ? 'text-gray-600' : 'text-pink-200'}>
                <p className="mb-2">🌙 Honor all sacred feminine expressions</p>
                <p className="mb-2">💎 Share wisdom with compassion</p>
                <p className="mb-2">✨ Support each other's journey</p>
                <p className="mb-2">🔥 Celebrate authentic vulnerability</p>
                <p>💕 Respect diverse paths and practices</p>
              </div>
              <Button 
                className="w-full bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white"
              >
                <UserPlus className="h-4 w-4 mr-2" />
                Find Sisters
              </Button>
            </CardContent>
          </Card>

          {/* Active Sisters */}
          <Card className={`${theme === 'light' 
            ? 'bg-white border-purple-200 shadow-xl mt-6' 
            : 'bg-gradient-to-br from-indigo-800/80 to-purple-800/80 text-white border-gold-300/30 mt-6'
          } relative overflow-hidden`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1597206380158-1e9410c098e3')`,
              }}
            ></div>
            <CardHeader className="relative">
              <h3 className={`font-semibold ${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
                Active Sisters
              </h3>
            </CardHeader>
            <CardContent className="space-y-3 relative">
              {[
                { name: 'moon_goddess', avatar: 'https://images.unsplash.com/photo-1503957572538-b54b4d85388b' },
                { name: 'crystal_queen', avatar: 'https://images.unsplash.com/photo-1612659513025-fe37f67574d6' },
                { name: 'sacred_waters', avatar: 'https://images.unsplash.com/photo-1597206380158-1e9410c098e3' }
              ].map((sister, index) => (
                <div key={index} className="flex items-center gap-3">
                  <img 
                    src={sister.avatar} 
                    alt={sister.name} 
                    className="w-8 h-8 rounded-full border-2 border-gold-400"
                  />
                  <span className={`text-sm ${theme === 'light' ? 'text-gray-700' : 'text-purple-200'}`}>
                    {sister.name}
                  </span>
                  <div className="ml-auto">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Feed */}
        <div className="lg:col-span-3 space-y-6">
          {/* Create Post */}
          <Card className={`${theme === 'light' 
            ? 'bg-white border-amber-200 shadow-xl' 
            : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
          } relative overflow-hidden`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1597206380158-1e9410c098e3')`,
              }}
            ></div>
            <CardContent className="pt-6 relative">
              <div className="flex gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15" 
                  alt="Your avatar" 
                  className="w-12 h-12 rounded-full border-2 border-gold-400"
                />
                <div className="flex-1 space-y-4">
                  <Textarea
                    placeholder="Share your sacred journey, wisdom, or ask for support from your sisters..."
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                    className={`resize-none ${theme === 'light' 
                      ? 'border-amber-200 focus:border-amber-400' 
                      : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
                    }`}
                    rows={3}
                  />
                  
                  {/* Selected Image Preview */}
                  {selectedImage && (
                    <div className="relative">
                      <img 
                        src={selectedImage} 
                        alt="Selected" 
                        className="w-full h-48 object-cover rounded-lg"
                      />
                      <Button
                        onClick={() => setSelectedImage(null)}
                        variant="destructive"
                        size="sm"
                        className="absolute top-2 right-2"
                      >
                        Remove
                      </Button>
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex gap-2">
                      <Button 
                        onClick={handleImageSelect}
                        variant="ghost" 
                        size="sm"
                        className={theme === 'light' 
                          ? 'text-amber-600 hover:bg-amber-50' 
                          : 'text-gold-300 hover:bg-gold-500/20'
                        }
                      >
                        <Camera className="h-4 w-4 mr-2" />
                        Add Photo
                      </Button>
                    </div>
                    <Button 
                      onClick={handlePost}
                      disabled={!newPost.trim()}
                      className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Posts Feed */}
          {posts.map((post) => (
            <Card key={post.id} className={`${theme === 'light' 
              ? 'bg-white border-gray-200 shadow-xl' 
              : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20'
            } relative overflow-hidden`}>
              <div 
                className="absolute inset-0 opacity-3 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.pexels.com/photos/7233189/pexels-photo-7233189.jpeg')`,
                }}
              ></div>
              <CardContent className="p-6 relative">
                <div className="flex gap-4">
                  <img 
                    src={post.user.avatar} 
                    alt={post.user.username} 
                    className="w-12 h-12 rounded-full border-2 border-gold-400"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h4 className={`font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                        {post.user.username}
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
                    <p className={`mb-4 leading-relaxed ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
                      {post.content}
                    </p>
                    {post.images.length > 0 && (
                      <div className="mb-4">
                        <img 
                          src={post.images[0]} 
                          alt="Post content" 
                          className="rounded-lg max-w-full h-auto shadow-md"
                        />
                      </div>
                    )}
                    <div className="flex items-center gap-6">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleLike(post.id)}
                        className={theme === 'light' 
                          ? 'text-pink-600 hover:bg-pink-50' 
                          : 'text-pink-300 hover:bg-pink-500/20'
                        }
                      >
                        <Heart className="h-4 w-4 mr-1" />
                        {post.likes}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className={theme === 'light' 
                          ? 'text-blue-600 hover:bg-blue-50' 
                          : 'text-blue-300 hover:bg-blue-500/20'
                        }
                      >
                        <MessageCircle className="h-4 w-4 mr-1" />
                        {post.comments}
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm"
                        className={theme === 'light' 
                          ? 'text-green-600 hover:bg-green-50' 
                          : 'text-green-300 hover:bg-green-500/20'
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

          {/* Load More */}
          <div className="text-center">
            <Button 
              variant="outline" 
              className={theme === 'light' 
                ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
              }
            >
              Load More Posts
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityWall;