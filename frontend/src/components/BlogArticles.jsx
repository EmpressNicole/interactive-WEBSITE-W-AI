import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { BookOpen, Calendar, User, Eye, Heart, MessageCircle, ArrowRight } from 'lucide-react';

const BlogArticles = ({ theme = 'light' }) => {
  const [selectedArticle, setSelectedArticle] = useState(null);

  const articles = [
    {
      id: 1,
      title: "The Sacred Art of Feminine Alchemy: Transmutation & Elevation",
      category: "Spiritual Development",
      author: "EmpressNicole",
      publishedDate: "2025-01-15",
      readTime: "12 min read",
      views: 2847,
      likes: 189,
      comments: 34,
      featured: true,
      excerpt: "Discover the ancient art of transforming your shadows into light, your wounds into wisdom, and your pain into power through the sacred practice of feminine alchemy.",
      content: `
        <h2>The Sacred Art of Feminine Alchemy</h2>
        <p>Sister, you are not broken and needing to be fixed. You are not damaged goods requiring repair. You are a divine alchemist, born with the innate power to transform any energy into love, wisdom, and empowerment. This is the sacred art of feminine alchemy - the conscious practice of transmuting the lead of your experiences into the gold of your soul's evolution.</p>

        <h3>Understanding Transmutation</h3>
        <p>Transmutation is not about bypassing your emotions, spiritual bypassing, or pretending that pain doesn't exist. It's about consciously working WITH your experiences to extract their hidden gifts and medicines. Every wound carries wisdom. Every challenge contains a blessing. Every shadow holds the key to your greatest light.</p>

        <p>As women, we are natural alchemists. Our wombs are cauldrons of creation, our hearts are laboratories of love, and our voices carry the power to speak new realities into existence. We bleed and regenerate. We create life from our very bodies. We intuitively understand that death and birth are not opposites, but dance partners in the eternal spiral of becoming.</p>

        <h3>The Seven Sacred Principles of Elevation</h3>
        
        <h4>1. Witness Without Judgment</h4>
        <p>The first step in any alchemical process is observing what is present without rushing to change it. Like a loving mother watching her child learn to walk, hold space for all parts of your experience. This compassionate witnessing creates the safety needed for deep transformation to occur. Your emotions are not problems to be solved but energies to be witnessed and understood.</p>

        <h4>2. Feel Fully, Flow Freely</h4>
        <p>Emotions are energy in motion - they are designed to flow through you, not get stuck within you. Allow feelings to move like sacred water flowing down a mountain. Resistance creates stagnation, but flow creates transformation. Your body knows how to process and integrate when you get out of your own way.</p>

        <h4>3. Extract the Medicine</h4>
        <p>Every experience contains medicine for your soul's evolution. Like skilled herbalists extracting healing compounds from plants, we learn to distill wisdom from our most difficult experiences. Ask not "Why did this happen to me?" but "What medicine does this experience contain?" Your greatest wounds often become your greatest gifts to the world.</p>

        <h4>4. Integrate with Love</h4>
        <p>True healing happens when we embrace ALL parts of ourselves - our light and shadow, strengths and vulnerabilities, wisdom and wounds. Integration means refusing to abandon any aspect of your experience. It means bringing everything into loving wholeness and recognizing that every part of you has served a purpose.</p>

        <h4>5. Alchemize Through Action</h4>
        <p>Wisdom without action remains potential; action without wisdom lacks direction. The sacred marriage of inner knowing and outer expression creates lasting transformation. Take inspired action that aligns with your deeper truth. Let your life become the embodiment of your healing.</p>

        <h4>6. Share Your Medicine</h4>
        <p>The medicine you extract from your own healing journey becomes healing balm for others walking similar paths. Your vulnerability becomes your strength, your scars become your credentials, and your story becomes sacred medicine. This is how we heal collectively - through sharing our transformed energy as gifts to the whole.</p>

        <h4>7. Celebrate Your Evolution</h4>
        <p>Honor every step of your transformation journey. Celebrate not just your destinations but your courage to begin, your persistence through difficulties, and your willingness to keep growing. You are not moving toward wholeness - you ARE wholeness, remembering itself through the spirals of experience.</p>

        <h3>Your Cycle as Alchemical Practice</h3>
        <p>Your menstrual cycle is perhaps the most powerful alchemical practice available to you. Every month, you practice death and rebirth. You release what no longer serves (menstruation), plant new seeds (follicular), bring them to full bloom (ovulation), and harvest their wisdom (luteal). This is the ultimate transmutation - turning your monthly "curse" into your greatest spiritual technology.</p>

        <p>Remember, beloved: You are the alchemist of your own life. Every experience you've had, every emotion you've felt, every challenge you've faced - it's all raw material for your transformation. Nothing is wasted in the alchemy of becoming. Trust the process, trust your wisdom, and trust that you have everything within you to transform any energy into love.</p>
      `,
      image: "https://images.unsplash.com/photo-1655943508401-5f1e2cce820e"
    },
    {
      id: 2,
      title: "Sacred Moon Cycles: Reclaiming Your Indigenous Feminine Wisdom",
      category: "Indigenous Wisdom",
      author: "EmpressNicole",
      publishedDate: "2025-01-12",
      readTime: "15 min read",
      views: 3521,
      likes: 267,
      comments: 58,
      featured: true,
      excerpt: "Explore the profound Indigenous teachings about your sacred relationship with Grandmother Moon and how your cycle connects you to cosmic wisdom.",
      content: `
        <h2>Sacred Moon Cycles: Your Indigenous Feminine Wisdom</h2>
        <p>Beloved sister, your menstrual cycle is not a biological inconvenience or monthly curse. It is your sacred appointment with the divine, your monthly ceremony with Grandmother Moon, and your direct conversation with the cosmos. This ancient wisdom has been carried by Indigenous women across Turtle Island and beyond for thousands of years.</p>

        <h3>Understanding Your Sacred Rhythm</h3>
        <p>In traditional Indigenous teachings, a woman's cycle is called "Moon Time" because it mirrors Grandmother Moon's sacred phases. This is not coincidence, but cosmic design - you are the earthly reflection of lunar wisdom, carrying the same power of regeneration and renewal that moves the tides and guides the seasons.</p>

        <h3>The White Moon Cycle - The Mother Path</h3>
        <p>If you bleed with the New Moon and ovulate with the Full Moon, you walk the Mother path. Your energy turns inward for restoration during the dark moon bleeding time, then flows outward with creative, fertile power during full moon ovulation. This cycle aligns you with ancient patterns of creation and manifestation.</p>

        <p><strong>Your Sacred Medicine:</strong> You are the life-bringer, the nurturer, the one who dreams seeds into reality. Your womb is a garden, your cycles are seasons, and your bleeding time connects you to the fertile dark soil from which all life springs. During your new moon bleeding, retreat into sacred solitude for visioning. During full moon ovulation, step into your magnetic creative power.</p>

        <h3>The Red Moon Cycle - The Medicine Woman Path</h3>
        <p>If you bleed with the Full Moon and ovulate with the New Moon, you walk the Medicine Woman path. Your creative energy flows toward spiritual creation rather than physical life. You are attuned to receive and transmit healing wisdom for the collective.</p>

        <p><strong>Your Sacred Medicine:</strong> You are the seer, the wisdom keeper, the one who channels healing insights for your community. Your bleeding under the full moon's bright light is a powerful release ritual. Your fertile time during the dark new moon is for deep spiritual receptivity and prophetic visions. You were often the shamans, healers, and vision-keepers of ancient communities.</p>

        <h3>The Sacred Moon Lodge Teaching</h3>
        <p>In traditional societies, women's Moon Time was honored with sacred lodges - not exile, but sacred retreat. The Moon Lodge was a place where women could rest, share wisdom, and access the heightened intuition that comes with bleeding. Away from daily demands, women supported each other and received the visions and healing insights that their communities needed.</p>

        <p>This time was considered the peak of a woman's spiritual power because she was simultaneously releasing (cleansing body, mind, spirit) and receiving (visions, prophecy, healing downloads). Her prayers were especially strong because she was in direct communion with the cosmic forces of renewal.</p>

        <h3>Reclaiming Your Cyclical Power</h3>
        <p>The deepest healing of the wounded feminine comes from remembering this sacred truth: You are not broken because you are cyclical. You are not weak because you bleed. You are not "too much" because your energy ebbs and flows. You are perfectly designed to mirror the cosmic rhythms of creation itself.</p>

        <p>In a world that demands linear productivity, your cyclical nature is revolutionary. In systems that shame your blood, your Moon Time is sacred rebellion. Honor your unique rhythm - whether White Moon, Red Moon, Pink Moon, or Purple Moon. Your cycle is your direct conversation with Grandmother Moon, your monthly ceremony with the divine.</p>

        <h3>Practical Ways to Honor Your Moon Time</h3>
        <ul>
        <li><strong>Track Your Rhythm:</strong> Notice which moon phase you bleed with. This is your personal medicine wheel.</li>
        <li><strong>Create Sacred Space:</strong> Honor your bleeding time with rest, gentle movement, and nourishing foods.</li>
        <li><strong>Trust Your Intuition:</strong> Your psychic abilities are heightened during Moon Time. Pay attention to dreams and inner knowing.</li>
        <li><strong>Release Rituals:</strong> Use your bleeding time to consciously release what no longer serves you.</li>
        <li><strong>Community Connection:</strong> Share your cyclical wisdom with other women who understand this sacred path.</li>
        </ul>

        <p>Remember, sister: Your cycle is not something that happens TO you. It's something that happens FOR you and THROUGH you. You are in sacred partnership with cosmic forces, participating in the eternal dance of creation, destruction, and renewal. This is your birthright. This is your power. This is your sacred gift to the world.</p>
      `,
      image: "https://images.unsplash.com/photo-1612659513025-fe37f67574d6"
    }
  ];

  const handleReadMore = (article) => {
    setSelectedArticle(article);
  };

  const handleBackToList = () => {
    setSelectedArticle(null);
  };

  if (selectedArticle) {
    return (
      <div className="space-y-6">
        <Button 
          onClick={handleBackToList}
          variant="outline"
          className={theme === 'light' 
            ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
            : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
          }
        >
          ← Back to Articles
        </Button>

        {/* Article Hero */}
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${selectedArticle.image}')`,
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          <div className="relative py-20 px-8">
            <div className="max-w-4xl mx-auto">
              <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white mb-4">
                {selectedArticle.category}
              </Badge>
              <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                {selectedArticle.title}
              </h1>
              <div className="flex items-center gap-6 text-white/90">
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <span>By {selectedArticle.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(selectedArticle.publishedDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  <span>{selectedArticle.readTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  <span>{selectedArticle.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gray-200 shadow-xl' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        } relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-3 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1646449702858-f7fe6f8ec1b7')`,
            }}
          ></div>
          <CardContent className="pt-8 pb-8 relative">
            <div className="max-w-4xl mx-auto">
              <div 
                className={`prose prose-lg max-w-none ${theme === 'light' 
                  ? 'prose-gray prose-headings:text-amber-800 prose-strong:text-amber-700' 
                  : 'prose-invert prose-headings:text-gold-200 prose-strong:text-gold-300'
                }`}
                dangerouslySetInnerHTML={{ __html: selectedArticle.content }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Article Actions */}
        <Card className={`${theme === 'light' 
          ? 'bg-white border-purple-200 shadow-xl' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        }`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button 
                  variant="ghost"
                  className={theme === 'light' 
                    ? 'text-pink-600 hover:bg-pink-50' 
                    : 'text-pink-300 hover:bg-pink-500/20'
                  }
                >
                  <Heart className="h-4 w-4 mr-2" />
                  {selectedArticle.likes}
                </Button>
                <Button 
                  variant="ghost"
                  className={theme === 'light' 
                    ? 'text-blue-600 hover:bg-blue-50' 
                    : 'text-blue-300 hover:bg-blue-500/20'
                  }
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  {selectedArticle.comments}
                </Button>
              </div>
              <Badge variant="outline" className="text-xs">
                Published {new Date(selectedArticle.publishedDate).toLocaleDateString()}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Blog Hero */}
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
            Sacred Wisdom Blog
          </h1>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            Deep teachings on feminine alchemy, sacred sexuality, ancestral wisdom, and the art of transformation. 
            These articles are medicine for the soul, written to support you on your journey of reclaiming your divine feminine power.
          </p>
          <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white px-6 py-2 text-lg">
            Written by EmpressNicole
          </Badge>
        </div>
      </div>

      {/* Featured Articles */}
      <div className="space-y-6">
        <h2 className={`text-3xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
          Featured Articles
        </h2>
        
        <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
          {articles.filter(article => article.featured).map((article) => (
            <Card key={article.id} className={`${theme === 'light' 
              ? 'bg-white border-gray-200 shadow-xl hover:shadow-2xl' 
              : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-2xl'
            } transition-all duration-300 hover:scale-105 cursor-pointer relative overflow-hidden group`}>
              <div 
                className="absolute inset-0 opacity-10 group-hover:opacity-15 transition-opacity bg-cover bg-center"
                style={{
                  backgroundImage: `url('${article.image}')`,
                }}
              ></div>
              <CardHeader className="relative">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="outline" className={`${theme === 'light' 
                    ? 'border-purple-300 text-purple-700' 
                    : 'border-gold-300 text-gold-200'
                  }`}>
                    {article.category}
                  </Badge>
                  <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white">
                    Featured
                  </Badge>
                </div>
                <CardTitle className={`text-2xl leading-tight ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  {article.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 relative">
                <p className={`leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
                  {article.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-4">
                    <span className={`flex items-center gap-1 ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
                      <Eye className="h-4 w-4" />
                      {article.views.toLocaleString()}
                    </span>
                    <span className={`flex items-center gap-1 ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
                      <Heart className="h-4 w-4" />
                      {article.likes}
                    </span>
                    <span className={`flex items-center gap-1 ${theme === 'light' ? 'text-gray-500' : 'text-pink-300'}`}>
                      <MessageCircle className="h-4 w-4" />
                      {article.comments}
                    </span>
                  </div>
                  <span className={theme === 'light' ? 'text-gray-500' : 'text-pink-300'}>
                    {article.readTime}
                  </span>
                </div>
                
                <Button 
                  onClick={() => handleReadMore(article)}
                  className={`w-full ${theme === 'light' 
                    ? 'bg-gradient-to-r from-amber-500 to-gold-500 hover:from-amber-600 hover:to-gold-600 text-white' 
                    : 'bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white'
                  }`}
                >
                  Read Full Article
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Author Bio */}
      <Card className={`${theme === 'light' 
        ? 'bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200 shadow-xl' 
        : 'bg-gradient-to-r from-purple-900/50 to-pink-900/50 border-gold-300/30 text-white'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1503957572538-b54b4d85388b')`,
          }}
        ></div>
        <CardContent className="pt-8 pb-8 relative">
          <div className="flex items-center gap-6">
            <img 
              src="https://images.unsplash.com/photo-1503957572538-b54b4d85388b"
              alt="EmpressNicole" 
              className="w-24 h-24 rounded-full border-4 border-gold-400 shadow-lg"
            />
            <div>
              <h3 className={`text-2xl font-bold mb-2 ${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
                About EmpressNicole
              </h3>
              <p className={`leading-relaxed max-w-2xl ${theme === 'light' ? 'text-gray-700' : 'text-purple-100'}`}>
                Sacred feminine wellness creator, divine feminine embodiment coach, and keeper of ancestral wisdom. 
                EmpressNicole helps women worldwide reclaim their cyclical power, heal generational wounds, and step 
                into their roles as modern medicine women and wise mothers.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BlogArticles;