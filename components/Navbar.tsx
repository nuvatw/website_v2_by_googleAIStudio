import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, Award } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { isLoggedIn, openLoginModal, logout, user, openBadgeModal } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: '線上學習', path: '/online-learning', protected: true },
    { label: '實體活動', path: '/events', protected: true },
  ];

  const handleNavClick = (path: string, isProtected?: boolean) => {
    if (isProtected && !isLoggedIn) {
      openLoginModal();
    } else {
      navigate(path);
    }
  };

  const isActive = (path: string) => location.pathname === path;

  // Determine styles based on state
  const isTransparent = isHome && !isScrolled;
  const navBgClass = isTransparent ? 'bg-transparent border-transparent' : 'bg-white/95 backdrop-blur-md border-gray-100 shadow-sm';
  const textClass = isTransparent ? 'text-white' : 'text-gray-500';
  const hoverTextClass = isTransparent ? 'hover:text-white/80' : 'hover:text-primary';
  const logoClass = isTransparent ? 'text-white' : 'text-primary';
  const buttonClass = isTransparent ? 'bg-white text-primary hover:bg-gray-100' : 'bg-primary hover:bg-primary-hover text-white';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 h-16 transition-all duration-300 ${navBgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        
        {/* Logo - Lowercase */}
        <Link to="/" className={`text-2xl font-bold tracking-tight font-sans transition-colors ${logoClass}`}>
          nuva
        </Link>

        {/* Desktop Nav */}
        <div className="flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.path, item.protected)}
              className={`text-sm font-medium transition-colors ${hoverTextClass} ${
                isActive(item.path) && !isTransparent ? 'text-primary' : textClass
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-4">
          <div className={`relative group cursor-pointer p-2 rounded-full transition-colors hidden md:block ${isTransparent ? 'hover:bg-white/10' : 'hover:bg-gray-100'}`}>
            <Globe size={20} className={textClass} />
            <div className="absolute right-0 top-full mt-2 w-32 bg-gray-800 text-white text-xs rounded py-1 px-2 opacity-0 group-hover:opacity-100 transition-opacity text-center">
              目前為繁體中文
            </div>
          </div>

          {isLoggedIn && user ? (
            <div className="flex items-center gap-4">
               {/* Badge & Level */}
               <button 
                 onClick={openBadgeModal}
                 className={`flex items-center gap-2 px-3 py-1 rounded-full transition-colors ${isTransparent ? 'bg-white/20 hover:bg-white/30 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-700'}`}
               >
                 <Award size={16} />
                 <span className="text-xs font-bold">Lv. {user.level}</span>
               </button>

               <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-white shadow-sm">
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                </div>
                <button 
                  onClick={logout}
                  className={`text-sm ${textClass} ${hoverTextClass}`}
                >
                  登出
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={openLoginModal}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-md ${buttonClass}`}
            >
              登入 / 註冊
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};