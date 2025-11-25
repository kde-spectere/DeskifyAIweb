import React, { useState } from 'react';
import type { Ticket } from '../App';

interface TicketFormProps {
  onSubmit: (ticket: Omit<Ticket, 'id' | 'status' | 'submittedAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

export const TicketForm: React.FC<TicketFormProps> = ({ onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('IT Support');
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [submittedBy, setSubmittedBy] = useState('');

  const handleSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSubmit({
      title,
      description,
      category,
      priority,
      submittedBy: submittedBy || 'Anonymous',
      assignedTo: undefined,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 text-sm dark:border-gray-800 dark:bg-gray-900/60">
      <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Submit Ticket</h2>
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="h-24 w-full resize-none rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-400 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
        placeholder="Your name"
        value={submittedBy}
        onChange={(e) => setSubmittedBy(e.target.value)}
      />
      <div className="flex flex-wrap gap-3 text-xs">
        <label className="flex items-center gap-2">
          <span>Category</span>
          <select
            className="rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option>IT Support</option>
            <option>Facilities</option>
            <option>Library</option>
          </select>
        </label>
        <label className="flex items-center gap-2">
          <span>Priority</span>
          <select
            className="rounded-md border border-gray-300 px-2 py-1 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-100"
            value={priority}
            onChange={(e) => setPriority(e.target.value as any)}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </label>
      </div>
      <div className="flex justify-end gap-2 text-xs">
        <button type="button" onClick={onCancel} className="rounded-md border border-gray-300 px-3 py-1 dark:border-gray-700">
          Cancel
        </button>
        <button type="submit" className="rounded-md bg-emerald-500 px-3 py-1 font-medium text-white hover:bg-emerald-600">
          Submit
        </button>
      </div>
    </form>
  );
};

export default TicketForm;
