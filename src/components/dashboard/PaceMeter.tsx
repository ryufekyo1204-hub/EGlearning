import type { PaceInfo } from '../../types';

interface PaceMeterProps {
  pace: PaceInfo;
}

export function PaceMeter({ pace }: PaceMeterProps) {
  const bgColors: Record<string, string> = {
    excellent: 'bg-emerald-50',
    good: 'bg-blue-50',
    catchup: 'bg-amber-50',
    behind: 'bg-red-50',
  };

  return (
    <div className={`rounded-2xl shadow-sm p-4 ${bgColors[pace.status]}`}>
      <div className="flex items-center gap-3">
        <span className="text-3xl">{pace.icon}</span>
        <div>
          <p className={`text-sm font-bold ${pace.color}`}>{pace.label}</p>
          <p className="text-xs text-gray-500 mt-0.5">
            あと {pace.remainingHours.toFixed(1)}h で今週の目標達成
          </p>
        </div>
      </div>
    </div>
  );
}
