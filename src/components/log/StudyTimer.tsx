import { useState, useEffect } from 'react';
import { Play, Square, RotateCcw, ArrowDown } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface StudyTimerProps {
  onApply: (hours: number) => void;
}

function formatTime(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function StudyTimer({ onApply }: StudyTimerProps) {
  const {
    timerStartedAt,
    timerElapsed,
    isTimerRunning,
    startTimer,
    stopTimer,
    resetTimer,
  } = useAppStore();

  const [displaySeconds, setDisplaySeconds] = useState(timerElapsed);

  // Update display every second while running
  useEffect(() => {
    if (!isTimerRunning || !timerStartedAt) {
      setDisplaySeconds(timerElapsed);
      return;
    }

    function tick() {
      const running = Math.floor((Date.now() - timerStartedAt!) / 1000);
      setDisplaySeconds(timerElapsed + running);
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isTimerRunning, timerStartedAt, timerElapsed]);

  const hours = displaySeconds / 3600;
  // Round to nearest 0.5h for display
  const roundedHours = Math.round(hours * 2) / 2;

  function handleApply() {
    if (isTimerRunning) stopTimer();
    if (roundedHours > 0) {
      onApply(roundedHours);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-5">
      <p className="text-sm font-bold text-gray-700 mb-4">学習タイマー</p>

      {/* Time display */}
      <div className="text-center mb-5">
        <span
          className={`text-5xl font-mono font-bold tracking-wider ${
            isTimerRunning ? 'text-emerald-600' : 'text-gray-900'
          }`}
        >
          {formatTime(displaySeconds)}
        </span>
        {displaySeconds > 0 && (
          <p className="text-sm text-gray-400 mt-1">
            ≈ {roundedHours.toFixed(1)} 時間
          </p>
        )}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3">
        {isTimerRunning ? (
          <button
            onClick={stopTimer}
            className="flex items-center gap-2 px-6 py-2.5 bg-red-500 text-white rounded-xl font-bold hover:bg-red-600 active:scale-95 transition-all"
          >
            <Square size={16} fill="currentColor" />
            停止
          </button>
        ) : (
          <button
            onClick={startTimer}
            className="flex items-center gap-2 px-6 py-2.5 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 active:scale-95 transition-all"
          >
            <Play size={16} fill="currentColor" />
            {displaySeconds > 0 ? '再開' : '開始'}
          </button>
        )}

        {displaySeconds > 0 && !isTimerRunning && (
          <>
            <button
              onClick={resetTimer}
              className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl font-medium hover:bg-gray-200 active:scale-95 transition-all"
            >
              <RotateCcw size={16} />
              リセット
            </button>
            <button
              onClick={handleApply}
              className="flex items-center gap-2 px-4 py-2.5 bg-blue-500 text-white rounded-xl font-bold hover:bg-blue-600 active:scale-95 transition-all"
            >
              <ArrowDown size={16} />
              記録に反映
            </button>
          </>
        )}
      </div>

      {isTimerRunning && (
        <p className="text-xs text-emerald-500 text-center mt-3 animate-pulse">
          計測中... 他のページに移動しても計測は続きます
        </p>
      )}
    </div>
  );
}
