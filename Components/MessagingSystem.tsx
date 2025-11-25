import React from 'react';
import type { CurrentUser } from '../types/users';

interface MessagingSystemProps {
  currentUser: CurrentUser;
}

export const MessagingSystem: React.FC<MessagingSystemProps> = ({ currentUser }) => {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 text-sm text-gray-700 dark:border-gray-800 dark:bg-gray-900/60 dark:text-gray-200">
      <h2 className="mb-2 text-base font-semibold">Messaging System</h2>
      <p className="text-xs">
        Placeholder messaging UI. Logged in as {currentUser?.name}. You can extend this component
        to show channels, groups, and message lists using the server APIs.
      </p>
    </div>
  );
};

export default MessagingSystem;
