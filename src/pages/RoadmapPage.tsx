import { useAppStore } from '../store/useAppStore';
import { useChecklist } from '../hooks/useChecklist';
import { getCurrentWeek } from '../lib/dateUtils';
import { ROADMAP } from '../lib/roadmapData';
import { WeekCard } from '../components/roadmap/WeekCard';

export function RoadmapPage() {
  const profile = useAppStore((s) => s.profile);
  const { toggleItem, isChecked, getWeekProgress } = useChecklist(profile?.id);
  const currentWeek = profile ? getCurrentWeek(profile.start_date) : 1;

  return (
    <div className="space-y-3 p-4 max-w-lg mx-auto">
      <h2 className="text-lg font-bold text-gray-900">6週間ロードマップ</h2>
      {ROADMAP.map((week) => (
        <WeekCard
          key={week.week}
          week={week}
          isCurrent={week.week === currentWeek}
          progress={getWeekProgress(week.week, week.checklist.length)}
          isChecked={(key) => isChecked(week.week, key)}
          onToggle={(key) => toggleItem(week.week, key)}
        />
      ))}
    </div>
  );
}
