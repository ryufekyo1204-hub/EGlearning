import { Flame, GitFork } from 'lucide-react';

interface StreakCardProps {
  streak: number;
  committedToday: boolean;
  commitDates: string[];
  loading: boolean;
  githubUsername: string | null | undefined;
}

export function StreakCard({
  streak,
  committedToday,
  commitDates,
  loading,
  githubUsername,
}: StreakCardProps) {
  // Last 14 days dots
  const dots: { date: string; active: boolean }[] = [];
  for (let i = 13; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    dots.push({ date: dateStr, active: commitDates.includes(dateStr) });
  }

  if (!githubUsername) {
    return (
      <div className="bg-white rounded-2xl shadow-sm p-4 flex items-center gap-3">
        <GitFork size={24} className="text-gray-300" />
        <p className="text-sm text-gray-400">
          設定からGitHubユーザー名を登録してください
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Flame
            size={24}
            className={streak > 0 ? 'text-orange-500' : 'text-gray-300'}
          />
          <div>
            <span className="text-2xl font-bold text-gray-900">{streak}</span>
            <span className="text-sm text-gray-500 ml-1">日連続</span>
          </div>
        </div>
        <div
          className={`px-2.5 py-1 rounded-full text-xs font-medium ${
            committedToday
              ? 'bg-emerald-50 text-emerald-700'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {loading
            ? '...'
            : committedToday
              ? '今日 ✓'
              : '未コミット'}
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {dots.map((dot) => (
          <div
            key={dot.date}
            title={dot.date}
            className={`w-3 h-3 rounded-full transition-colors ${
              dot.active ? 'bg-emerald-500' : 'bg-gray-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
