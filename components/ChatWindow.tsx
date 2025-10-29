// Create the ChatWindow.tsx component.
import React from 'react';
import { ChatCategory, type ChatMessage } from '../types';
import Message from './Message';
import TypingIndicator from './TypingIndicator';

interface ChatWindowProps {
  messages: ChatMessage[];
  isLoading: boolean;
  selectedCategory: ChatCategory;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ messages, isLoading, selectedCategory }) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 sm:p-6">
      <div className="flex flex-col space-y-6">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} selectedCategory={selectedCategory} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={scrollRef} />
      </div>
    </div>
  );
};

export default ChatWindow;