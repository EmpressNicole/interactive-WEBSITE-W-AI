import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Heart, MessageCircle, Share2, Bookmark, Eye, Clock, User, Edit3, Smile, Image as ImageIcon, Send, ThumbsUp } from 'lucide-react';

const BlogSystem = ({ theme = 'light', isAdmin = false }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [posts, setPosts] = useState([]);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newPost, setNewPost] = useState({
    title: '',
    content: '',
    category: 'Transmutation & Elevation',
    image: ''
  });
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState({});
  const [newComment, setNewComment] = useState('');

  const categories = [
    'all',
    'Transmutation & Elevation', 
    'Sacred Healing',
    'Moon Wisdom',
    'Divine Feminine',
    'Sexual Wellness',
    'Crystal Healing',
    'Plant Medicine'
  ];

  const mockBlogPosts = [
    {
      id: 1,
      title: "Embracing Your Menstrual Phase: The Sacred Death and Rebirth",
      excerpt: "Your menstrual phase is not a curse - it's your monthly portal to divine wisdom and spiritual renewal. Learn how to honor this sacred time...",
      content: `Sister, let me share something that changed my entire relationship with my cycle: Your menstrual phase is not a curse - it's your monthly portal to divine wisdom and spiritual renewal.

For too long, we've been taught to hide, medicate, and power through our bleeding time. But what if I told you that this is actually when you're most connected to the infinite wisdom of the cosmos?

During menstruation, the veil between worlds is thinnest. Your intuition is heightened, your psychic abilities are amplified, and your connection to the divine feminine is at its peak. This is why ancient cultures honored menstruating women as oracles and kept them in sacred moon lodges.

## Sacred Practices for Your Menstrual Phase:

**1. Create Sacred Space**
Transform your bedroom into a temple. Light candles, burn sage or palo santo, and surround yourself with crystals like moonstone, rose quartz, and amethyst.

**2. Honor Your Need for Rest**
Your body is doing the sacred work of shedding and renewal. This requires tremendous energy. Give yourself permission to slow down, cancel plans, and prioritize rest without guilt.

**3. Journal Your Visions**
Keep a journal by your bed and write down any dreams, insights, or visions that come through during this time. These messages are gifts from your higher self.

**4. Nourish Your Temple**
Eat warm, grounding foods like bone broth, herbal teas, and iron-rich vegetables. Your body needs extra nourishment during this sacred process.

**5. Move with Intention**
Gentle yoga, walking in nature, or dancing to your favorite music can help energy flow and reduce discomfort while honoring your body's needs.

Remember, beautiful soul: You are not broken. You are cycling with the moon, connected to the ancient rhythms that have guided women for millennia. Your blood is sacred, your pain has purpose, and your cycle is your superpower.

Embrace this monthly death and rebirth. It's preparing you for your next level of growth, creativity, and manifestation. Trust the process, honor the journey, and remember that you are walking in the footsteps of countless goddesses who came before you.

What sacred practices will you try during your next moon time? Share in the comments below! 🌙✨`,
      category: "Transmutation & Elevation",
      author: "EmpressNicole",
      publishDate: "2025-01-08",
      readTime: "8 min read",
      views: 1247,
      likes: 89,
      hearts: 156,
      bookmarks: 43,
      comments: 32,
      image: "https://images.unsplash.com/photo-1600429991827-5224817554f8",
      tags: ["menstrual wisdom", "sacred feminine", "moon cycle", "spiritual practices"]
    },
    {
      id: 2,
      title: "Crystal Light Therapy: Healing Your Chakras with Sacred Stones",
      excerpt: "Discover the ancient art of crystal healing and how specific stones can balance your energy centers, release trauma, and activate your highest potential...",
      content: `Beloved sisters, crystals have been humanity's healing allies for thousands of years. These sacred earth medicines carry specific vibrational frequencies that can help us heal, balance, and transform on every level - physical, emotional, mental, and spiritual.

Crystal Light Therapy combines the healing power of crystals with specific light frequencies to create profound healing experiences. This advanced modality can help you:

- Balance and activate your chakras
- Release stored trauma and emotional blockages  
- Enhance your manifestation abilities
- Accelerate physical healing
- Activate dormant DNA sequences
- Connect with higher realms of consciousness

## Your Sacred Crystal Healing Kit:

**Root Chakra - Red Jasper**
Grounds you to Earth energy, enhances survival instincts, and builds courage to face life's challenges.

**Sacral Chakra - Carnelian** 
Ignites creative and sexual energy, enhances fertility, and helps you embrace your sensual goddess nature.

**Solar Plexus - Citrine**
Boosts confidence, attracts abundance, and helps you step into your personal power fearlessly.

**Heart Chakra - Rose Quartz**
Opens your heart to love, heals emotional wounds, and teaches self-compassion and forgiveness.

**Throat Chakra - Blue Lace Agate**
Enhances communication, helps you speak your truth, and connects you to divine guidance.

**Third Eye - Amethyst**
Activates psychic abilities, enhances intuition, and connects you to higher wisdom and spiritual realms.

**Crown Chakra - Clear Quartz**
Amplifies all energies, connects you to universal consciousness, and accelerates spiritual awakening.

## How to Use Crystal Light Therapy:

1. **Create Sacred Space** - Cleanse your space with sage or palo santo
2. **Set Intention** - Be clear about what you want to heal or manifest
3. **Choose Your Crystals** - Select stones that align with your healing needs
4. **Light Activation** - Use colored light (LED or candles) through the crystals
5. **Meditation** - Lie down with crystals on your body and breathe deeply
6. **Integration** - Journal about your experience and any insights received

Remember, beautiful soul, you are made of the same materials as these sacred stones. You are crystalline light having a human experience. These earth medicines simply remind your body of its natural state of harmony and wholeness.

Trust your intuition when working with crystals. Your body knows exactly which stones you need and when. Let yourself be guided by what feels good, what draws your attention, and what makes your soul sing.

Which crystal are you most drawn to right now? Share in the comments! 💎✨`,
      category: "Sacred Healing",
      author: "EmpressNicole", 
      publishDate: "2025-01-06",
      readTime: "6 min read",
      views: 892,
      likes: 67,
      hearts: 134,
      bookmarks: 28,
      comments: 19,
      image: "https://images.unsplash.com/photo-1679395283817-39f56e249ea6",
      tags: ["crystal healing", "chakras", "energy work", "spiritual healing"]
    },
    {
      id: 3,
      title: "Moon Phase Manifestation: Aligning Your Desires with Lunar Cycles",
      excerpt: "Learn to harness the powerful energy of each moon phase to amplify your manifestation practice and co-create with the cosmos...",
      content: `Sacred sister, the moon has been humanity's timekeeper, guide, and co-manifestation partner since the beginning of time. When you align your desires and actions with lunar cycles, you tap into an ancient wisdom that amplifies your manifestation power exponentially.

Each moon phase carries distinct energy that supports different aspects of creation and manifestation. By working with these natural rhythms instead of against them, you become a conscious co-creator with the universe.

## The Sacred Moon Phases & Manifestation:

**New Moon - Planting Seeds**
This is your monthly reset and fresh start. The new moon energy supports:
- Setting new intentions
- Planting seeds of desires
- Beginning new projects
- Deep introspection and visioning
- Connecting with your inner wisdom

*Ritual: Write your desires on paper, meditate on them, then place the paper under a piece of moonstone or clear quartz.*

**Waxing Crescent - Taking Action**
As the moon grows, so does manifestation energy. Focus on:
- Taking inspired action toward goals
- Building momentum
- Overcoming obstacles with determination
- Attracting resources and opportunities
- Networking and connecting with allies

*Ritual: Create a vision board and spend time daily visualizing your desires as already manifested.*

**First Quarter - Pushing Through Challenges**
This phase brings obstacles that test your commitment. Use this energy for:
- Problem-solving with creativity
- Breaking through resistance
- Making tough decisions
- Staying committed to your path
- Asking for help when needed

*Ritual: Light a white candle and ask your spirit guides for guidance through any challenges.*

**Waxing Gibbous - Refinement & Preparation**
Fine-tune and prepare for manifestation. This phase supports:
- Refining your plans and strategies
- Making final preparations
- Building anticipation and excitement
- Staying patient and trusting the process
- Gathering final resources needed

*Ritual: Review your goals and make any necessary adjustments. Express gratitude for progress made.*

**Full Moon - Peak Manifestation & Release**
The most powerful manifestation time! The full moon amplifies everything:
- Celebrating manifestations that have arrived
- Releasing what no longer serves you
- Charging crystals and manifestation tools
- Expressing gratitude for abundance received
- Amplifying intentions with maximum lunar power

*Ritual: Create moon water, charge your crystals, and write down what you're releasing on paper to burn safely.*

**Waning Gibbous - Gratitude & Sharing**
Share your wisdom and express deep gratitude:
- Teaching others what you've learned
- Sharing your gifts and talents
- Expressing gratitude for manifestations
- Reflecting on lessons learned
- Giving back to the community

*Ritual: Share your knowledge or resources with someone who could benefit.*

**Third Quarter - Forgiveness & Letting Go**
Release old patterns and forgive yourself and others:
- Forgiving past mistakes and regrets
- Releasing limiting beliefs
- Clearing emotional baggage
- Making space for new manifestations
- Practicing radical self-compassion

*Ritual: Write forgiveness letters (to yourself and others) and safely burn them.*

**Waning Crescent - Rest & Reflection**
Prepare for the next cycle with rest and introspection:
- Reflecting on the full cycle's lessons
- Resting and restoring your energy
- Connecting with your inner wisdom
- Planning for the next new moon
- Practicing deep self-care

*Ritual: Take a ritual bath with Epsom salts and essential oils while reflecting on your growth.*

## Creating Your Moon Manifestation Practice:

1. **Track the Moon Phases** - Use a lunar calendar or app
2. **Keep a Moon Journal** - Record your intentions, actions, and manifestations
3. **Create Moon Rituals** - Develop personal ceremonies for each phase
4. **Work with Crystals** - Different stones amplify different lunar energies
5. **Practice Patience** - Trust divine timing and the natural flow of creation

Remember, beautiful goddess, you are made of moon and stars. Your menstrual cycle naturally aligns with lunar rhythms, making you a powerful manifestation vessel. When you honor these cycles, you honor your own divine nature and unlock your full creative potential.

The universe is conspiring in your favor. Trust the process, align with lunar wisdom, and watch your dreams manifest with grace and ease.

What are you manifesting this lunar cycle? Share your intentions in the comments! 🌙✨`,
      category: "Moon Wisdom",
      author: "EmpressNicole",
      publishDate: "2025-01-04", 
      readTime: "10 min read",
      views: 1456,
      likes: 112,
      hearts: 203,
      bookmarks: 67,
      comments: 45,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      tags: ["moon phases", "manifestation", "lunar cycles", "sacred feminine"]
    }
  ];

  useEffect(() => {
    // Initialize with mock data
    setPosts(mockBlogPosts);
    
    // Initialize comments
    const initialComments = {};
    mockBlogPosts.forEach(post => {
      initialComments[post.id] = [
        {
          id: 1,
          author: "moon_goddess",
          avatar: "https://images.unsplash.com/photo-1503957572538-b54b4d85388b",
          content: "This resonates so deeply with my soul! Thank you for sharing this wisdom ✨🌙",
          likes: 12,
          timestamp: "2 hours ago"
        },
        {
          id: 2,
          author: "crystal_queen", 
          avatar: "https://images.unsplash.com/photo-1612659513025-fe37f67574d6",
          content: "I've been practicing this for months and the transformation has been incredible! 💎",
          likes: 8,
          timestamp: "4 hours ago"
        }
      ];
    });
    setComments(initialComments);
  }, []);

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const handleCreatePost = () => {
    if (newPost.title && newPost.content) {
      const post = {
        id: posts.length + 1,
        ...newPost,
        author: "EmpressNicole",
        publishDate: new Date().toISOString().split('T')[0],
        readTime: `${Math.ceil(newPost.content.length / 200)} min read`,
        views: 0,
        likes: 0,
        hearts: 0,
        bookmarks: 0,
        comments: 0,
        image: newPost.image || "https://images.unsplash.com/photo-1600429991827-5224817554f8",
        tags: []
      };
      setPosts([post, ...posts]);
      setNewPost({ title: '', content: '', category: 'Transmutation & Elevation', image: '' });
      setShowCreatePost(false);
    }
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    ));
  };

  const handleHeart = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, hearts: post.hearts + 1 }
        : post
    ));
  };

  const handleBookmark = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, bookmarks: post.bookmarks + 1 }
        : post
    ));
  };

  const handleAddComment = (postId) => {
    if (newComment.trim()) {
      const comment = {
        id: (comments[postId]?.length || 0) + 1,
        author: "current_user",
        avatar: "https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15",
        content: newComment,
        likes: 0,
        timestamp: "Just now"
      };
      
      setComments({
        ...comments,
        [postId]: [...(comments[postId] || []), comment]
      });
      
      setPosts(posts.map(post => 
        post.id === postId 
          ? { ...post, comments: post.comments + 1 }
          : post
      ));
      
      setNewComment('');
    }
  };

  if (selectedPost) {
    // Full Post View
    return (
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Back Button */}
        <Button 
          onClick={() => setSelectedPost(null)}
          variant="ghost"
          className={theme === 'light' ? 'text-amber-600 hover:bg-amber-50' : 'text-gold-300 hover:bg-gold-500/20'}
        >
          ← Back to Blog
        </Button>

        {/* Full Post */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-amber-200 shadow-2xl' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        } relative overflow-hidden`}>
          
          {/* Hero Image */}
          <div className="relative h-96 overflow-hidden">
            <img 
              src={selectedPost.image} 
              alt={selectedPost.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white mb-4">
                {selectedPost.category}
              </Badge>
              <h1 className="text-4xl font-bold text-white mb-4">{selectedPost.title}</h1>
              <div className="flex items-center gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  {selectedPost.author}
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  {selectedPost.readTime}
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="h-4 w-4" />
                  {selectedPost.views} views
                </div>
              </div>
            </div>
          </div>

          <CardContent className="p-8">
            {/* Post Actions */}
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleLike(selectedPost.id)}
                  className={theme === 'light' 
                    ? 'text-blue-600 hover:bg-blue-50' 
                    : 'text-blue-300 hover:bg-blue-500/20'
                  }
                >
                  <ThumbsUp className="h-4 w-4 mr-1" />
                  {selectedPost.likes}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => handleHeart(selectedPost.id)}
                  className={theme === 'light' 
                    ? 'text-red-600 hover:bg-red-50' 
                    : 'text-red-300 hover:bg-red-500/20'
                  }
                >
                  <Heart className="h-4 w-4 mr-1" />
                  {selectedPost.hearts}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className={theme === 'light' 
                    ? 'text-green-600 hover:bg-green-50' 
                    : 'text-green-300 hover:bg-green-500/20'
                  }
                >
                  <MessageCircle className="h-4 w-4 mr-1" />
                  {selectedPost.comments}
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className={theme === 'light' 
                    ? 'text-purple-600 hover:bg-purple-50' 
                    : 'text-purple-300 hover:bg-purple-500/20'
                  }
                >
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
              </div>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => handleBookmark(selectedPost.id)}
                className={theme === 'light' 
                  ? 'text-amber-600 hover:bg-amber-50' 
                  : 'text-gold-300 hover:bg-gold-500/20'
                }
              >
                <Bookmark className="h-4 w-4 mr-1" />
                {selectedPost.bookmarks}
              </Button>
            </div>

            {/* Post Content */}
            <div className={`prose prose-lg max-w-none ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
              {selectedPost.content.split('\n').map((paragraph, index) => {
                if (paragraph.startsWith('## ')) {
                  return <h2 key={index} className="text-2xl font-bold mt-8 mb-4 text-amber-600">{paragraph.replace('## ', '')}</h2>
                } else if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  return <h3 key={index} className="text-xl font-semibold mt-6 mb-2 text-purple-600">{paragraph.replace(/\*\*/g, '')}</h3>
                } else if (paragraph.startsWith('*') && paragraph.endsWith('*')) {
                  return <p key={index} className="italic text-amber-600 bg-amber-50 p-3 rounded-lg my-4">{paragraph.replace(/\*/g, '')}</p>
                } else if (paragraph.trim()) {
                  return <p key={index} className="mb-4 leading-relaxed">{paragraph}</p>
                }
                return null;
              })}
            </div>

            {/* Tags */}
            {selectedPost.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-8 pt-4 border-t border-gray-200">
                {selectedPost.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="border-purple-300 text-purple-700">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Comments Section */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gray-200 shadow-xl' 
          : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20'
        }`}>
          <CardHeader>
            <CardTitle className={theme === 'light' ? 'text-gray-800' : 'text-gold-200'}>
              Comments ({comments[selectedPost.id]?.length || 0})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Add Comment */}
            <div className="flex gap-4">
              <img 
                src="https://images.unsplash.com/photo-1632765854612-9b02b6ec2b15" 
                alt="Your avatar" 
                className="w-10 h-10 rounded-full border-2 border-gold-400"
              />
              <div className="flex-1 space-y-3">
                <Textarea
                  placeholder="Share your thoughts on this sacred wisdom..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className={`resize-none ${theme === 'light' 
                    ? 'border-amber-200 focus:border-amber-400' 
                    : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
                  }`}
                  rows={3}
                />
                <div className="flex justify-between items-center">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className={theme === 'light' 
                      ? 'text-amber-600 hover:bg-amber-50' 
                      : 'text-gold-300 hover:bg-gold-500/20'
                    }
                  >
                    <Smile className="h-4 w-4 mr-2" />
                    Add GIF
                  </Button>
                  <Button 
                    onClick={() => handleAddComment(selectedPost.id)}
                    disabled={!newComment.trim()}
                    className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white"
                  >
                    <Send className="h-4 w-4 mr-2" />
                    Comment
                  </Button>
                </div>
              </div>
            </div>

            {/* Comments List */}
            {comments[selectedPost.id]?.map((comment) => (
              <div key={comment.id} className="flex gap-4">
                <img 
                  src={comment.avatar} 
                  alt={comment.author} 
                  className="w-10 h-10 rounded-full border-2 border-gold-400"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                      {comment.author}
                    </span>
                    <span className={`text-sm ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
                      {comment.timestamp}
                    </span>
                  </div>
                  <p className={`mb-2 ${theme === 'light' ? 'text-gray-700' : 'text-pink-100'}`}>
                    {comment.content}
                  </p>
                  <div className="flex items-center gap-4">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className={theme === 'light' 
                        ? 'text-red-600 hover:bg-red-50' 
                        : 'text-red-300 hover:bg-red-500/20'
                      }
                    >
                      <Heart className="h-3 w-3 mr-1" />
                      {comment.likes}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      className={theme === 'light' 
                        ? 'text-blue-600 hover:bg-blue-50' 
                        : 'text-blue-300 hover:bg-blue-500/20'
                      }
                    >
                      Reply
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    );
  }

  // Main Blog View
  return (
    <div className="space-y-8">
      {/* Blog Hero */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1636987050384-9b079c700f63')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Sacred Wisdom Blog
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Dive deep into ancient wisdom, sacred practices, and divine feminine teachings 
            that will transform your life and awaken your inner goddess.
          </p>
          {isAdmin && (
            <Button 
              onClick={() => setShowCreatePost(true)}
              className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white"
            >
              <Edit3 className="h-4 w-4 mr-2" />
              Create New Post
            </Button>
          )}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            onClick={() => setSelectedCategory(category)}
            variant={selectedCategory === category ? "default" : "ghost"}
            className={selectedCategory === category 
              ? "bg-gradient-to-r from-gold-500 to-amber-500 text-white" 
              : theme === 'light' 
                ? 'text-amber-600 hover:bg-amber-50' 
                : 'text-gold-300 hover:bg-gold-500/20'
            }
          >
            {category === 'all' ? 'All Posts' : category}
          </Button>
        ))}
      </div>

      {/* Create Post Modal */}
      {showCreatePost && (
        <Card className={`${theme === 'light' 
          ? 'bg-white border-amber-200 shadow-xl' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        }`}>
          <CardHeader>
            <CardTitle className={theme === 'light' ? 'text-amber-800' : 'text-gold-200'}>
              Create New Blog Post
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Post title..."
              value={newPost.title}
              onChange={(e) => setNewPost({...newPost, title: e.target.value})}
              className={theme === 'light' 
                ? 'border-amber-200 focus:border-amber-400' 
                : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
              }
            />
            <select 
              value={newPost.category}
              onChange={(e) => setNewPost({...newPost, category: e.target.value})}
              className={`w-full p-2 rounded-md border ${theme === 'light' 
                ? 'border-amber-200 focus:border-amber-400' 
                : 'border-gold-300/30 bg-purple-900/50 text-white'
              }`}
            >
              {categories.slice(1).map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <Input
              placeholder="Featured image URL..."
              value={newPost.image}
              onChange={(e) => setNewPost({...newPost, image: e.target.value})}
              className={theme === 'light' 
                ? 'border-amber-200 focus:border-amber-400' 
                : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
              }
            />
            <Textarea
              placeholder="Write your sacred wisdom..."
              value={newPost.content}
              onChange={(e) => setNewPost({...newPost, content: e.target.value})}
              className={`resize-none ${theme === 'light' 
                ? 'border-amber-200 focus:border-amber-400' 
                : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
              }`}
              rows={10}
            />
            <div className="flex justify-between items-center">
              <div className="flex gap-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  className={theme === 'light' 
                    ? 'text-amber-600 hover:bg-amber-50' 
                    : 'text-gold-300 hover:bg-gold-500/20'
                  }
                >
                  <ImageIcon className="h-4 w-4 mr-2" />
                  Add Image
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className={theme === 'light' 
                    ? 'text-amber-600 hover:bg-amber-50' 
                    : 'text-gold-300 hover:bg-gold-500/20'
                  }
                >
                  <Smile className="h-4 w-4 mr-2" />
                  Add GIF
                </Button>
              </div>
              <div className="flex gap-2">
                <Button 
                  onClick={() => setShowCreatePost(false)}
                  variant="ghost"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleCreatePost}
                  disabled={!newPost.title || !newPost.content}
                  className="bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white"
                >
                  Publish
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Blog Posts Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {filteredPosts.map((post) => (
          <Card key={post.id} className={`${theme === 'light' 
            ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
            : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
          } transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden`}
          onClick={() => setSelectedPost(post)}>
            
            {/* Featured Image */}
            <div className="relative h-48 overflow-hidden">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <Badge className="absolute top-4 left-4 bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                {post.category}
              </Badge>
            </div>

            <CardContent className="p-6">
              <div className="flex items-center gap-4 text-sm mb-3 text-gray-500">
                <div className="flex items-center gap-1">
                  <User className="h-3 w-3" />
                  {post.author}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {post.readTime}
                </div>
                <div className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {post.views}
                </div>
              </div>
              
              <h3 className={`text-xl font-bold mb-3 ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                {post.title}
              </h3>
              
              <p className={`mb-4 leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm">
                  <span className="flex items-center gap-1 text-blue-600">
                    <ThumbsUp className="h-3 w-3" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1 text-red-600">
                    <Heart className="h-3 w-3" />
                    {post.hearts}
                  </span>
                  <span className="flex items-center gap-1 text-green-600">
                    <MessageCircle className="h-3 w-3" />
                    {post.comments}
                  </span>
                </div>
                <span className="text-sm text-gray-500">{post.publishDate}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default BlogSystem;