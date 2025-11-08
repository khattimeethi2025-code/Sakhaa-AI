export interface Topic {
  id: string;
  title: string;
  description: string;
  emoji: string;
  count: number;
}

export interface ContentPiece {
  title: string;
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface MusicPlaylist {
  id: string;
  title: string;
  emoji: string;
  playlistId: string;
}