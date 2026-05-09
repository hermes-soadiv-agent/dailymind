import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import QuestionCard from '../components/QuestionCard';
import StreakBadge from '../components/StreakBadge';
import MoodChart from '../components/MoodChart';
import MoodSelector from '../components/MoodSelector';
import { ChevronRight, BarChart2, History, Settings } from 'lucide-react';

export default function HomePage() {
  const { user, todayReflection, currentQuestion, fetchTodayQuestion, fetchStreak, streak, fetchWeeklyInsights, weeklyInsights } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    fetchTodayQuestion();
    fetchStreak();
    fetchWeeklyInsights();
  }, [fetchTodayQuestion, fetchStreak, fetchWeeklyInsights]);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <StreakBadge count={streak?.current || 0} />
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('/insights')}
            className="p-2 rounded-full hover:bg-[#F5F0E8] transition-colors"
          >
            <BarChart2 className="w-5 h-5 text-[#8B8680]" />
          </button>
          <button
            onClick={() => navigate('/history')}
            className="p-2 rounded-full hover:bg-[#F5F0E8] transition-colors"
          >
            <History className="w-5 h-5 text-[#8B8680]" />
          </button>
          <button
            onClick={() => navigate('/settings')}
            className="p-2 rounded-full hover:bg-[#F5F0E8] transition-colors"
          >
            <Settings className="w-5 h-5 text-[#8B8680]" />
          </button>
        </div>
      </div>

      {/* Greeting */}
      <h1 className="text-2xl font-semibold text-[#2D2A26] mb-1">
        {greeting()}, {user?.name || 'Friend'}
      </h1>
      <p className="text-[#8B8680] text-sm mb-6">
        {todayReflection ? "You've reflected today" : "Ready for today's question?"}
      </p>

      {/* Question Card */}
      {currentQuestion && (
        <QuestionCard
          question={currentQuestion}
          onAnswer={() => navigate('/record')}
          answered={!!todayReflection}
        />
      )}

      {/* Today's Mood */}
      {todayReflection && (
        <div className="mt-6">
          <p className="text-sm text-[#8B8680] mb-3">Your mood today</p>
          <MoodSelector
            value={todayReflection.mood}
            onChange={() => {}}
            disabled
          />
        </div>
      )}

      {/* Weekly Mini Chart */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-medium text-[#8B8680]">This week</h2>
          <button
            onClick={() => navigate('/insights')}
            className="text-sm text-[#9B8EA8] hover:text-[#8B7A96] flex items-center gap-1"
          >
            See more <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <MoodChart data={weeklyInsights?.daily || []} compact />
      </div>

      {/* Weekly Stats */}
      {weeklyInsights && (
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5]">
            <p className="text-xs text-[#8B8680] mb-1">Positive moods</p>
            <p className="text-2xl font-semibold text-[#9B8EA8]">
              {weeklyInsights.positivePercentage}%
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5]">
            <p className="text-xs text-[#8B8680] mb-1">Top emotion</p>
            <p className="text-2xl">
              {weeklyInsights.topMood === 5 ? '😄' : weeklyInsights.topMood === 4 ? '😊' : weeklyInsights.topMood === 3 ? '😐' : weeklyInsights.topMood === 2 ? '😶' : '🌱'}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
