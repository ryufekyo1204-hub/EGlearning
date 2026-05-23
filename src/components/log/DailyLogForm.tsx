import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import { Minus, Plus } from 'lucide-react';
import type { DailyLog } from '../../types';

interface DailyLogFormProps {
  todayLog: DailyLog | null;
  onSave: (data: {
    hours_studied: number;
    thing1?: string;
    thing2?: string;
    thing3?: string;
  }) => Promise<void>;
  onClose?: () => void;
  externalHours?: number | null;
  onExternalHoursConsumed?: () => void;
}

export function DailyLogForm({ todayLog, onSave, onClose, externalHours, onExternalHoursConsumed }: DailyLogFormProps) {
  const [hours, setHours] = useState(todayLog?.hours_studied ?? 0);
  const [thing1, setThing1] = useState(todayLog?.thing1 ?? '');
  const [thing2, setThing2] = useState(todayLog?.thing2 ?? '');
  const [thing3, setThing3] = useState(todayLog?.thing3 ?? '');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (todayLog) {
      setHours(todayLog.hours_studied);
      setThing1(todayLog.thing1 ?? '');
      setThing2(todayLog.thing2 ?? '');
      setThing3(todayLog.thing3 ?? '');
    }
  }, [todayLog]);

  // Apply timer hours when received
  useEffect(() => {
    if (externalHours != null && externalHours > 0) {
      setHours((prev) => Math.min(24, +(prev + externalHours).toFixed(1)));
      onExternalHoursConsumed?.();
    }
  }, [externalHours, onExternalHoursConsumed]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    await onSave({
      hours_studied: hours,
      thing1: thing1 || undefined,
      thing2: thing2 || undefined,
      thing3: thing3 || undefined,
    });
    setSaving(false);
    onClose?.();
  }

  function adjustHours(delta: number) {
    setHours((prev) => Math.max(0, Math.min(24, +(prev + delta).toFixed(1))));
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="text-sm font-bold text-gray-700 block mb-3">
          学習時間
        </label>
        <div className="flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => adjustHours(-0.5)}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 active:scale-95 transition-all"
          >
            <Minus size={18} className="text-gray-600" />
          </button>
          <div className="text-center">
            <span className="text-5xl font-bold text-gray-900">
              {hours.toFixed(1)}
            </span>
            <span className="text-xl text-gray-500 ml-1">h</span>
          </div>
          <button
            type="button"
            onClick={() => adjustHours(0.5)}
            className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center hover:bg-emerald-200 active:scale-95 transition-all"
          >
            <Plus size={18} className="text-emerald-700" />
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-gray-700 block">
          今日学んだこと
        </label>
        {[
          { value: thing1, setter: setThing1, num: 1 },
          { value: thing2, setter: setThing2, num: 2 },
          { value: thing3, setter: setThing3, num: 3 },
        ].map(({ value, setter, num }) => (
          <div key={num} className="flex items-center gap-2">
            <span className="text-xs text-gray-400 w-4 shrink-0">{num}.</span>
            <input
              type="text"
              value={value}
              onChange={(e) => setter(e.target.value)}
              placeholder={`学んだこと ${num}`}
              className="flex-1 px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
            />
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={saving || hours === 0}
        className="w-full py-3 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 disabled:opacity-40 active:scale-[0.98] transition-all"
      >
        {saving ? '保存中...' : todayLog ? '更新する' : '記録する'}
      </button>
    </form>
  );
}
