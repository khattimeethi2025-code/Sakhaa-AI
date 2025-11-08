import React, { useState, useCallback, useRef } from 'react';
import Header from './components/Header';
import TopicSelector from './components/TopicSelector';
import ContentDisplay from './components/ContentDisplay';
import MusicPlayer from './components/MusicPlayer';
import ChatButton from './components/ChatButton';
import ChatModal from './components/ChatModal';
import Toast from './components/Toast';
import { generateTopicContentList, createChatSession } from './services/geminiService';
import type { Topic, ContentPiece, ChatMessage } from './types';
import type { Chat } from '@google/genai';
import { TOPICS } from './constants';

type ContentCache = {
  [key: string]: ContentPiece[];
};

type LastIndexCache = {
  [key: string]: number | null;
}

const App: React.FC = () => {
  // State for content generation
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [generatedContent, setGeneratedContent] = useState<string>('');
  const [isContentLoading, setIsContentLoading] = useState<boolean>(false);
  const [contentError, setContentError] = useState<string | null>(null);
  const [contentCache, setContentCache] = useState<ContentCache>({});
  const [lastIndices, setLastIndices] = useState<LastIndexCache>({});

  // State for chat
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);
  const chatInstanceRef = useRef<Chat | null>(null);
  
  // State for music
  const [selectedPlaylist, setSelectedPlaylist] = useState<string | null>(null);

  // State for toast
  const [toastMessage, setToastMessage] = useState<string>('');


  const handleGenerateContent = useCallback(async (topic: Topic) => {
    setSelectedTopic(topic);
    setContentError(null);
    setGeneratedContent('');

    const cachedContent = contentCache[topic.id];

    if (cachedContent && cachedContent.length > 0) {
      let randomIndex = Math.floor(Math.random() * cachedContent.length);
      const lastIndex = lastIndices[topic.id];

      if (cachedContent.length > 1 && randomIndex === lastIndex) {
        randomIndex = (randomIndex + 1) % cachedContent.length;
      }
      
      setLastIndices(prev => ({ ...prev, [topic.id]: randomIndex }));
      
      const randomItem = cachedContent[randomIndex];
      const content = `**${randomItem.title}**\n\n${randomItem.description}`;
      setGeneratedContent(content);
      return;
    }

    setIsContentLoading(true);
    try {
      const contentList = await generateTopicContentList(topic);
      setContentCache(prev => ({ ...prev, [topic.id]: contentList }));
      
      const randomIndex = Math.floor(Math.random() * contentList.length);
      setLastIndices(prev => ({ ...prev, [topic.id]: randomIndex }));

      const randomItem = contentList[randomIndex];
      const content = `**${randomItem.title}**\n\n${randomItem.description}`;
      setGeneratedContent(content);

    } catch (err) {
      setContentError(`Sorry, something went wrong while fetching ideas for "${topic.title}". Please try again.`);
      console.error(err);
    } finally {
      setIsContentLoading(false);
    }
  }, [contentCache, lastIndices]);
  
  const handleSendMessage = async (message: string) => {
    if (!message.trim()) return;
    
    const newUserMessage: ChatMessage = { role: 'user', text: message };
    setChatMessages(prev => [...prev, newUserMessage]);
    setIsChatLoading(true);

    try {
      if (!chatInstanceRef.current) {
        chatInstanceRef.current = createChatSession();
      }
      
      const responseStream = await chatInstanceRef.current.sendMessageStream({ message });

      let currentModelMessage = '';
      setChatMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of responseStream) {
        const chunkText = chunk.text;
        currentModelMessage += chunkText;
        setChatMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: 'model', text: currentModelMessage };
          return newMessages;
        });
      }

    } catch (err) {
      console.error("Chat error:", err);
      const errorMessage: ChatMessage = {
        role: 'model',
        text: "I'm sorry, but I'm having a little trouble connecting right now. Please try again in a moment."
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handlePlaylistSelect = (playlistId: string | null) => {
    setSelectedPlaylist(playlistId);
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const handleShare = async () => {
    const shareData = {
      title: 'Sakhaa AI',
      text: 'Check out Sakhaa AI - your personal friend for balancing career and home life.',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Link copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy:', err);
        showToast('Failed to copy link.');
      }
    }
  };

  return (
    <div className="min-h-screen bg-rose-50 text-gray-800">
      <Header onShare={handleShare} />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-rose-900">Find Your Balance, Find Your Voice</h2>
          <p className="mt-2 md:mt-4 text-md md:text-lg text-rose-700">
            Select a theme below to generate supportive and practical content tailored for you.
          </p>
        </div>

        <TopicSelector 
          topics={TOPICS}
          onTopicSelect={handleGenerateContent}
          isLoading={isContentLoading}
        />
        
        <MusicPlayer
          selectedPlaylistId={selectedPlaylist}
          onPlaylistSelect={handlePlaylistSelect}
        />

        <ContentDisplay
          content={generatedContent}
          isLoading={isContentLoading}
          error={contentError}
          topic={selectedTopic}
        />
      </main>
      
      <ChatButton onClick={() => setIsChatOpen(true)} />
      
      <ChatModal
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        messages={chatMessages}
        onSendMessage={handleSendMessage}
        isLoading={isChatLoading}
      />
      
      <Toast message={toastMessage} />
    </div>
  );
};

export default App;