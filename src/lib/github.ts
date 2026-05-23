interface GitHubEvent {
  type: string;
  created_at: string;
}

const CACHE_KEY = 'eglearning_github_cache';
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

interface CachedData {
  events: GitHubEvent[];
  timestamp: number;
  username: string;
}

function getCachedEvents(username: string): GitHubEvent[] | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const cached: CachedData = JSON.parse(raw);
    if (cached.username !== username) return null;
    if (Date.now() - cached.timestamp > CACHE_TTL) return null;
    return cached.events;
  } catch {
    return null;
  }
}

function setCachedEvents(username: string, events: GitHubEvent[]): void {
  const data: CachedData = { events, timestamp: Date.now(), username };
  localStorage.setItem(CACHE_KEY, JSON.stringify(data));
}

export async function fetchGitHubEvents(username: string): Promise<GitHubEvent[]> {
  if (!username) return [];

  const cached = getCachedEvents(username);
  if (cached) return cached;

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/events?per_page=100`
    );
    if (!res.ok) return [];
    const events: GitHubEvent[] = await res.json();
    setCachedEvents(username, events);
    return events;
  } catch {
    return [];
  }
}

export function getCommitDates(events: GitHubEvent[]): string[] {
  return events
    .filter((e) => e.type === 'PushEvent')
    .map((e) => e.created_at.split('T')[0]);
}

export function calculateStreak(commitDates: string[]): number {
  if (commitDates.length === 0) return 0;

  const unique = [...new Set(commitDates)].sort().reverse();
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

  if (unique[0] !== today && unique[0] !== yesterday) return 0;

  let streak = 1;
  for (let i = 1; i < unique.length; i++) {
    const prev = new Date(unique[i - 1]);
    const curr = new Date(unique[i]);
    const diff = (prev.getTime() - curr.getTime()) / 86400000;
    if (Math.round(diff) === 1) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

export function hasCommittedToday(commitDates: string[]): boolean {
  const today = new Date().toISOString().split('T')[0];
  return commitDates.includes(today);
}
