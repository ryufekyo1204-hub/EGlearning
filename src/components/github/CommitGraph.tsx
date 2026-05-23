interface CommitGraphProps {
  commitDates: string[];
}

export function CommitGraph({ commitDates }: CommitGraphProps) {
  // Last 42 days (6 weeks) grid
  const days: { date: string; active: boolean }[] = [];
  for (let i = 41; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    days.push({ date: dateStr, active: commitDates.includes(dateStr) });
  }

  // Group into weeks (7 columns x 6 rows)
  const weeks: typeof days[] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm p-4">
      <p className="text-sm font-bold text-gray-700 mb-3">
        コミット履歴（42日間）
      </p>
      <div className="flex gap-1 justify-center">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day) => (
              <div
                key={day.date}
                title={day.date}
                className={`w-4 h-4 rounded-sm transition-colors ${
                  day.active
                    ? 'bg-emerald-500'
                    : 'bg-gray-100'
                }`}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
