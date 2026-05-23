import { useAppStore } from '../store/useAppStore';
import { useDailyLog } from '../hooks/useDailyLog';
import { useGithub } from '../hooks/useGithub';
import { getCurrentWeek, getWeekTarget, calculatePace } from '../lib/dateUtils';
import { TodayCard } from '../components/dashboard/TodayCard';
import { StreakCard } from '../components/dashboard/StreakCard';
import { PaceMeter } from '../components/dashboard/PaceMeter';
import { TotalProgress } from '../components/dashboard/TotalProgress';
import { Modal } from '../components/ui/Modal';
import { DailyLogForm } from '../components/log/DailyLogForm';

export function DashboardPage() {
  const profile = useAppStore((s) => s.profile);
  const isLogModalOpen = useAppStore((s) => s.isLogModalOpen);
  const closeLogModal = useAppStore((s) => s.closeLogModal);

  const { todayLog, totalHours, weeklyHours, saveLog } = useDailyLog(
    profile?.id
  );
  const { streak, committedToday, commitDates, loading: ghLoading } =
    useGithub(profile?.github_username);

  const currentWeek = profile ? getCurrentWeek(profile.start_date) : 1;
  const weekTarget = getWeekTarget(currentWeek);
  const pace = profile
    ? calculatePace(profile.start_date, totalHours, weeklyHours)
    : null;

  return (
    <div className="space-y-4 p-4 max-w-lg mx-auto">
      <TodayCard
        todayHours={todayLog?.hours_studied ?? 0}
        weeklyHours={weeklyHours}
        weekTarget={weekTarget}
      />

      <div className="grid grid-cols-2 gap-3">
        <StreakCard
          streak={streak}
          committedToday={committedToday}
          commitDates={commitDates}
          loading={ghLoading}
          githubUsername={profile?.github_username}
        />
        {pace && <PaceMeter pace={pace} />}
      </div>

      <TotalProgress totalHours={totalHours} />

      <Modal
        isOpen={isLogModalOpen}
        onClose={closeLogModal}
        title="学習を記録"
      >
        <DailyLogForm
          todayLog={todayLog}
          onSave={saveLog}
          onClose={closeLogModal}
        />
      </Modal>
    </div>
  );
}
