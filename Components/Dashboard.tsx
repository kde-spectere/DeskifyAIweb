import React from 'react';
import type { Ticket } from '../App';

interface DashboardProps {
  tickets: Ticket[];
  onNavigate: (view: 'tickets' | 'submit' | 'messages' | 'ai-knowledge' | 'dashboard' | 'detail' | 'chat') => void;
  onViewTicket: (ticket: Ticket) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ tickets, onNavigate, onViewTicket }) => {
  const active = tickets.filter((t) => t.status === 'open' || t.status === 'in-progress');
  const resolved = tickets.filter((t) => t.status === 'resolved' || t.status === 'closed');

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Dashboard</h2>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm dark:border-emerald-900/50 dark:bg-emerald-900/20">
          <div className="text-xs font-medium text-emerald-700 dark:text-emerald-200">Active Tickets</div>
          <div className="text-2xl font-bold text-emerald-900 dark:text-emerald-100">{active.length}</div>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-sm dark:border-indigo-900/50 dark:bg-indigo-900/20">
          <div className="text-xs font-medium text-indigo-700 dark:text-indigo-200">Resolved Tickets</div>
          <div className="text-2xl font-bold text-indigo-900 dark:text-indigo-100">{resolved.length}</div>
        </div>
      </div>
      <button
        type="button"
        className="rounded-md bg-emerald-500 px-4 py-2 text-xs font-medium text-white hover:bg-emerald-600"
        onClick={() => onNavigate('submit')}
      >
        Submit New Ticket
      </button>
      <div className="mt-4 space-y-2">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Recent Tickets</h3>
        {tickets.slice(0, 5).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onViewTicket(t)}
            className="flex w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-left text-xs hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900/40 dark:hover:bg-gray-900"
          >
            <span className="font-medium text-gray-900 dark:text-gray-100">{t.title}</span>
            <span className="text-[11px] text-gray-500">{t.status}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
