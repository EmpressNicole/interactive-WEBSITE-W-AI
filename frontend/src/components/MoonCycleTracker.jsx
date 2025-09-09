import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Calendar, ChevronLeft, ChevronRight, Circle, Droplets, Sparkles, Sun, Edit, Moon, Eye, EyeOff } from 'lucide-react';
import { mockMoonPhases, getCurrentMoonPhase } from '../mockData';

const MoonCycleTracker = ({ theme = 'light', userCycleData, onCycleUpdate }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [cycleData, setCycleData] = useState(userCycleData || {
    lastPeriod: new Date().toISOString().split('T')[0],
    cycleLength: 28,
    periodLength: 5,
    currentDay: 5
  });
  const [isEditing, setIsEditing] = useState(false);
  const [showMoonPhases, setShowMoonPhases] = useState(true);
  const [privacySettings, setPrivacySettings] = useState({
    showPeriodInfo: 'private', // private, community, public
    showCycleData: 'private'
  });

  const currentMoonPhase = getCurrentMoonPhase();

  // Calculate cycle phases with extended descriptions
  const getCyclePhase = (dayInCycle) => {
    if (dayInCycle <= cycleData.periodLength) {
      return { 
        phase: 'Menstrual', 
        color: 'red', 
        icon: Droplets, 
        energy: 'Sacred Pause & Renewal',
        description: 'This is your sacred time of rest, renewal, and deep introspection. Your body is releasing what no longer serves you, creating space for new growth and possibilities. Honor this powerful time of letting go and trust the wisdom of your body. Your intuition is heightened, your dreams are more vivid, and you have direct access to the mysteries of the divine feminine. This bleeding time connects you to the lunar new moon energy of new beginnings and infinite potential.'
      };
    } else if (dayInCycle <= 13) {
      return { 
        phase: 'Follicular', 
        color: 'green', 
        icon: Sparkles, 
        energy: 'Growth & Creative Expansion',
        description: 'Like spring awakening after winter, your energy is building and your creative fires are igniting. This is the perfect time for starting new projects, brainstorming innovative ideas, and taking inspired action. Your mind is sharp, your body feels strong, and your confidence is growing. Estrogen levels are rising, bringing mental clarity, increased energy, and a sense of optimism about the future. Plant the seeds of your dreams during this fertile time - they will grow and flourish throughout this cycle.'
      };
    } else if (dayInCycle >= 14 && dayInCycle <= 16) {
      return { 
        phase: 'Ovulatory', 
        color: 'gold', 
        icon: Sun, 
        energy: 'Peak Power & Radiant Expression',
        description: 'You are at your absolute peak power - a goddess on her throne, radiating magnetic energy and divine confidence. This is your time to shine brightly, communicate your truth, and step fully into your power. Your body is releasing an egg, your hormones are perfectly balanced, and your energy is at its highest. Schedule important presentations, difficult conversations, and creative projects during this time. You are irresistibly attractive, deeply creative, and powerfully magnetic. Own your radiance and let the world see your light.'
      };
    } else {
      return { 
        phase: 'Luteal', 
        color: 'purple', 
        icon: Circle, 
        energy: 'Wisdom & Inner Reflection',
        description: 'Time to turn inward and harvest the wisdom from this cycle. Your analytical mind is sharp, making this perfect for detailed work, planning, and completing projects. You may feel more sensitive and introspective - this is not weakness, but a gift. Your body is preparing for either pregnancy or menstruation, and your intuition is guiding you toward what needs attention in your life. Use this time to organize, plan, and prepare for your next cycle of renewal. Trust the process of slowing down and going within.'
      };
    }
  };

  // Calculate day in cycle for any date
  const getDayInCycle = (date) => {
    const lastPeriodDate = new Date(cycleData.lastPeriod);
    const diffTime = date.getTime() - lastPeriodDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return ((diffDays - 1) % cycleData.cycleLength) + 1;
  };

  // Get calendar days for the current month
  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const endDate = new Date(startDate);
    endDate.setDate(endDate.getDate() + 42); // 6 weeks
    
    for (let date = new Date(startDate); date < endDate; date.setDate(date.getDate() + 1)) {
      const dayInCycle = getDayInCycle(date);
      const phaseInfo = getCyclePhase(dayInCycle);
      days.push({
        date: new Date(date),
        dayInCycle,
        phaseInfo,
        isCurrentMonth: date.getMonth() === month,
        isToday: date.toDateString() === new Date().toDateString(),
        isPeriod: dayInCycle <= cycleData.periodLength,
        isOvulation: dayInCycle >= 14 && dayInCycle <= 16
      });
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + direction);
      return newDate;
    });
  };

  const handleDateClick = (day) => {
    setSelectedDate(day.date);
  };

  const updatePeriodStart = (date) => {
    const newCycleData = {
      ...cycleData,
      lastPeriod: date.toISOString().split('T')[0],
      currentDay: 1
    };
    setCycleData(newCycleData);
    if (onCycleUpdate) onCycleUpdate(newCycleData);
  };

  const calendarDays = getCalendarDays();
  const todaysCycleDay = getDayInCycle(new Date());
  const todaysPhase = getCyclePhase(todaysCycleDay);
  const selectedDayInfo = getDayInCycle(selectedDate);
  const selectedPhaseInfo = getCyclePhase(selectedDayInfo);

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative rounded-2xl overflow-hidden shadow-2xl">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1612659513025-fe37f67574d6')`,
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        <div className="relative text-center space-y-6 py-20 px-8">
          <h1 className="text-6xl font-bold text-white drop-shadow-lg">
            Sacred Moon Cycle Tracking
          </h1>
          <p className="text-xl text-white/90 max-w-4xl mx-auto leading-relaxed drop-shadow-lg">
            Your menstrual cycle mirrors the sacred lunar rhythms - both follow the ancient pattern of death, rebirth, growth, and release. 
            Track your period, understand your phases, and align your life with your natural rhythms. Your cycle is your superpower - honor it deeply, 
            for you carry the mysteries of creation within your very cells. This is not just period tracking - this is reclaiming your ancestral wisdom.
          </p>
        </div>
      </div>

      {/* Current Cycle Status */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-amber-200 shadow-xl' 
        : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1588527962980-72746d95973e')`,
          }}
        ></div>
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-amber-800' : 'text-gold-200'}`}>
              <Calendar className="h-6 w-6" />
              Your Sacred Cycle Status
            </CardTitle>
            <div className="flex items-center gap-2">
              <Button
                onClick={() => setPrivacySettings(prev => ({ 
                  ...prev, 
                  showPeriodInfo: prev.showPeriodInfo === 'private' ? 'community' : 'private' 
                }))}
                variant="outline"
                size="sm"
                className={theme === 'light' 
                  ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                  : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
                }
              >
                {privacySettings.showPeriodInfo === 'private' ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
              <Button
                onClick={() => setIsEditing(!isEditing)}
                variant="outline"
                size="sm"
                className={theme === 'light' 
                  ? 'border-amber-300 text-amber-700 hover:bg-amber-50' 
                  : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
                }
              >
                <Edit className="h-4 w-4 mr-2" />
                {isEditing ? 'Save' : 'Edit'}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent className="relative">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className={`text-4xl font-bold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
                Day {todaysCycleDay}
              </div>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                of your sacred cycle
              </p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-2 mb-2">
                <todaysPhase.icon className={`h-6 w-6 text-${todaysPhase.color}-500`} />
                <span className={`font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                  {todaysPhase.phase}
                </span>
              </div>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                {todaysPhase.energy}
              </p>
            </div>
            <div className="text-center">
              <div className={`text-lg font-semibold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
                {isEditing ? (
                  <Input
                    type="number"
                    value={cycleData.cycleLength}
                    onChange={(e) => setCycleData(prev => ({ ...prev, cycleLength: parseInt(e.target.value) }))}
                    className="w-20 text-center"
                    min="21"
                    max="35"
                  />
                ) : (
                  `${cycleData.cycleLength} days`
                )}
              </div>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                cycle length
              </p>
            </div>
            <div className="text-center">
              <div className={`text-lg font-semibold ${theme === 'light' ? 'text-amber-700' : 'text-gold-200'}`}>
                {isEditing ? (
                  <Input
                    type="number"
                    value={cycleData.periodLength}
                    onChange={(e) => setCycleData(prev => ({ ...prev, periodLength: parseInt(e.target.value) }))}
                    className="w-20 text-center"
                    min="3"
                    max="8"
                  />
                ) : (
                  `${cycleData.periodLength} days`
                )}
              </div>
              <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-pink-200'}`}>
                bleeding days
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Moon Phase Connection */}
      <Card className={`${theme === 'light' 
        ? 'bg-white border-indigo-200 shadow-xl' 
        : 'bg-gradient-to-br from-indigo-800/80 to-purple-800/80 text-white border-gold-300/30'
      } relative overflow-hidden`}>
        <div 
          className="absolute inset-0 opacity-5 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1753482555853-ca7e474b2c8a')`,
          }}
        ></div>
        <CardHeader className="relative">
          <div className="flex items-center justify-between">
            <CardTitle className={`flex items-center gap-2 ${theme === 'light' ? 'text-indigo-800' : 'text-gold-200'}`}>
              <Moon className="h-6 w-6" />
              Today's Lunar Connection
            </CardTitle>
            <Button
              onClick={() => setShowMoonPhases(!showMoonPhases)}
              variant="outline"
              size="sm"
              className={theme === 'light' 
                ? 'border-indigo-300 text-indigo-700 hover:bg-indigo-50' 
                : 'border-gold-300 text-gold-200 hover:bg-gold-500/20'
              }
            >
              {showMoonPhases ? 'Hide' : 'Show'} Moon Phases
            </Button>
          </div>
        </CardHeader>
        <CardContent className="relative">
          <div className="text-center space-y-4">
            <div className="text-6xl">{currentMoonPhase.phase === 'New Moon' ? '🌑' : currentMoonPhase.phase === 'Full Moon' ? '🌕' : '🌙'}</div>
            <h3 className={`text-2xl font-bold ${theme === 'light' ? 'text-indigo-700' : 'text-gold-200'}`}>
              {currentMoonPhase.phase}
            </h3>
            <p className={`leading-relaxed max-w-2xl mx-auto ${theme === 'light' ? 'text-gray-700' : 'text-indigo-100'}`}>
              {currentMoonPhase.energy}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Cycle Calendar */}
      {showMoonPhases && (
        <Card className={`${theme === 'light' 
          ? 'bg-white border-gray-200 shadow-xl' 
          : 'bg-gradient-to-br from-purple-800/80 to-pink-800/80 text-white border-gold-300/30'
        } relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-3 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.pexels.com/photos/8068653/pexels-photo-8068653.jpeg')`,
            }}
          ></div>
          <CardHeader className="relative">
            <div className="flex items-center justify-between">
              <h3 className={`text-xl font-semibold ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                {currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </h3>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigateMonth(-1)}
                  className={theme === 'light' 
                    ? 'border-gray-300 hover:bg-gray-50' 
                    : 'border-gold-300/50 text-gold-200 hover:bg-gold-500/20'
                  }
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => navigateMonth(1)}
                  className={theme === 'light' 
                    ? 'border-gray-300 hover:bg-gray-50' 
                    : 'border-gold-300/50 text-gold-200 hover:bg-gold-500/20'
                  }
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="relative">
            {/* Day headers */}
            <div className="grid grid-cols-7 gap-1 mb-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className={`p-2 text-center text-sm font-medium ${
                  theme === 'light' ? 'text-gray-600' : 'text-gold-300'
                }`}>
                  {day}
                </div>
              ))}
            </div>
            
            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
              {calendarDays.map((day, index) => (
                <button
                  key={index}
                  onClick={() => handleDateClick(day)}
                  className={`p-3 h-16 rounded text-sm font-medium transition-all hover:scale-105 relative ${
                    !day.isCurrentMonth 
                      ? theme === 'light' ? 'text-gray-300' : 'text-purple-400'
                      : day.isToday
                        ? 'bg-gradient-to-r from-gold-500 to-amber-500 text-white shadow-lg'
                        : day.isPeriod
                          ? 'bg-red-100 text-red-700 border border-red-300'
                          : day.isOvulation
                            ? 'bg-yellow-100 text-yellow-700 border border-yellow-300'
                            : theme === 'light'
                              ? 'hover:bg-gray-100 text-gray-700'
                              : 'hover:bg-purple-700/50 text-purple-100'
                  }`}
                >
                  {day.date.getDate()}
                  {day.isPeriod && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                      <Droplets className="h-3 w-3 text-red-500" />
                    </div>
                  )}
                  {day.isOvulation && (
                    <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                      <Sun className="h-3 w-3 text-yellow-500" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Selected Date Detailed Info */}
      {selectedDate && (
        <Card className={`${theme === 'light' 
          ? 'bg-white border-purple-200 shadow-xl' 
          : 'bg-gradient-to-br from-purple-600/80 to-pink-600/80 text-white border-gold-300/30'
        } relative overflow-hidden`}>
          <div 
            className="absolute inset-0 opacity-5 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1679395283817-39f56e249ea6')`,
            }}
          ></div>
          <CardHeader className="relative">
            <CardTitle className={`${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
              {selectedDate.toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 relative">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <selectedPhaseInfo.icon className={`h-8 w-8 text-${selectedPhaseInfo.color}-500`} />
                  <div>
                    <p className={`font-semibold text-lg ${theme === 'light' ? 'text-gray-800' : 'text-gold-200'}`}>
                      {selectedPhaseInfo.phase} Phase
                    </p>
                    <p className={`text-sm ${theme === 'light' ? 'text-gray-600' : 'text-purple-200'}`}>
                      Cycle Day {selectedDayInfo} • {selectedPhaseInfo.energy}
                    </p>
                  </div>
                </div>
              </div>
              <Button 
                size="sm"
                onClick={() => updatePeriodStart(selectedDate)}
                className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white"
              >
                Mark Period Start
              </Button>
            </div>
            
            {/* Detailed Phase Description */}
            <div className={`p-6 rounded-lg ${theme === 'light' 
              ? 'bg-purple-50 border border-purple-200' 
              : 'bg-purple-900/50 border border-gold-300/20'
            }`}>
              <h4 className={`font-semibold mb-3 text-lg ${theme === 'light' ? 'text-purple-800' : 'text-gold-200'}`}>
                Sacred Wisdom for Your {selectedPhaseInfo.phase} Phase
              </h4>
              <p className={`leading-relaxed ${theme === 'light' ? 'text-purple-700' : 'text-purple-100'}`}>
                {selectedPhaseInfo.description}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default MoonCycleTracker;