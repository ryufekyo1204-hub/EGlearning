import { useAppStore } from '../../store/useAppStore';
import { getCurrentWeek } from '../../lib/dateUtils';

export function Header() {
  const profile = useAppStore((s) => s.profile);
  const currentWeek = profile ? getCurrentWeek(profile.start_date) : 1;

  return (
    <header className="bg-white border-b border-gray-100 px-4 py-3 flex items-center justify-between sticky top-0 z-40">
      <h1 className="text-xl font-bold text-gray-900">
        <span className="text-emerald-600">EG</span>learning
      </h1>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500 bg-emerald-50 px-2.5 py-1 rounded-full font-medium">
          Week {currentWeek} / 6
        </span>
      </div>
    </header>
  );
}
