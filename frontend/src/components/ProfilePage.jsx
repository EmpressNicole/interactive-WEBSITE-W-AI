import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { User, Edit3, Camera, MapPin, Clock, Calendar, Crown } from 'lucide-react';
import { mockUserProfile } from '../mockData';

const ProfilePage = ({ theme = 'light' }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState(mockUserProfile);

  const handleSave = () => {
    // In real app, this would save to backend
    setIsEditing(false);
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
        <div className="relative py-16 px-8">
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
              <h1 className="text-4xl font-bold mb-2">{profile.username}</h1>
              <p className="text-xl text-gold-200 mb-3">{profile.bio}</p>
              <div className="flex gap-2">
                <Badge className="bg-gold-500 text-white">
                  <Crown className="h-3 w-3 mr-1" />
                  Premium Member
                </Badge>
                <Badge variant="outline" className="border-gold-300 text-gold-200">
                  Sacred Feminine
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Profile Details */}
        <div className="lg:col-span-2 space-y-6">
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
            <CardContent className="space-y-4 relative">
              <div className="grid md:grid-cols-2 gap-4">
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
                    rows={3}
                  />
                ) : (
                  <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-pink-100'}`}>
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
            <CardContent className="space-y-4 relative">
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    <Calendar className="h-4 w-4" />
                    Birth Date
                  </label>
                  {isEditing ? (
                    <Input 
                      type="date"
                      value={profile.birthDate} 
                      onChange={(e) => setProfile({...profile, birthDate: e.target.value})}
                      className="mt-1"
                    />
                  ) : (
                    <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-purple-100'}`}>
                      {new Date(profile.birthDate).toLocaleDateString()}
                    </p>
                  )}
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
                  <label className={`text-sm font-medium flex items-center gap-1 ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    <MapPin className="h-4 w-4" />
                    Birth Place
                  </label>
                  {isEditing ? (
                    <Input 
                      value={profile.birthPlace} 
                      onChange={(e) => setProfile({...profile, birthPlace: e.target.value})}
                      className="mt-1"
                      placeholder="City, State/Country"
                    />
                  ) : (
                    <p className={`mt-1 ${theme === 'light' ? 'text-gray-600' : 'text-purple-100'}`}>
                      {profile.birthPlace}
                    </p>
                  )}
                </div>
              </div>
              <div className={`p-4 rounded-lg ${theme === 'light' 
                ? 'bg-purple-50 border border-purple-200' 
                : 'bg-purple-900/50 border border-gold-300/20'
              }`}>
                <p className={`text-sm ${theme === 'light' ? 'text-purple-700' : 'text-purple-200'}`}>
                  ✨ This information helps us provide personalized tarot readings, crystal recommendations, 
                  and align your daily guidance with your unique astrological blueprint.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Cycle Tracking */}
        <div>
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
              <CardTitle className={`${theme === 'light' ? 'text-pink-800' : 'text-gold-200'}`}>
                Cycle Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 relative">
              <div className="text-center">
                <div className={`text-3xl font-bold ${theme === 'light' ? 'text-pink-700' : 'text-gold-200'}`}>
                  Day {profile.cycleData.currentDay}
                </div>
                <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                  of your cycle
                </p>
              </div>
              
              <div className="space-y-3">
                <div>
                  <label className={`text-xs ${theme === 'light' ? 'text-gray-500' : 'text-pink-200'}`}>
                    Last Period
                  </label>
                  <p className={`font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    {new Date(profile.cycleData.lastPeriod).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className={`text-xs ${theme === 'light' ? 'text-gray-500' : 'text-pink-200'}`}>
                    Average Cycle
                  </label>
                  <p className={`font-medium ${theme === 'light' ? 'text-gray-700' : 'text-gold-200'}`}>
                    {profile.cycleData.cycleLength} days
                  </p>
                </div>
              </div>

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
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;