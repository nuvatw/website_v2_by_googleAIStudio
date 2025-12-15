import React from 'react';
import { ArrowRight, CheckCircle, Users, TrendingUp, Zap } from 'lucide-react';

export const Enterprise: React.FC = () => {
  return (
    <div className="pt-16 min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gray-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">為企業打造 AI 賦能團隊</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
            不僅僅是工具教學，更協助組織建立 AI 協作文化與工作流程優化。
          </p>
          <button onClick={() => document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'})} className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-bold transition-colors">
            企業合作洽談
          </button>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-24 max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
           <div className="text-center">
             <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
               <Users size={32} />
             </div>
             <h3 className="text-xl font-bold mb-4">全公司 AI 素養提升</h3>
             <p className="text-gray-500">從高階主管到基層員工，建立共同的 AI 認知與語言，減少導入阻力。</p>
           </div>
           <div className="text-center">
             <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
               <TrendingUp size={32} />
             </div>
             <h3 className="text-xl font-bold mb-4">特定部門流程優化</h3>
             <p className="text-gray-500">針對行銷、設計、行政等部門，客製化 AI 工具導入流程，實際提升產能。</p>
           </div>
           <div className="text-center">
             <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
               <Zap size={32} />
             </div>
             <h3 className="text-xl font-bold mb-4">實戰工作坊</h3>
             <p className="text-gray-500">不講空泛理論，透過實際案例演練（Hand-on Workshop），讓員工帶回即戰力。</p>
           </div>
        </div>
      </section>

      {/* Cases */}
      <section className="bg-stone-50 py-24">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-16">合作案例</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                  <div>
                    <h4 className="font-bold">知名科技公司 Case {i}</h4>
                    <p className="text-sm text-gray-500">導入 Midjourney 設計流程</p>
                  </div>
                </div>
                <p className="text-gray-600">協助設計團隊導入 AI 生成工具，將素材產製時間縮短 60%，並透過工作坊建立內部風格資料庫。</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Area */}
      <div id="contact" className="py-24 bg-white">
        <div className="max-w-xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">準備好升級您的團隊了嗎？</h2>
          <p className="text-gray-500 mb-8">請填寫下方表單，或是前往首頁聯繫我們。</p>
          <a href="/" className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
            前往首頁聯絡表單 <ArrowRight size={20} />
          </a>
        </div>
      </div>
    </div>
  );
};