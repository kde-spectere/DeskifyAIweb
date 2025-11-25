import React from 'react';
import type { CurrentUser } from '../types/users';

interface HeaderProps {
  currentView: 'dashboard' | 'submit' | 'tickets' | 'detail' | 'chat' | 'ai-knowledge' | 'messages';
  onNavigate: (view: HeaderProps['currentView']) => void;
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  currentUser: CurrentUser;
  onLogout: () => void;
  onOpenProfile: () => void;
  onOpenSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  darkMode,
  setDarkMode,
  currentUser,
  onLogout,
  onOpenProfile,
  onOpenSettings,
}) => {
  return (
    <header className="border-b border-white/40 bg-white/70 backdrop-blur dark:bg-gray-900/70 dark:border-gray-800">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="rounded bg-emerald-500 px-2 py-1 text-xs font-semibold text-white">Deskify</span>
          <nav className="hidden gap-3 text-xs font-medium text-gray-600 md:flex dark:text-gray-300">
            <button onClick={() => onNavigate('dashboard')} className={currentView === 'dashboard' ? 'text-emerald-600' : ''}>Dashboard</button>
            <button onClick={() => onNavigate('tickets')} className={currentView === 'tickets' ? 'text-emerald-600' : ''}>Tickets</button>
            <button onClick={() => onNavigate('messages')} className={currentView === 'messages' ? 'text-emerald-600' : ''}>Messages</button>
            <button onClick={() => onNavigate('ai-knowledge')} className={currentView === 'ai-knowledge' ? 'text-emerald-600' : ''}>AI Knowledge</button>
          </nav>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <button
            type="button"
            className="rounded border border-gray-300 px-2 py-1 text-[11px] dark:border-gray-700"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button type="button" onClick={onOpenProfile} className="rounded bg-gray-100 px-2 py-1 text-[11px] dark:bg-gray-800">
            {currentUser?.name || 'Profile'}
          </button>
          <button type="button" onClick={onOpenSettings} className="rounded bg-gray-100 px-2 py-1 text-[11px] dark:bg-gray-800">
            Settings
          </button>
          <button
            type="button"
            onClick={onLogout}
            className="rounded bg-rose-500 px-2 py-1 text-[11px] font-medium text-white hover:bg-rose-600"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
