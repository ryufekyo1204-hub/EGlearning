import { useState, useCallback } from 'react';
import { useAppStore } from '../store/useAppStore';
import { useDailyLog } from '../hooks/useDailyLog';
import { StudyTimer } from '../components/log/StudyTimer';
import { DailyLogForm } from '../components/log/DailyLogForm';
import { LogHistory } from '../components/log/LogHistory';

export function LogPage() {
  const profile = useAppStore((s) => s.profile);
  const resetTimer = useAppStore((s) => s.resetTimer);
  const { todayLog, recentLogs, saveLog } = useDailyLog(profile?.id);
  const [appliedHours, setAppliedHours] = useState<number | null>(null);

  const handleTimerApply = useCallback((hours: number) => {
    setAppliedHours(hours);
    resetTimer();
  }, [resetTimer]);

  const handleExternalConsumed = useCallback(() => {
    setAppliedHours(null);
  }, []);

  return (
    <div className="space-y-6 p-4 max-w-lg mx-auto">
      <StudyTimer onApply={handleTimerApply} />

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-4">今日の記録</h2>
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <DailyLogForm
            todayLog={todayLog}
            onSave={saveLog}
            externalHours={appliedHours}
            onExternalHoursConsumed={handleExternalConsumed}
          />
        </div>
      </div>

      <div>
        <h2 className="text-lg font-bold text-gray-900 mb-3">過去のログ</h2>
        <LogHistory logs={recentLogs} />
      </div>
    </div>
  );
}
