import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Play, ArrowRight, Camera, Building2, GraduationCap, Laptop } from 'lucide-react';
import { Plus, Minus } from 'lucide-react';

// FAQ Data
const faqs = [
  { q: "我們如何協助企業進行內部 AI 培訓？", a: "我們提供客製化的企業內訓方案，從基礎素養到進階應用工作坊，請參考企業服務頁面。" },
  { q: "線上課程可以無限次觀看嗎？", a: "是的，訂閱期間內所有課程皆可無限次觀看。單堂購買則是永久觀看該堂課程。" },
  { q: "校園計畫適合什麼科系的學生？", a: "不限科系！我們相信 AI 素養是跨領域的必備能力。" },
  { q: "忘記密碼該如何處理？", a: "請使用 Google 帳號直接登入，若有 Google 帳號問題請洽詢 Google 客服。" },
];

export const Home: React.FC = () => {
  const { isLoggedIn, openLoginModal } = useAuth();
  const navigate = useNavigate();
  const [formStatus, setFormStatus] = useState<'idle' | 'success'>('idle');

  const handleProtectedAction = (path: string) => {
    if (isLoggedIn) {
      navigate(path);
    } else {
      openLoginModal();
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('success');
    setTimeout(() => setFormStatus('idle'), 3000);
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section - Full Screen, No Text, No Buttons */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gray-900">
          <img 
            src="https://picsum.photos/1920/1080?random=1" 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
        
        {/* Replace Icon Hint */}
        <div className="absolute top-4 right-4 bg-white/20 p-2 rounded text-white text-xs flex items-center gap-2 backdrop-blur-sm z-20">
          <Camera size={14} /> 圖片可替換
        </div>
      </section>

      {/* 2. Founder Video Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-8 tracking-wide">來自創辦人的一段話</h2>
          <div className="relative aspect-video bg-gray-100 rounded-2xl overflow-hidden shadow-sm group cursor-pointer">
            <img src="https://picsum.photos/1280/720?random=2" alt="Video Placeholder" className="w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
              <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center pl-1 shadow-xl transform group-hover:scale-110 transition-transform">
                <Play className="text-primary fill-current" size={24} />
              </div>
            </div>
          </div>
          <p className="mt-6 text-gray-500 text-sm">nuva 創辦人分享品牌願景與未來展望</p>
        </div>
      </section>

      {/* 3. Three Pillars */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">我們正在專心做的三件事</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <PillarCard 
              icon={<Building2 size={32} className="text-primary" />}
              title="企業內訓"
              desc="協助團隊導入 AI 工作流，提升組織效率與創新動能。"
              link="/enterprise"
            />
            <PillarCard 
              icon={<Laptop size={32} className="text-primary" />}
              title="線上學習"
              desc="隨時隨地學習最新的 AI 工具與思維模型。"
              link="/online-learning"
              isProtected
              onProtectedClick={() => handleProtectedAction('/online-learning')}
            />
            <PillarCard 
              icon={<GraduationCap size={32} className="text-primary" />}
              title="校園計畫"
              desc="賦能下一代，在大學時期就掌握未來的關鍵能力。"
              link="/campus"
            />
          </div>
        </div>
      </section>

      {/* 4. Brands & Media - Infinite Scroll */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-full">
          <div className="mb-16">
            <h3 className="text-center text-gray-400 text-sm font-semibold tracking-widest uppercase mb-12">Trusted by Brands</h3>
            
            <div className="relative flex overflow-hidden group">
              <div className="flex animate-infinite-scroll space-x-12 whitespace-nowrap px-6">
                {/* First set of logos */}
                {[...Array(8)].map((_, i) => (
                   <div key={`a-${i}`} className="h-16 w-40 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center text-gray-400 font-bold text-sm hover:bg-gray-200 transition-colors">
                     Brand {i+1}
                   </div>
                ))}
                {/* Second set of logos for loop */}
                {[...Array(8)].map((_, i) => (
                   <div key={`b-${i}`} className="h-16 w-40 bg-gray-100 rounded flex-shrink-0 flex items-center justify-center text-gray-400 font-bold text-sm hover:bg-gray-200 transition-colors">
                     Brand {i+1}
                   </div>
                ))}
              </div>
            </div>

          </div>

          <div className="border-t border-gray-100 pt-16 max-w-7xl mx-auto px-4">
            <h3 className="text-center text-gray-400 text-sm font-semibold tracking-widest uppercase mb-8">Featured In</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="text-center group cursor-pointer" onClick={() => window.open('#', '_blank')}>
                  <div className="h-16 bg-gray-50 rounded-lg flex items-center justify-center mb-3 group-hover:bg-gray-100 transition-colors">
                    <span className="text-gray-400 font-bold">MEDIA {i+1}</span>
                  </div>
                  <p className="text-xs text-primary font-medium">專訪報導 &rarr;</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA Section */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">開始你的線上學習之旅</h3>
            <p className="text-gray-500 mb-8 flex-grow">探索超過 50+ 堂精選 AI 課程，隨時隨地觀看，建立屬於你的知識體系。</p>
            <button 
              onClick={() => handleProtectedAction('/online-learning')}
              className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all"
            >
              前往課程列表 <ArrowRight size={20} />
            </button>
          </div>
          
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100 flex flex-col items-start hover:shadow-md transition-shadow">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">參與實體活動與工作坊</h3>
            <p className="text-gray-500 mb-8 flex-grow">與專家面對面交流，參與實作工作坊，拓展你的人脈網絡。</p>
            <button 
              onClick={() => handleProtectedAction('/events')}
              className="text-primary font-bold flex items-center gap-2 hover:gap-3 transition-all"
            >
              查看近期活動 <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">常見問題</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} question={faq.q} answer={faq.a} />
            ))}
          </div>
          <div className="text-center mt-12">
            <button onClick={() => navigate('/faq')} className="text-primary font-medium hover:underline">
              查看更多問題
            </button>
          </div>
        </div>
      </section>

      {/* 7. Contact Form */}
      <section className="py-24 bg-primary/5">
        <div className="max-w-xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">和我們聊一下</h2>
            <p className="text-gray-500">無論是企業合作、校園計畫或其他想法，都歡迎告訴我們。</p>
          </div>

          {formStatus === 'success' ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl text-center animate-fade-in-up">
              <h4 className="font-bold text-lg mb-2">訊息已送出！</h4>
              <p>感謝您的聯繫，我們會盡快回覆您。</p>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-6 bg-white p-8 rounded-2xl shadow-sm">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                <input required type="text" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="您的姓名" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input required type="email" className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="hello@meetnuva.com" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">身份</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors bg-white">
                    <option>企業</option>
                    <option>學校</option>
                    <option>個人</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">主題</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors bg-white">
                    <option>企業內訓</option>
                    <option>校園合作</option>
                    <option>媒體</option>
                    <option>其他</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">訊息內容</label>
                <textarea required rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors" placeholder="請告訴我們您的想法..."></textarea>
              </div>
              <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20">
                送出訊息
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

// Helper Components
const PillarCard = ({ icon, title, desc, link, isProtected, onProtectedClick }: any) => {
  const navigate = useNavigate();
  const handleClick = () => {
    if (isProtected && onProtectedClick) {
      onProtectedClick();
    } else {
      navigate(link);
    }
  };

  return (
    <div onClick={handleClick} className="bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-lg transition-all cursor-pointer group hover:-translate-y-1">
      <div className="bg-primary/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-6">{desc}</p>
      <div className="flex items-center text-primary font-medium text-sm group-hover:translate-x-2 transition-transform">
        了解更多 <ArrowRight size={16} className="ml-1" />
      </div>
    </div>
  );
};

const AccordionItem: React.FC<{ question: string, answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors"
      >
        <span className="font-medium text-gray-800">{question}</span>
        {isOpen ? <Minus size={20} className="text-primary flex-shrink-0" /> : <Plus size={20} className="text-gray-400 flex-shrink-0" />}
      </button>
      {isOpen && (
        <div className="p-5 pt-0 text-gray-500 text-sm leading-relaxed border-t border-gray-100">
          {answer}
        </div>
      )}
    </div>
  );
};