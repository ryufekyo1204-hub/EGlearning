import { useState, useEffect, useCallback } from 'react';
import {
  fetchGitHubEvents,
  getCommitDates,
  calculateStreak,
  hasCommittedToday,
} from '../lib/github';

export function useGithub(username: string | null | undefined) {
  const [streak, setStreak] = useState(0);
  const [committedToday, setCommittedToday] = useState(false);
  const [commitDates, setCommitDates] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    if (!username) return;
    setLoading(true);
    const events = await fetchGitHubEvents(username);
    const dates = getCommitDates(events);
    setCommitDates(dates);
    setStreak(calculateStreak(dates));
    setCommittedToday(hasCommittedToday(dates));
    setLoading(false);
  }, [username]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { streak, committedToday, commitDates, loading, refresh };
}
