import { useState } from 'react';
import type { FormEvent } from 'react';
import { LogOut, GitFork, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAppStore } from '../store/useAppStore';
import { CommitGraph } from '../components/github/CommitGraph';
import { useGithub } from '../hooks/useGithub';

export function SettingsPage() {
  const profile = useAppStore((s) => s.profile);
  const setProfile = useAppStore((s) => s.setProfile);

  const [githubUsername, setGithubUsername] = useState(
    profile?.github_username ?? ''
  );
  const [startDate, setStartDate] = useState(profile?.start_date ?? '');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const { commitDates } = useGithub(profile?.github_username);

  async function handleSave(e: FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);

    const { data } = await supabase
      .from('profiles')
      .update({
        github_username: githubUsername || null,
        start_date: startDate,
      })
      .eq('id', profile.id)
      .select()
      .single();

    if (data) setProfile(data);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function handleSignOut() {
    await supabase.auth.signOut();
    setProfile(null);
  }

  return (
    <div className="space-y-6 p-4 max-w-lg mx-auto">
      <h2 className="text-lg font-bold text-gray-900">設定</h2>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
              <GitFork size={16} />
              GitHub ユーザー名
            </label>
            <input
              type="text"
              value={githubUsername}
              onChange={(e) => setGithubUsername(e.target.value)}
              placeholder="例: octocat"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-bold text-gray-700 mb-2">
              <Calendar size={16} />
              学習開始日
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full py-2.5 bg-emerald-500 text-white rounded-xl font-bold hover:bg-emerald-600 disabled:opacity-50 transition-colors"
          >
            {saved ? '保存しました ✓' : saving ? '保存中...' : '保存'}
          </button>
        </div>
      </form>

      {profile?.github_username && <CommitGraph commitDates={commitDates} />}

      <div className="bg-white rounded-2xl shadow-sm p-5">
        <button
          onClick={handleSignOut}
          className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium transition-colors"
        >
          <LogOut size={18} />
          ログアウト
        </button>
      </div>
    </div>
  );
}
