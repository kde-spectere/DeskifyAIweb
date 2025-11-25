import React from 'react';
import type { CurrentUser } from '../types/users';

interface ProfileModalProps {
  isOpen: boolean;
  currentUser: CurrentUser;
  onClose: () => void;
  onUpdateUser: (user: CurrentUser) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, currentUser, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="w-full max-w-sm rounded-xl bg-white p-4 text-sm shadow-xl dark:bg-gray-900">
        <h2 className="mb-2 text-base font-semibold text-gray-900 dark:text-gray-100">Profile</h2>
        <p className="text-xs text-gray-600 dark:text-gray-300">Logged in as {currentUser?.name}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-4 rounded-md bg-emerald-500 px-3 py-1 text-xs font-medium text-white hover:bg-emerald-600"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default ProfileModal;
