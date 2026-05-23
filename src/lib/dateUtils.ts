import type { PaceInfo, PaceStatus } from '../types';

/** 週ごとの目標時間 */
const WEEKLY_TARGETS = [22, 28, 26, 28, 26, 20];

/** 全体目標 */
export const TOTAL_TARGET_HOURS = 150;

/** 開始日から現在が何週目かを計算（1始まり、最大6） */
export function getCurrentWeek(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  const diffMs = now.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / 86400000);
  const week = Math.floor(diffDays / 7) + 1;
  return Math.max(1, Math.min(6, week));
}

/** 開始日からの経過日数 */
export function getElapsedDays(startDate: string): number {
  const start = new Date(startDate);
  const now = new Date();
  const diffMs = now.getTime() - start.getTime();
  return Math.max(0, Math.floor(diffMs / 86400000));
}

/** 現在の週の目標時間 */
export function getWeekTarget(weekNumber: number): number {
  return WEEKLY_TARGETS[weekNumber - 1] ?? 25;
}

/** 現在の週の何日目か（0-6） */
export function getDayInWeek(startDate: string): number {
  const elapsed = getElapsedDays(startDate);
  return elapsed % 7;
}

/** 指定された週までの累積目標時間を計算 */
export function getCumulativeTarget(weekNumber: number): number {
  let total = 0;
  for (let i = 0; i < weekNumber && i < WEEKLY_TARGETS.length; i++) {
    total += WEEKLY_TARGETS[i];
  }
  return total;
}

/** ペース判定 */
export function calculatePace(
  startDate: string,
  _totalHoursStudied: number,
  weeklyHoursStudied: number
): PaceInfo {
  const week = getCurrentWeek(startDate);
  const dayInWeek = getDayInWeek(startDate);
  const weekTarget = getWeekTarget(week);

  // この時点で達成すべき時間（週の目標を日数按分）
  const expectedHours = dayInWeek > 0 ? (weekTarget / 7) * dayInWeek : 0;
  const remaining = Math.max(0, weekTarget - weeklyHoursStudied);
  const ratio = expectedHours > 0 ? weeklyHoursStudied / expectedHours : 1;

  let status: PaceStatus;
  let icon: string;
  let label: string;
  let color: string;

  if (ratio >= 1.1) {
    status = 'excellent';
    icon = '◎';
    label = '余裕あり';
    color = 'text-emerald-600';
  } else if (ratio >= 0.8) {
    status = 'good';
    icon = '○';
    label = '順調';
    color = 'text-blue-600';
  } else if (ratio >= 0.5) {
    status = 'catchup';
    icon = '△';
    label = '巻き返し可能';
    color = 'text-amber-600';
  } else {
    status = 'behind';
    icon = '⚠';
    label = 'ペースアップ必要';
    color = 'text-red-600';
  }

  return { status, icon, label, color, remainingHours: remaining };
}

/** 日付を YYYY-MM-DD 形式で取得 */
export function toDateString(date: Date = new Date()): string {
  return date.toISOString().split('T')[0];
}

/** 日付を「M/D (曜日)」形式にフォーマット */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00');
  const weekdays = ['日', '月', '火', '水', '木', '金', '土'];
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const w = weekdays[date.getDay()];
  return `${m}/${d} (${w})`;
}
