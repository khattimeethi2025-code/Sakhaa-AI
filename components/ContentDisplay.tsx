
import React, { useState, useEffect } from 'react';
import CopyIcon from './icons/CopyIcon';
import CheckIcon from './icons/CheckIcon';
import type { Topic } from '../types';

interface ContentDisplayProps {
  content: string;
  isLoading: boolean;
  error: string | null;
  topic: Topic | null;
}

// A simple markdown to HTML converter
const MarkdownRenderer: React.FC<{ text: string }> = ({ text }) => {
  const formatText = (inputText: string) => {
    return inputText
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') // Bold
      .replace(/\*(.*?)\*/g, '<em>$1</em>') // Italics
      .split('\n')
      .map(line => line.trim())
      .filter(line => line)
      .map((line, index) => {
        if (line.startsWith('- ') || line.startsWith('* ')) {
          return `<li key=${index} class="ml-5 list-disc">${line.substring(2)}</li>`;
        }
        return `<p key=${index} class="mb-4">${line}</p>`;
      })
      .join('')
      .replace(/<\/li><li/g, '</li><li'); // Fix for list items running together
  };

  return <div dangerouslySetInnerHTML={{ __html: formatText(text) }} />;
};


const ContentDisplay: React.FC<ContentDisplayProps> = ({ content, isLoading, error, topic }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (content) {
      setIsCopied(false);
    }
  }, [content]);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const renderSkeleton = () => (
    <div className="space-y-4 animate-pulse">
      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
      <div className="h-4 bg-gray-200 rounded w-5/6"></div>
      <div className="h-4 bg-gray-200 rounded w-full"></div>
    </div>
  );
  
  if (!isLoading && !content && !error) {
    return null; // Don't show anything initially
  }

  return (
    <div className="mt-8 md:mt-12">
      <div className="relative bg-white rounded-xl shadow-lg p-6 md:p-8 min-h-[200px] border border-gray-200">
        {isLoading && renderSkeleton()}
        
        {error && (
          <div className="text-center text-red-600 flex flex-col items-center justify-center h-full">
            <span className="text-4xl mb-2">😞</span>
            <p className="font-semibold">Oh no! Something went wrong.</p>
            <p>{error}</p>
          </div>
        )}

        {!isLoading && content && (
          <>
            <button
              onClick={handleCopy}
              className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors text-gray-600 focus:outline-none focus:ring-2 focus:ring-rose-500"
              aria-label="Copy content"
            >
              {isCopied ? <CheckIcon className="w-5 h-5 text-green-600" /> : <CopyIcon className="w-5 h-5" />}
            </button>
            <div className="prose prose-rose max-w-none text-gray-700">
              <MarkdownRenderer text={content} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ContentDisplay;
