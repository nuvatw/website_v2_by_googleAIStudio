import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Clock, BarChart } from 'lucide-react';
import { Course } from '../types';

// Mock Data
const courses: Course[] = [
  { id: '1', title: 'Midjourney 視覺設計實戰', description: '從零開始掌握 AI 繪圖工具，打造專業級商業素材。', thumbnail: 'https://picsum.photos/400/250?random=10', category: '初級', difficulty: '簡單', duration: '5h 30m' },
  { id: '2', title: 'ChatGPT 工作流優化術', description: '讓 AI 成為你的私人秘書，提升 10 倍工作效率。', thumbnail: 'https://picsum.photos/400/250?random=11', category: '中級', difficulty: '普通', duration: '4h 15m' },
  { id: '3', title: 'Python AI 數據分析入門', description: '不需要深厚程式底子，也能用 AI 跑出精準商業洞察。', thumbnail: 'https://picsum.photos/400/250?random=12', category: '高級', difficulty: '困難', duration: '8h 00m' },
  { id: '4', title: 'Stable Diffusion 進階控圖', description: '深入探討 ControlNet 與 LoRA，精準控制生成結果。', thumbnail: 'https://picsum.photos/400/250?random=13', category: '魔王級', difficulty: '困難', duration: '6h 45m' },
  { id: '5', title: 'Notion AI 知識管理', description: '打造第二大腦，自動化你的筆記與專案管理系統。', thumbnail: 'https://picsum.photos/400/250?random=14', category: '地獄級', difficulty: '簡單', duration: '3h 20m' },
];

export const OnlineLearning: React.FC = () => {
  return (
    <div className="pt-16 min-h-screen bg-stone-50">
      
      {/* Hero Video Only - No Text */}
      <div className="bg-black w-full aspect-video md:aspect-[21/9] relative overflow-hidden group">
         <img src="https://picsum.photos/1920/800?random=99" alt="Platform Intro" className="w-full h-full object-cover opacity-80" />
         <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors cursor-pointer">
           <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center pl-2 hover:scale-110 transition-transform duration-300">
             <Play className="text-white fill-current w-10 h-10" />
           </div>
         </div>
      </div>

      {/* Filters & Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
             <span className="text-sm font-bold text-gray-700 whitespace-nowrap mr-2">等級:</span>
             {['全部', '初級', '中級', '高級', '魔王級', '地獄級'].map((tag, i) => (
               <button key={tag} className={`px-4 py-1.5 rounded-full text-sm whitespace-nowrap transition-colors ${i === 0 ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                 {tag}
               </button>
             ))}
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto">
             <span className="text-sm font-bold text-gray-700">排序:</span>
             <select className="px-3 py-1.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none focus:border-primary">
               <option>最新上架</option>
               <option>熱門程度</option>
               <option>評價最高</option>
             </select>
          </div>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {courses.map(course => (
            <Link to={`/courses/${course.id}`} key={course.id} className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all hover:-translate-y-1 block">
              <div className="relative aspect-video bg-gray-200 overflow-hidden">
                <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded backdrop-blur-sm flex items-center gap-1">
                  <Clock size={12} /> {course.duration}
                </div>
              </div>
              <div className="p-6">
                <div className="flex gap-2 mb-3">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded ${
                    ['初級', '中級'].includes(course.category) ? 'bg-green-100 text-green-700' :
                    ['高級'].includes(course.category) ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>{course.category}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-1 group-hover:text-primary transition-colors">{course.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">{course.description}</p>
                <div className="border-t border-gray-50 pt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-400">Nuva Original</span>
                  <span className="text-primary text-sm font-medium">觀看課程 &rarr;</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};