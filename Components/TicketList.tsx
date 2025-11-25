import React from 'react';
import type { Ticket } from '../App';

interface TicketListProps {
  tickets: Ticket[];
  onViewTicket: (ticket: Ticket) => void;
}

export const TicketList: React.FC<TicketListProps> = ({ tickets, onViewTicket }) => {
  return (
    <div className="space-y-3">
      <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">All Tickets</h2>
      <div className="space-y-2">
        {tickets.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => onViewTicket(t)}
            className="flex w-full items-center justify-between rounded-md border border-gray-200 bg-white px-3 py-2 text-left text-xs hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-900/40 dark:hover:bg-gray-900"
          >
            <div>
              <div className="font-medium text-gray-900 dark:text-gray-100">{t.title}</div>
              <div className="text-[11px] text-gray-500">{t.category}</div>
            </div>
            <span className="text-[11px] text-gray-500">{t.status}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TicketList;
