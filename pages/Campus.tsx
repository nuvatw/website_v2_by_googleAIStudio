import React from 'react';
import { GraduationCap, Heart, Users } from 'lucide-react';

export const Campus: React.FC = () => {
  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center bg-gray-100 overflow-hidden">
        <img src="https://picsum.photos/1920/800?random=50" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="Campus" />
        <div className="relative z-10 text-center px-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">Nuva 校園大使計畫</h1>
          <p className="text-xl text-gray-700 mb-8">在 AI 時代，培養屬於你的品味與判斷力。</p>
          <button className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-bold shadow-lg transition-transform hover:-translate-y-1">
            我想參與校園計畫
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row justify-around text-center gap-8">
           <div>
             <div className="text-4xl font-bold text-primary mb-2">100+</div>
             <div className="text-gray-500">每年參與大學生</div>
           </div>
           <div>
             <div className="text-4xl font-bold text-primary mb-2">20+</div>
             <div className="text-gray-500">合作大專院校</div>
           </div>
           <div>
             <div className="text-4xl font-bold text-primary mb-2">50+</div>
             <div className="text-gray-500">實作專案產出</div>
           </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4">
           <h2 className="text-3xl font-bold text-center mb-16">你可以獲得什麼？</h2>
           <div className="grid md:grid-cols-3 gap-8">
             <div className="bg-white p-8 rounded-2xl shadow-sm">
               <GraduationCap className="text-primary mb-4" size={32} />
               <h3 className="text-xl font-bold mb-4">免費學習資源</h3>
               <p className="text-gray-500">計畫期間內，免費存取 Nuva 全站線上課程，掌握最新工具。</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm">
               <Users className="text-primary mb-4" size={32} />
               <h3 className="text-xl font-bold mb-4">跨校同儕社群</h3>
               <p className="text-gray-500">認識來自不同科系、對 AI 充滿熱情的夥伴，共同交流成長。</p>
             </div>
             <div className="bg-white p-8 rounded-2xl shadow-sm">
               <Heart className="text-primary mb-4" size={32} />
               <h3 className="text-xl font-bold mb-4">實作與實習機會</h3>
               <p className="text-gray-500">參與真實專案實作，表現優異者更有機會獲得 Nuva 實習面試資格。</p>
             </div>
           </div>
        </div>
      </section>

      {/* Application Info */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8">申請時程</h2>
          <div className="space-y-4 text-left bg-gray-50 p-8 rounded-2xl mb-8">
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="font-bold text-gray-700">第一階段書審</span>
              <span className="text-gray-500">2025/08/01 - 08/31</span>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-2">
              <span className="font-bold text-gray-700">第二階段面試</span>
              <span className="text-gray-500">2025/09/05 - 09/10</span>
            </div>
            <div className="flex justify-between">
              <span className="font-bold text-primary">正式公佈</span>
              <span className="text-gray-500">2025/09/15</span>
            </div>
          </div>
          <button className="w-full md:w-auto bg-gray-800 hover:bg-black text-white px-8 py-3 rounded-full font-bold transition-colors">
            立即填寫申請表 (Coming Soon)
          </button>
        </div>
      </section>
    </div>
  );
};