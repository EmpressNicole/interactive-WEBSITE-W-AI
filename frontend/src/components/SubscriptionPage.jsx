import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Crown, Check, Sparkles, Heart, Moon, Users, Star, CreditCard, Lock, Shield } from 'lucide-react';

const SubscriptionPage = ({ theme = 'light' }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');
  const [userEmail, setUserEmail] = useState('');

  // Payment polling function
  const pollPaymentStatus = async (sessionId, attempts = 0) => {
    const maxAttempts = 5;
    const pollInterval = 2000; // 2 seconds

    if (attempts >= maxAttempts) {
      setStatus('Payment status check timed out. Please check your email for confirmation.');
      setIsLoading(false);
      return;
    }

    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${backendUrl}/api/payments/checkout/status/${sessionId}`);
      
      if (!response.ok) {
        throw new Error('Failed to check payment status');
      }

      const data = await response.json();
      
      if (data.payment_status === 'paid') {
        setStatus('🎉 Payment successful! Welcome to your Sacred Sisterhood! Check your email for confirmation.');
        setIsLoading(false);
        return;
      } else if (data.status === 'expired') {
        setStatus('❌ Payment session expired. Please try again.');
        setIsLoading(false);
        return;
      } else if (data.payment_status === 'unpaid') {
        setStatus('❌ Payment failed. Please try again.');
        setIsLoading(false);
        return;
      }

      // If payment is still pending, continue polling
      setStatus('⏳ Payment is being processed...');
      setTimeout(() => pollPaymentStatus(sessionId, attempts + 1), pollInterval);
    } catch (error) {
      console.error('Error checking payment status:', error);
      setStatus('❌ Error checking payment status. Please try again.');
      setIsLoading(false);
    }
  };

  // Check if returning from Stripe
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');
    
    if (sessionId) {
      setStatus('🔄 Checking payment status...');
      setIsLoading(true);
      pollPaymentStatus(sessionId);
    }
  }, []);

  const handleSubscription = async () => {
    if (!userEmail) {
      setError('Please enter your email address');
      return;
    }

    if (!userEmail.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const backendUrl = process.env.REACT_APP_BACKEND_URL;
      const originUrl = window.location.origin;

      const response = await fetch(`${backendUrl}/api/payments/checkout/session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          package_id: 'monthly',
          origin_url: originUrl,
          user_email: userEmail
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to create checkout session');
      }

      const data = await response.json();
      
      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error('No checkout URL received');
      }
    } catch (error) {
      setError(error.message);
      setIsLoading(false);
    }
  };

  const features = [
    {
      icon: <Moon className="h-5 w-5" />,
      title: "Personalized Moon Cycle Tracking",
      description: "Track your cycle in alignment with lunar phases and receive personalized guidance for each phase."
    },
    {
      icon: <Sparkles className="h-5 w-5" />,
      title: "Sacred Wisdom Blog Access",
      description: "Full access to premium blog articles on transmutation, healing, and divine feminine wisdom."
    },
    {
      icon: <Heart className="h-5 w-5" />,
      title: "Exclusive Community Wall",
      description: "Share your journey and connect with like-minded sisters in our private community space."
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: "Therapy Corner & Forums",
      description: "Access specialized healing forums and the sacred Therapy Corner for deep healing work."
    },
    {
      icon: <Crown className="h-5 w-5" />,
      title: "Sexual Wellness Content",
      description: "Premium sexual health tips, empowerment content, and sacred sexuality guidance."
    },
    {
      icon: <Star className="h-5 w-5" />,
      title: "Elemental Healing Forums",
      description: "Earth, Fire, Water, Air healing forums with advanced practices and community support."
    }
  ];

  const testimonials = [
    {
      name: "Sister Luna",
      text: "This platform has completely transformed my relationship with my cycle. The personalized guidance is incredible!",
      avatar: "https://images.unsplash.com/photo-1503957572538-b54b4d85388b"
    },
    {
      name: "Crystal Queen",
      text: "The community here is so supportive and the wisdom shared is life-changing. Worth every penny!",
      avatar: "https://images.unsplash.com/photo-1612659513025-fe37f67574d6"
    },
    {
      name: "Divine Goddess",
      text: "Finally, a space that honors the sacred feminine in all its forms. The healing content is pure gold.",
      avatar: "https://images.unsplash.com/photo-1597206380158-1e9410c098e3"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1636987050384-9b079c700f63')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <div className="flex justify-center mb-4">
            <Crown className="h-16 w-16 text-gold-400" />
          </div>
          <h1 className="text-5xl font-bold text-white drop-shadow-lg">
            Join the Sacred Sisterhood
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed drop-shadow-lg">
            Unlock the full power of your divine feminine journey with premium access to 
            personalized guidance, exclusive content, and our supportive community.
          </p>
          <Badge className="bg-gradient-to-r from-gold-500 to-amber-500 text-white text-lg px-6 py-2">
            ✨ Transform Your Life Today ✨
          </Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Subscription Card */}
        <div className="lg:col-span-2">
          <Card className={`${theme === 'light' 
            ? 'bg-white border-gold-300 shadow-2xl' 
            : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
          } relative overflow-hidden`}>
            <div 
              className="absolute inset-0 opacity-5 bg-cover bg-center"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1646449702858-f7fe6f8ec1b7')`,
              }}
            ></div>
            <CardHeader className="relative text-center pb-4">
              <div className="flex justify-center mb-4">
                <div className="bg-gradient-to-r from-gold-500 to-amber-500 p-4 rounded-full">
                  <Crown className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardTitle className={`text-3xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                Sacred Sisterhood Monthly
              </CardTitle>
              <div className="flex items-center justify-center gap-2 mt-4">
                <span className={`text-5xl font-bold ${theme === 'light' ? 'text-gold-600' : 'text-gold-300'}`}>
                  $10
                </span>
                <span className={`text-lg ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  /month
                </span>
              </div>
              <p className={`mt-2 ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                Cancel anytime • No commitment
              </p>
            </CardHeader>
            
            <CardContent className="relative space-y-6">
              {/* Email Input */}
              <div className="space-y-2">
                <label className={`text-sm font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="goddess@email.com"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  className={`${theme === 'light' 
                    ? 'border-gold-300 focus:border-gold-500' 
                    : 'border-gold-300/30 bg-purple-900/50 text-white placeholder-pink-300'
                  }`}
                />
              </div>

              {/* Status Messages */}
              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                  {error}
                </div>
              )}
              
              {status && (
                <div className={`${
                  status.includes('successful') 
                    ? 'bg-green-50 border-green-200 text-green-700' 
                    : status.includes('failed') || status.includes('expired')
                    ? 'bg-red-50 border-red-200 text-red-700'
                    : 'bg-blue-50 border-blue-200 text-blue-700'
                } border px-4 py-3 rounded-lg`}>
                  {status}
                </div>
              )}

              {/* Subscribe Button */}
              <Button 
                onClick={handleSubscription}
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white text-lg py-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {isLoading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                    Processing...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-5 w-5 mr-3" />
                    Start Your Sacred Journey
                  </>
                )}
              </Button>

              {/* Security Badge */}
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 mt-4">
                <Shield className="h-4 w-4" />
                <span>Secure payment powered by Stripe</span>
                <Lock className="h-4 w-4" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Testimonials Sidebar */}
        <div className="space-y-6">
          <h3 className={`text-xl font-bold ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
            What Our Sisters Say
          </h3>
          {testimonials.map((testimonial, index) => (
            <Card key={index} className={`${theme === 'light' 
              ? 'bg-white border-purple-200 shadow-lg' 
              : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20'
            } relative overflow-hidden`}>
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <img 
                    src={testimonial.avatar} 
                    alt={testimonial.name}
                    className="w-10 h-10 rounded-full border-2 border-gold-400"
                  />
                  <div>
                    <p className={`font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                      {testimonial.name}
                    </p>
                    <div className="flex text-gold-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  "{testimonial.text}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Features Grid */}
      <div className="space-y-6">
        <h2 className={`text-3xl font-bold text-center ${theme === 'light' ? 'text-gray-800' : 'text-white'}`}>
          What You'll Get Access To
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className={`${theme === 'light' 
              ? 'bg-white border-amber-200 shadow-lg hover:shadow-xl' 
              : 'bg-gradient-to-br from-purple-800/60 to-pink-800/60 text-white border-gold-300/20 hover:shadow-xl'
            } transition-all duration-300 hover:scale-105 relative overflow-hidden`}>
              <div 
                className="absolute inset-0 opacity-5 bg-cover bg-center"
                style={{
                  backgroundImage: `url('https://images.unsplash.com/photo-1597206380158-1e9410c098e3')`,
                }}
              ></div>
              <CardContent className="p-6 relative">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-gradient-to-r from-gold-500 to-amber-500 p-2 rounded-full text-white">
                    {feature.icon}
                  </div>
                  <h3 className={`font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                    {feature.title}
                  </h3>
                </div>
                <p className={`text-sm leading-relaxed ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  {feature.description}
                </p>
                <div className="mt-3 flex items-center text-green-600">
                  <Check className="h-4 w-4 mr-2" />
                  <span className="text-sm font-medium">Included</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-gray-200 shadow-xl' 
        : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
      } relative overflow-hidden`}>
        <CardHeader>
          <CardTitle className={`text-2xl text-center ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
            Sacred FAQ
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className={`font-semibold mb-2 ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                Can I cancel anytime?
              </h4>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                Absolutely! You can cancel your subscription anytime. No questions asked, no hidden fees.
              </p>
            </div>
            <div>
              <h4 className={`font-semibold mb-2 ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                Is my payment secure?
              </h4>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                Yes! We use Stripe for all payments, which is bank-level secure and trusted by millions.
              </p>
            </div>
            <div>
              <h4 className={`font-semibold mb-2 ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                What if I need support?
              </h4>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                Our sacred sisterhood includes dedicated support. We're here to help you on your journey.
              </p>
            </div>
            <div>
              <h4 className={`font-semibold mb-2 ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                Do you offer refunds?
              </h4>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                We offer a 7-day satisfaction guarantee. If you're not happy, we'll refund your payment.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionPage;