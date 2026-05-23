import { ProgressRing } from '../ui/ProgressRing';
import { TOTAL_TARGET_HOURS } from '../../lib/dateUtils';

interface TotalProgressProps {
  totalHours: number;
}

export function TotalProgress({ totalHours }: TotalProgressProps) {
  const percent = Math.min(100, Math.round((totalHours / TOTAL_TARGET_HOURS) * 100));

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <p className="text-sm text-gray-500 font-medium mb-3">全体進捗</p>
      <div className="flex items-center gap-5">
        <ProgressRing progress={percent} size={100} strokeWidth={8}>
          <div className="text-center">
            <span className="text-xl font-bold text-emerald-600">{percent}%</span>
          </div>
        </ProgressRing>
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-gray-900">
              {totalHours.toFixed(1)}
            </span>
            <span className="text-sm text-gray-500">/ {TOTAL_TARGET_HOURS}h</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">
            残り {Math.max(0, TOTAL_TARGET_HOURS - totalHours).toFixed(1)}h
          </p>
        </div>
      </div>
    </div>
  );
}
