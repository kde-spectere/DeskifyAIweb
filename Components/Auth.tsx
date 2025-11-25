import React, { useState } from 'react';
import type { CurrentUser } from '../types/users';

interface AuthProps {
  onLogin: (user: CurrentUser) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [name, setName] = useState('Student User');

  const handleLoginClick = () => {
    const user: CurrentUser = {
      email: 'student@school.edu',
      name: name || 'Student User',
      role: 'student',
      status: 'active',
    };
    onLogin(user);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900">
      <div className="rounded-xl bg-white/90 p-6 shadow-xl max-w-sm w-full dark:bg-gray-900/90">
        <h1 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">Welcome to Deskify</h1>
        <p className="mb-4 text-sm text-gray-600 dark:text-gray-300">
          This is a simplified login screen stub. Enter a name and click Login to continue.
        </p>
        <input
          className="mb-3 w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          type="button"
          onClick={handleLoginClick}
          className="w-full rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-600"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Auth;
