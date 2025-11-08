import React from 'react';
import { MUSIC_PLAYLISTS } from '../constants';
import CloseIcon from './icons/CloseIcon';

interface MusicPlayerProps {
  selectedPlaylistId: string | null;
  onPlaylistSelect: (playlistId: string | null) => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ selectedPlaylistId, onPlaylistSelect }) => {
  return (
    <div className="mt-8 md:mt-12 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-rose-900">Music for Your Mood</h2>
        <p className="mt-2 md:mt-4 text-md md:text-lg text-rose-700">
          Choose a playlist to help you focus, relax, or feel uplifted.
        </p>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6">
        {MUSIC_PLAYLISTS.map((playlist) => (
          <button
            key={playlist.id}
            onClick={() => onPlaylistSelect(playlist.playlistId)}
            className="group text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2"
          >
            <div className="flex items-center justify-center bg-rose-100 rounded-full w-14 h-14 mb-3 mx-auto group-hover:bg-rose-200 transition-colors">
              <span className="text-3xl">{playlist.emoji}</span>
            </div>
            <h3 className="text-md font-semibold text-rose-900">{playlist.title}</h3>
          </button>
        ))}
      </div>

      {selectedPlaylistId && (
        <div className="mt-8 relative animate-fade-in">
          <button
            onClick={() => onPlaylistSelect(null)}
            className="absolute -top-3 -right-3 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 text-gray-600 focus:outline-none focus:ring-2 focus:ring-rose-500"
            aria-label="Close music player"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
          <div className="aspect-w-16 aspect-h-9 rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <iframe
              src={`https://www.youtube.com/embed/videoseries?list=${selectedPlaylistId}`}
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      )}
       <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fade-in 0.5s forwards cubic-bezier(0.16, 1, 0.3, 1); }
        .aspect-w-16 { position: relative; padding-bottom: 56.25%; }
        .aspect-h-9 { }
        .aspect-w-16 > iframe {
          position: absolute;
          width: 100%;
          height: 100%;
          top: 0;
          left: 0;
        }
      `}</style>
    </div>
  );
};

export default MusicPlayer;
