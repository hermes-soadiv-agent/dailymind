import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import MoodChart from '../components/MoodChart';
import StreakBadge from '../components/StreakBadge';
import { ArrowLeft } from 'lucide-react';

export default function InsightsPage() {
  const navigate = useNavigate();
  const { weeklyInsights, monthlyInsights, streak, fetchWeeklyInsights, fetchMonthlyInsights, fetchStreak } = useStore();

  useEffect(() => {
    fetchWeeklyInsights();
    fetchMonthlyInsights();
    fetchStreak();
  }, [fetchWeeklyInsights, fetchMonthlyInsights, fetchStreak]);

  const moodLabels = ['', '😶', '😐', '😊', '😄'];
  const moodBgColors = ['', 'bg-[#E8B4B8]/20', 'bg-[#E8D4A8]/20', 'bg-[#A8C8B4]/20', 'bg-[#A8C8B4]/40'];

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-full hover:bg-[#F5F0E8] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#8B8680]" />
        </button>
        <h1 className="text-lg font-medium">Your Insights</h1>
      </div>

      {/* Streak */}
      <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5] mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-[#8B8680]">Current streak</p>
            <p className="text-3xl font-semibold text-[#9B8EA8]">{streak?.current || 0} days</p>
          </div>
          <StreakBadge count={streak?.current || 0} large />
        </div>
        {streak?.longest && streak.longest > streak.current && (
          <p className="text-xs text-[#8B8680] mt-2">Longest: {streak.longest} days</p>
        )}
      </div>

      {/* Weekly Stats */}
      <h2 className="text-sm font-medium text-[#8B8680] mb-3">This week</h2>
      {weeklyInsights && (
        <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5] mb-6">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex-1 bg-[#F5F0E8] rounded-full h-3">
              <div
                className="bg-[#A8C8B4] h-3 rounded-full transition-all"
                style={{ width: `${weeklyInsights.positivePercentage}%` }}
              />
            </div>
            <span className="text-sm font-medium text-[#9B8EA8]">{weeklyInsights.positivePercentage}%</span>
          </div>

          <p className="text-sm text-[#8B8680] mb-3">Mood breakdown</p>
          <div className="grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((m) => {
              const count = weeklyInsights.moodDistribution[m] || 0;
              return (
                <div key={m} className={`text-center p-2 rounded-xl ${moodBgColors[m]}`}>
                  <div className="text-xl mb-1">{moodLabels[m]}</div>
                  <div className="text-xs font-medium text-[#2D2A26]">{count}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Monthly Chart */}
      <h2 className="text-sm font-medium text-[#8B8680] mb-3">Last 30 days</h2>
      <div className="bg-white rounded-2xl p-4 border border-[#E8E0D5] mb-6">
        <MoodChart data={monthlyInsights?.daily || []} compact={false} />
      </div>

      {/* Patterns */}
      {weeklyInsights?.pattern && (
        <div className="bg-[#F5F0E8] rounded-2xl p-4">
          <p className="text-sm font-medium text-[#9B8EA8] mb-1">Pattern detected</p>
          <p className="text-sm text-[#2D2A26]">{weeklyInsights.pattern}</p>
        </div>
      )}
    </div>
  );
}
