import React from 'react';
import type { CurrentUser } from '../types/users';

interface EnhancedSettingsModalProps {
  isOpen: boolean;
  currentUser: CurrentUser;
  onClose: () => void;
  onLogout: () => void;
  onOpenProfile: () => void;
}

export const EnhancedSettingsModal: React.FC<EnhancedSettingsModalProps> = ({
  isOpen,
  currentUser,
  onClose,
  onLogout,
  onOpenProfile,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-md rounded-xl bg-white p-4 text-sm shadow-xl dark:bg-gray-900">
        <h2 className="mb-2 text-base font-semibold text-gray-900 dark:text-gray-100">Settings</h2>
        <p className="mb-3 text-xs text-gray-600 dark:text-gray-300">
          Signed in as {currentUser?.name} ({currentUser?.role}). This is a simplified placeholder
          for the full settings panel.
        </p>
        <div className="flex justify-end gap-2 text-xs">
          <button type="button" onClick={onOpenProfile} className="rounded-md border border-gray-300 px-3 py-1 dark:border-gray-700">
            Profile
          </button>
          <button type="button" onClick={onLogout} className="rounded-md bg-rose-500 px-3 py-1 font-medium text-white hover:bg-rose-600">
            Logout
          </button>
          <button type="button" onClick={onClose} className="rounded-md border border-gray-300 px-3 py-1 dark:border-gray-700">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedSettingsModal;
