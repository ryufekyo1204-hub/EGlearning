import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuth } from './hooks/useAuth';
import { isSupabaseConfigured } from './lib/supabase';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { LoginForm } from './components/auth/LoginForm';
import { DashboardPage } from './pages/DashboardPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { LogPage } from './pages/LogPage';
import { SettingsPage } from './pages/SettingsPage';

function SetupGuide() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          <span className="text-emerald-600">EG</span>learning セットアップ
        </h1>
        <p className="text-gray-600 text-sm mb-4">
          Supabase の接続情報が設定されていません。
        </p>
        <div className="bg-gray-50 rounded-xl p-4 text-sm font-mono space-y-1">
          <p className="text-gray-500"># .env.local を作成</p>
          <p className="text-gray-900">VITE_SUPABASE_URL=https://xxx.supabase.co</p>
          <p className="text-gray-900">VITE_SUPABASE_ANON_KEY=eyJxxx...</p>
        </div>
        <p className="text-gray-500 text-xs mt-4">
          設定後、開発サーバーを再起動してください。
        </p>
      </div>
    </div>
  );
}

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="w-10 h-10 border-3 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-sm text-gray-500">読み込み中...</p>
      </div>
    </div>
  );
}

function AuthenticatedApp() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen bg-gray-50">
        <Header />
        <main className="flex-1 pb-20 overflow-y-auto">
          <Routes>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/roadmap" element={<RoadmapPage />} />
            <Route path="/log" element={<LogPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Routes>
        </main>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}

export default function App() {
  if (!isSupabaseConfigured) {
    return <SetupGuide />;
  }

  return <AppWithAuth />;
}

function AppWithAuth() {
  const { session, loading } = useAuth();

  if (loading) return <LoadingScreen />;
  if (!session) return <LoginForm />;

  return <AuthenticatedApp />;
}
