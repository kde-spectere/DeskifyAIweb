import React from 'react';
import { DeskifyChatbot } from './DeskifyChatbot';

export const DeskifyChatbotPage: React.FC = () => {
  return (
    <div className="space-y-3">
      <h2 className="text-base font-semibold text-gray-900 dark:text-gray-100">Deskify Chatbot</h2>
      <DeskifyChatbot />
    </div>
  );
};

export default DeskifyChatbotPage;
