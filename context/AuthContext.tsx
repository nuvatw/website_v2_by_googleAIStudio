import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AuthContextType, User, Badge } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockBadges: Badge[] = [
  { id: 'b1', name: 'AI 探索者', icon: '🌟', status: '已領取', description: '完成首堂線上課程', category: 'course' },
  { id: 'b2', name: 'Midjourney 大師', icon: '🎨', status: '寄送中', description: '完成 MJ 系列課程並通過考核', category: 'course' },
  { id: 'b3', name: '提示詞工程師', icon: '⌨️', status: '等待寄送', description: '累積觀看時數超過 20 小時', category: 'course' },
  { id: 'b4', name: '社群領袖', icon: '👑', status: '未解鎖', description: '在討論區獲得 100 個讚', category: 'special' },
  { id: 'b5', name: '早期支持者', icon: '💎', status: '已領取', description: '在 2025 年前註冊的會員', category: 'special' },
  { id: 'b6', name: '活動達人', icon: '🎫', status: '未解鎖', description: '參加超過 3 場實體活動', category: 'special' },
];

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState(false);

  const login = () => {
    // Simulate API call
    setUser({
      id: 'u1',
      name: 'nuva User',
      email: 'hello@meetnuva.com',
      avatar: 'https://picsum.photos/100/100',
      level: 5,
    });
    setIsLoginModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  const openLoginModal = () => setIsLoginModalOpen(true);
  const closeLoginModal = () => setIsLoginModalOpen(false);
  
  const openBadgeModal = () => setIsBadgeModalOpen(true);
  const closeBadgeModal = () => setIsBadgeModalOpen(false);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        login,
        logout,
        isLoginModalOpen,
        openLoginModal,
        closeLoginModal,
        isBadgeModalOpen,
        openBadgeModal,
        closeBadgeModal,
        badges: mockBadges,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};