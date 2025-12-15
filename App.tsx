import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { BadgeModal } from './components/BadgeModal';
import { RequireAuth } from './components/RequireAuth';

import { Home } from './pages/Home';
import { OnlineLearning } from './pages/OnlineLearning';
import { CourseDetail } from './pages/CourseDetail';
import { Events } from './pages/Events';
import { Enterprise } from './pages/Enterprise';
import { Campus } from './pages/Campus';

// ScrollToTop Helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Simple FAQ Page Component (Placeholder for routing structure)
const FAQPage = () => (
  <div className="pt-24 pb-24 max-w-3xl mx-auto px-4 min-h-screen">
    <h1 className="text-3xl font-bold mb-8 text-center">常見問題</h1>
    <div className="space-y-8">
      {['帳號與登入', '線上課程與訂閱', '企業合作', '校園計畫'].map(category => (
        <div key={category}>
          <h2 className="text-xl font-bold mb-4 text-primary">{category}</h2>
          <div className="space-y-4">
            {[1, 2].map(i => (
              <div key={i} className="border border-gray-200 p-4 rounded-lg bg-white">
                <h3 className="font-medium text-gray-800 mb-2">這是一個關於 {category} 的測試問題 {i}？</h3>
                <p className="text-gray-500 text-sm">這是 placeholder 回答內容。詳細的解答會在這裡顯示。</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </div>
);

// Event Detail Placeholder
const EventDetailPage = () => (
    <div className="pt-24 pb-24 max-w-4xl mx-auto px-4 min-h-screen">
        <h1 className="text-3xl font-bold mb-4">活動詳情頁面 (Demo)</h1>
        <p className="text-gray-500 mb-8">這裡會顯示活動的詳細資訊、地圖與報名連結。</p>
        <div className="bg-white p-8 rounded-2xl border border-gray-100 h-64 flex items-center justify-center text-gray-400">
            Event Content Placeholder
        </div>
    </div>
);


const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <div className="font-sans antialiased text-gray-700 bg-stone-50 min-h-screen flex flex-col">
          <Navbar />
          <LoginModal />
          <BadgeModal />
          
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              
              {/* Protected Routes */}
              <Route 
                path="/online-learning" 
                element={
                  <RequireAuth>
                    <OnlineLearning />
                  </RequireAuth>
                } 
              />
              <Route 
                path="/courses/:id" 
                element={
                  <RequireAuth>
                    <CourseDetail />
                  </RequireAuth>
                } 
              />
              <Route 
                path="/events" 
                element={
                  <RequireAuth>
                    <Events />
                  </RequireAuth>
                } 
              />
              <Route 
                path="/events/:id" 
                element={
                  <RequireAuth>
                    <EventDetailPage />
                  </RequireAuth>
                } 
              />

              {/* Public Routes */}
              <Route path="/enterprise" element={<Enterprise />} />
              <Route path="/campus" element={<Campus />} />
              <Route path="/faq" element={<FAQPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;