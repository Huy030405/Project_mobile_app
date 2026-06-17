export type Difficulty = 'easy' | 'medium' | 'hard';

export interface Task {
  id: string;
  name: string;
  difficulty: Difficulty;
  expReward: number;
  goldReward: number;
  time?: string;
  isCompleted: boolean;
  notes?: string;
  recurrence?: 'daily' | 'weekly' | 'monthly' | 'none';
  repeatDays?: number[]; // 0 for CN, 1 for T2, etc.
  dateCreated: string; // YYYY-MM-DD
}

export interface UserProfile {
  level: number;
  exp: number;
  expNeeded: number;
  gold: number;
  avatar: string;
  title: string;
  darkThemeBought: boolean;
  dragonAvatarBought: boolean;
  doubleExpActive: boolean;
  doubleExpUntil?: string; // ISO string
}

export interface RankEntry {
  rank: number;
  name: string;
  level: number;
  exp: string;
  avatar: string;
  isSelf?: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  hint: string;
  iconName: string; // lucide icon name representation
  isUnlocked: boolean;
  colorClass: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isUnlockedOrBought: boolean;
}
