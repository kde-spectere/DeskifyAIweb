import React from 'react';
import type { Ticket } from '../App';
import type { CurrentUser } from '../types/users';

interface TicketDetailProps {
  ticket: Ticket;
  currentUser: CurrentUser;
  onBack: () => void;
  onUpdate: (ticket: Ticket) => void;
}

export const TicketDetail: React.FC<TicketDetailProps> = ({ ticket, currentUser, onBack }) => {
  if (!ticket) return null;

  return (
    <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 text-sm dark:border-gray-800 dark:bg-gray-900/60">
      <button
        type="button"
        onClick={onBack}
        className="mb-2 text-xs text-emerald-600 hover:underline"
      >
        ← Back to tickets
      </button>
      <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{ticket.title}</h2>
      <p className="text-sm text-gray-700 dark:text-gray-300">{ticket.description}</p>
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Submitted by {ticket.submittedBy} • Status: {ticket.status} • Priority: {ticket.priority}
      </div>
      <div className="text-xs text-gray-500 dark:text-gray-400">
        Viewing as {currentUser?.name} ({currentUser?.role})
      </div>
    </div>
  );
};

export default TicketDetail;
