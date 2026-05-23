import { Clock } from 'lucide-react';
import type { DailyLog } from '../../types';
import { formatDate } from '../../lib/dateUtils';

interface LogHistoryProps {
  logs: DailyLog[];
}

export function LogHistory({ logs }: LogHistoryProps) {
  if (logs.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <Clock size={32} className="mx-auto mb-2 opacity-50" />
        <p className="text-sm">まだ記録がありません</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {logs.map((log) => {
        const things = [log.thing1, log.thing2, log.thing3].filter(Boolean);
        return (
          <div
            key={log.id}
            className="bg-white rounded-2xl shadow-sm p-4"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                {formatDate(log.log_date)}
              </span>
              <span className="text-lg font-bold text-emerald-600">
                {Number(log.hours_studied).toFixed(1)}h
              </span>
            </div>
            {things.length > 0 && (
              <ul className="space-y-1">
                {things.map((thing, i) => (
                  <li
                    key={i}
                    className="text-xs text-gray-500 flex items-start gap-1.5"
                  >
                    <span className="text-emerald-400 mt-0.5">•</span>
                    {thing}
                  </li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}
