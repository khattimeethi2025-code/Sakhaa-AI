import React from 'react';
import ChatIcon from './icons/ChatIcon';

interface ChatButtonProps {
  onClick: () => void;
}

const ChatButton: React.FC<ChatButtonProps> = ({ onClick }) => {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-rose-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:bg-rose-700 transition-all duration-300 ease-in-out transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-rose-300"
      aria-label="Open chat"
    >
      <ChatIcon className="w-8 h-8" />
    </button>
  );
};

export default ChatButton;
