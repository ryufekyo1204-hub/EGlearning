import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import type { WeekChecklist } from '../types';

export function useChecklist(userId: string | undefined) {
  const [checklists, setChecklists] = useState<WeekChecklist[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchChecklists = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    const { data } = await supabase
      .from('week_checklists')
      .select('*')
      .eq('user_id', userId);
    setChecklists(data ?? []);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    fetchChecklists();
  }, [fetchChecklists]);

  async function toggleItem(weekNumber: number, itemKey: string) {
    if (!userId) return;

    const existing = checklists.find(
      (c) => c.week_number === weekNumber && c.item_key === itemKey
    );

    if (existing) {
      await supabase
        .from('week_checklists')
        .update({ checked: !existing.checked, updated_at: new Date().toISOString() })
        .eq('id', existing.id);
    } else {
      await supabase.from('week_checklists').insert({
        user_id: userId,
        week_number: weekNumber,
        item_key: itemKey,
        checked: true,
      });
    }

    await fetchChecklists();
  }

  function isChecked(weekNumber: number, itemKey: string): boolean {
    return checklists.some(
      (c) => c.week_number === weekNumber && c.item_key === itemKey && c.checked
    );
  }

  function getWeekProgress(weekNumber: number, totalItems: number): number {
    const checked = checklists.filter(
      (c) => c.week_number === weekNumber && c.checked
    ).length;
    return totalItems > 0 ? Math.round((checked / totalItems) * 100) : 0;
  }

  return { checklists, loading, toggleItem, isChecked, getWeekProgress };
}
