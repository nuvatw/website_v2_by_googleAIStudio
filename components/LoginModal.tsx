import React from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const LoginModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, login } = useAuth();

  if (!isLoginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden relative animate-fade-in-up">
        {/* Close Button */}
        <button
          onClick={closeLoginModal}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">歡迎來到 Nuva</h2>
          <p className="text-gray-500 mb-8">登入以解鎖完整學習體驗與活動報名</p>

          <button
            onClick={login}
            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium py-3 px-4 rounded-xl transition-all shadow-sm group"
          >
            <img 
              src="https://www.google.com/favicon.ico" 
              alt="Google" 
              className="w-5 h-5 opacity-80 group-hover:opacity-100" 
            />
            使用 Google 登入
          </button>

          <p className="mt-6 text-xs text-gray-400">
            本網站目前採用 Google 登入機制，點擊即代表您同意我們的服務條款與隱私權政策。
          </p>
        </div>
      </div>
    </div>
  );
};