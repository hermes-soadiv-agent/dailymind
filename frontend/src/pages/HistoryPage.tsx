import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../store/useStore';
import ReflectionCard from '../components/ReflectionCard';
import MoodSelector from '../components/MoodSelector';
import { ArrowLeft, Search } from 'lucide-react';

export default function HistoryPage() {
  const navigate = useNavigate();
  const { reflections, fetchReflections } = useStore();
  const [search, setSearch] = useState('');
  const [filterMood, setFilterMood] = useState<number | null>(null);

  useEffect(() => {
    fetchReflections();
  }, [fetchReflections]);

  const filtered = reflections.filter((r) => {
    const matchSearch = !search || r.answerText?.toLowerCase().includes(search.toLowerCase());
    const matchMood = filterMood === null || r.mood === filterMood;
    return matchSearch && matchMood;
  });

  const grouped = filtered.reduce<Record<string, typeof filtered>>((acc, r) => {
    const month = new Date(r.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
    if (!acc[month]) acc[month] = [];
    acc[month].push(r);
    return acc;
  }, {});

  return (
    <div className="max-w-lg mx-auto px-4 py-6 min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate('/')}
          className="p-2 rounded-full hover:bg-[#F5F0E8] transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-[#8B8680]" />
        </button>
        <h1 className="text-lg font-medium">History</h1>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#8B8680]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search reflections..."
          className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-[#E8E0D5] text-sm focus:outline-none focus:ring-2 focus:ring-[#9B8EA8]"
        />
      </div>

      {/* Mood Filter */}
      <div className="mb-6">
        <MoodSelector value={filterMood || 3} onChange={(m) => setFilterMood(m === filterMood ? null : m)} showAll />
      </div>

      {/* Grouped List */}
      {Object.entries(grouped).map(([month, entries]) => (
        <div key={month} className="mb-6">
          <h2 className="text-sm font-medium text-[#8B8680] mb-3">{month}</h2>
          <div className="space-y-3">
            {entries.map((r) => (
              <ReflectionCard key={r.id} reflection={r} />
            ))}
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <div className="text-4xl mb-3">📝</div>
          <p className="text-[#8B8680]">No reflections yet</p>
          <p className="text-sm text-[#8B8680] mt-1">Start your first reflection today</p>
        </div>
      )}
    </div>
  );
}
