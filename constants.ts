import type { Topic, MusicPlaylist } from './types';

export const TOPICS: Topic[] = [
  {
    id: 'time_management',
    title: 'Time Management',
    description: 'Smart strategies to conquer your to-do list.',
    emoji: '⏰',
    count: 50,
  },
  {
    id: 'stress_reduction',
    title: 'Stress Reduction',
    description: 'Find calm in the chaos of daily life.',
    emoji: '🧘‍♀️',
    count: 50,
  },
  {
    id: 'equitable_chores',
    title: 'Sharing the Load',
    description: 'Encouraging teamwork in household tasks.',
    emoji: '🤝',
    count: 50,
  },
  {
    id: 'self_care',
    title: 'Self-Care',
    description: 'Prioritizing your well-being, guilt-free.',
    emoji: '💖',
    count: 100,
  },
];

export const MUSIC_PLAYLISTS: MusicPlaylist[] = [
  {
    id: 'focus',
    title: 'Focus',
    emoji: '🎧',
    playlistId: 'PL_E0w4-h8p7f-Def2n3d3-cfi0h4z7iA_',
  },
  {
    id: 'relax',
    title: 'Relax',
    emoji: '😌',
    playlistId: 'PL3-s5nJ9vpcv8e_207K7s6pT-GBCgW6Yd',
  },
  {
    id: 'uplifting',
    title: 'Uplifting',
    emoji: '💃',
    playlistId: 'PLhsz823a2I-aXSh0i9xMUrGSAwY9l4a8t',
  },
  {
    id: 'calm',
    title: 'Calm',
    emoji: '🕊️',
    playlistId: 'PLw-VjHDlSEeA-sQ31fr-vLde9_i5F5O6g',
  },
];