import { Plus } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface TodayCardProps {
  todayHours: number;
  weeklyHours: number;
  weekTarget: number;
}

export function TodayCard({ todayHours, weeklyHours, weekTarget }: TodayCardProps) {
  const openLogModal = useAppStore((s) => s.openLogModal);
  const weekPercent = Math.min(100, Math.round((weeklyHours / weekTarget) * 100));

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5 relative">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">今日</p>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-4xl font-bold text-gray-900">
              {todayHours.toFixed(1)}
            </span>
            <span className="text-lg text-gray-500">時間</span>
          </div>
        </div>
        <button
          onClick={openLogModal}
          className="flex items-center gap-1.5 bg-emerald-500 text-white px-4 py-2.5 rounded-xl font-bold hover:bg-emerald-600 active:scale-95 transition-all shadow-sm"
        >
          <Plus size={18} />
          <span>記録</span>
        </button>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-gray-500 mb-1.5">
          <span>今週の進捗</span>
          <span>
            {weeklyHours.toFixed(1)} / {weekTarget}h
          </span>
        </div>
        <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-500"
            style={{ width: `${weekPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
