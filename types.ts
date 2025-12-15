export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  level: number;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  status: '已領取' | '等待寄送' | '寄送中' | '未解鎖';
  description: string;
  category: 'course' | 'special';
}

export interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  isBadgeModalOpen: boolean;
  openBadgeModal: () => void;
  closeBadgeModal: () => void;
  badges: Badge[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  difficulty: '簡單' | '普通' | '困難';
  duration: string;
}

export interface Chapter {
  id: string;
  title: string;
  duration: string;
  isLocked: boolean;
}

export interface Event {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string;
  location: string;
  type: 'official' | 'invited'; // official (#2977ba), invited (#F5C27A)
  description: string;
  thumbnail: string;
}