
import React from 'react';
import type { Topic } from '../types';

interface TopicSelectorProps {
  topics: Topic[];
  onTopicSelect: (topic: Topic) => void;
  isLoading: boolean;
}

const TopicSelector: React.FC<TopicSelectorProps> = ({ topics, onTopicSelect, isLoading }) => {
  return (
    <div className="mt-8 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {topics.map((topic) => (
        <button
          key={topic.id}
          onClick={() => onTopicSelect(topic)}
          disabled={isLoading}
          className="group text-left p-6 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          <div className="flex items-center justify-center bg-rose-100 rounded-full w-14 h-14 mb-4 group-hover:bg-rose-200 transition-colors">
            <span className="text-3xl">{topic.emoji}</span>
          </div>
          <h3 className="text-lg font-semibold text-rose-900">{topic.title}</h3>
          <p className="mt-1 text-sm text-gray-600">{topic.description}</p>
        </button>
      ))}
    </div>
  );
};

export default TopicSelector;
