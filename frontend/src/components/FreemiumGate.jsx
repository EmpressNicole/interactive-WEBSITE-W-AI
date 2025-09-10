import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Crown, Lock, Star, Heart, Sparkles } from 'lucide-react';

const FreemiumGate = ({ content, isSubscribed = false, theme = 'light' }) => {
  // Define what's free vs premium
  const freeContent = {
    // Free sections - visible to everyone
    today: 'partial', // Show basic daily guidance, lock personalized
    moon: 'partial', // Show general moon phase, lock personal tracking
    blog: 'partial', // Show 2 articles, lock rest
    community: 'preview', // Show community exists, lock posting
    forum: 'preview', // Show topics, lock posting/commenting
    healing: 'partial', // Show 3 modalities, lock detailed guidance
    profile: 'locked', // Completely locked
    subscription: 'free' // Always free to view subscription options
  };

  const getCurrentAccess = (section) => {
    if (isSubscribed) return 'full';
    return freeContent[section] || 'locked';
  };

  const PremiumUpgradePrompt = ({ feature }) => (
    <Card className={`${theme === 'light' 
      ? 'bg-gradient-to-br from-gold-50 to-amber-50 border-gold-300' 
      : 'bg-gradient-to-br from-gold-900/30 to-amber-900/30 border-gold-500/30'
    } shadow-xl relative overflow-hidden`}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold-400/20 to-transparent rounded-full transform translate-x-16 -translate-y-16"></div>
      <CardHeader className="text-center pb-4">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-r from-gold-500 to-amber-500 p-4 rounded-full">
            <Crown className="h-8 w-8 text-white" />
          </div>
        </div>
        <CardTitle className={`text-2xl ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
          Unlock Your Sacred Journey
        </CardTitle>
        <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-gold-300'}`}>
          {feature} is available for Sacred Sisterhood members
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-gold-500" />
            <span className="text-sm">Personal Guidance</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="h-4 w-4 text-rose-500" />
            <span className="text-sm">Community Access</span>
          </div>
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-500" />
            <span className="text-sm">Full Blog Library</span>
          </div>
          <div className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-gold-500" />
            <span className="text-sm">AI Personalization</span>
          </div>
        </div>
        
        <div className="text-center pt-4">
          <Button className="w-full bg-gradient-to-r from-gold-500 to-amber-500 hover:from-gold-600 hover:to-amber-600 text-white">
            <Crown className="h-4 w-4 mr-2" />
            Join Sacred Sisterhood - $10/month
          </Button>
          <p className="text-xs text-gray-500 mt-2">
            Cancel anytime • No commitment • 7-day free trial
          </p>
        </div>
      </CardContent>
    </Card>
  );

  const PartialContentBlur = ({ children, isLocked }) => {
    if (!isLocked) return children;
    
    return (
      <div className="relative">
        <div className="filter blur-sm pointer-events-none opacity-50">
          {children}
        </div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="bg-black/80 text-white px-6 py-3 rounded-lg flex items-center gap-2">
            <Lock className="h-4 w-4" />
            <span className="text-sm font-medium">Premium Content</span>
          </div>
        </div>
      </div>
    );
  };

  return {
    getCurrentAccess,
    PremiumUpgradePrompt,
    PartialContentBlur,
    freeContent
  };
};

export default FreemiumGate;