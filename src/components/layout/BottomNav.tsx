import { NavLink } from 'react-router-dom';
import { Home, Map, PenLine, Settings } from 'lucide-react';

const navItems = [
  { to: '/', icon: Home, label: 'ホーム' },
  { to: '/roadmap', icon: Map, label: 'ロードマップ' },
  { to: '/log', icon: PenLine, label: 'ログ' },
  { to: '/settings', icon: Settings, label: '設定' },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 safe-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 px-3 py-1 transition-colors ${
                isActive
                  ? 'text-emerald-600'
                  : 'text-gray-400 hover:text-gray-600'
              }`
            }
          >
            <Icon size={22} />
            <span className="text-[10px] font-medium">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
