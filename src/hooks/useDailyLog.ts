import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { DailyLog } from '../types';
import { toDateString } from '../lib/dateUtils';

export function useDailyLog(userId: string | undefined) {
  const [todayLog, setTodayLog] = useState<DailyLog | null>(null);
  const [recentLogs, setRecentLogs] = useState<DailyLog[]>([]);
  const [totalHours, setTotalHours] = useState(0);
  const [weeklyHours, setWeeklyHours] = useState(0);
  const [loading, setLoading] = useState(true);

  const today = toDateString();

  const fetchLogs = useCallback(async () => {
    if (!userId) return;
    setLoading(true);

    const { data: todayData } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('user_id', userId)
      .eq('log_date', today)
      .single();

    setTodayLog(todayData);

    const { data: recentData } = await supabase
      .from('daily_logs')
      .select('*')
      .eq('user_id', userId)
      .order('log_date', { ascending: false })
      .limit(30);

    setRecentLogs(recentData ?? []);

    // Total hours
    const { data: allData } = await supabase
      .from('daily_logs')
      .select('hours_studied, log_date')
      .eq('user_id', userId);

    const all = allData ?? [];
    const total = all.reduce((sum, log) => sum + Number(log.hours_studied), 0);
    setTotalHours(total);

    // Weekly hours (last 7 days)
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 6);
    const weekStart = toDateString(weekAgo);
    const weekly = all
      .filter((log) => log.log_date >= weekStart)
      .reduce((sum, log) => sum + Number(log.hours_studied), 0);
    setWeeklyHours(weekly);

    setLoading(false);
  }, [userId, today]);

  useEffect(() => {
    fetchLogs();
  }, [fetchLogs]);

  async function saveLog(data: {
    hours_studied: number;
    thing1?: string;
    thing2?: string;
    thing3?: string;
  }) {
    if (!userId) return;

    const logData = {
      user_id: userId,
      log_date: today,
      ...data,
      updated_at: new Date().toISOString(),
    };

    if (todayLog) {
      await supabase.from('daily_logs').update(logData).eq('id', todayLog.id);
    } else {
      await supabase.from('daily_logs').insert(logData);
    }

    await fetchLogs();
  }

  return { todayLog, recentLogs, totalHours, weeklyHours, loading, saveLog, refetch: fetchLogs };
}
