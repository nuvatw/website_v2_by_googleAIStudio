import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Lock, FileText, Award, MessageSquare } from 'lucide-react';
import { Chapter } from '../types';
import { PaymentModal } from '../components/PaymentModal';

const chapters: Chapter[] = [
  { id: '1-1', title: '課程簡介與工具準備', duration: '15:00', isLocked: false },
  { id: '1-2', title: '介面導覽與基礎設定', duration: '20:30', isLocked: false },
  { id: '1-3', title: '你的第一個 Prompt', duration: '25:00', isLocked: false },
  { id: '2-1', title: '進階參數詳解 (上)', duration: '45:00', isLocked: true },
  { id: '2-2', title: '進階參數詳解 (下)', duration: '40:00', isLocked: true },
  { id: '3-1', title: '風格化技巧與權重', duration: '35:00', isLocked: true },
  { id: '3-2', title: '商業應用案例實戰', duration: '50:00', isLocked: true },
];

export const CourseDetail: React.FC = () => {
  const { id } = useParams();
  const [currentChapter, setCurrentChapter] = useState(chapters[0]);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  const handleChapterClick = (chapter: Chapter) => {
    if (chapter.isLocked) {
      setIsPaymentModalOpen(true);
    } else {
      setCurrentChapter(chapter);
    }
  };

  return (
    <div className="pt-16 min-h-screen bg-stone-50">
      <PaymentModal isOpen={isPaymentModalOpen} onClose={() => setIsPaymentModalOpen(false)} />
      
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Left: Video Player Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-black aspect-video rounded-2xl overflow-hidden shadow-lg relative group">
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="text-white/50 text-sm">Now Playing: {currentChapter.title}</p>
              </div>
              {/* Fake Controls */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-800">
                <div className="w-1/3 h-full bg-primary"></div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-800 mb-2">Midjourney 視覺設計實戰</h1>
                <div className="flex gap-4 text-sm text-gray-500">
                   <span className="flex items-center gap-1"><FileText size={16} /> 共 7 章節</span>
                   <span className="flex items-center gap-1"><Award size={16} /> 完課證書</span>
                </div>
              </div>
              <button 
                onClick={() => window.open('#', '_blank')}
                className="bg-[#5865F2] hover:bg-[#4752C4] text-white px-6 py-3 rounded-xl font-medium shadow-md transition-colors flex items-center justify-center gap-2"
              >
                <MessageSquare size={18} />
                加入學員交流
              </button>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
              <h3 className="text-lg font-bold mb-4">課程介紹</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                本課程將帶領你從零開始，深入淺出地掌握當今最強大的 AI 繪圖工具 Midjourney。
                我們不只教指令，更教你背後的視覺生成邏輯與商業應用場景。
                <br /><br />
                這是一段示意文案。在這個課程中，你將學到如何精準控制光影、構圖與風格，並將產出的素材實際應用於網頁設計、社群貼文與提案簡報中。
              </p>

              <h3 className="text-lg font-bold mb-4">講師介紹</h3>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-gray-200 rounded-full overflow-hidden">
                   <img src="https://picsum.photos/100/100?random=88" alt="Instructor" />
                </div>
                <div>
                   <p className="font-bold text-gray-800">Alex Chen</p>
                   <p className="text-sm text-gray-500">Nuva 資深 AI 設計顧問 / 前 4A 廣告公司創意總監</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Chapter List */}
          <div className="lg:col-span-1">
             <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden sticky top-24">
               <div className="p-4 border-b border-gray-100 bg-gray-50">
                 <h3 className="font-bold text-gray-800">課程章節</h3>
               </div>
               <div className="max-h-[600px] overflow-y-auto">
                 {chapters.map((chapter) => (
                   <button
                     key={chapter.id}
                     onClick={() => handleChapterClick(chapter)}
                     className={`w-full text-left p-4 border-b border-gray-50 flex items-center justify-between hover:bg-gray-50 transition-colors ${
                       currentChapter.id === chapter.id ? 'bg-primary/5 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'
                     }`}
                   >
                     <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 text-xs text-gray-500 font-mono">
                         {chapter.id.split('-')[1]}
                       </div>
                       <div>
                         <p className={`text-sm font-medium ${currentChapter.id === chapter.id ? 'text-primary' : 'text-gray-700'}`}>
                           {chapter.title}
                         </p>
                         <p className="text-xs text-gray-400 mt-1">{chapter.duration}</p>
                       </div>
                     </div>
                     {chapter.isLocked ? (
                       <Lock size={16} className="text-gray-300" />
                     ) : (
                       <Play size={16} className={`text-gray-300 ${currentChapter.id === chapter.id ? 'text-primary fill-current' : ''}`} />
                     )}
                   </button>
                 ))}
               </div>
               <div className="p-4 bg-gray-50 text-center">
                 <p className="text-xs text-gray-400">完成進度 15%</p>
               </div>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};