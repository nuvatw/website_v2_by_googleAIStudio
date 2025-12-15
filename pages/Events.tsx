import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { Event } from '../types';

const events: Event[] = [
  {
    id: 'e1',
    title: 'AI 驅動的設計思考工作坊',
    date: '2025-12-17',
    time: '14:00 - 17:00',
    location: '台北市信義區',
    type: 'official',
    description: '深入探討如何將 AI 工具融入設計思考流程，從同理心定義問題到原型製作。',
    thumbnail: 'https://picsum.photos/600/400?random=20'
  },
  {
    id: 'e2',
    title: '未來職場論壇：人類與 AI 的協作模式',
    date: '2025-12-28',
    time: '19:00 - 21:00',
    location: '線上直播',
    type: 'invited',
    description: '邀請知名科技評論家與企業人資長，對談 AI 時代的人才需求變遷。',
    thumbnail: 'https://picsum.photos/600/400?random=21'
  },
  {
    id: 'e3',
    title: 'nuva 年度學員聚會',
    date: '2026-01-10',
    time: '11:00 - 15:00',
    location: '華山文創園區',
    type: 'official',
    description: '連結、分享、共創。專屬於 nuva 學員的年度盛會。',
    thumbnail: 'https://picsum.photos/600/400?random=22'
  }
];

export const Events: React.FC = () => {
  const navigate = useNavigate();

  // Group by month (simplified logic for demo)
  const decEvents = events.filter(e => e.date.includes('2025-12'));
  const janEvents = events.filter(e => e.date.includes('2026-01'));

  return (
    <div className="pt-24 min-h-screen bg-stone-50 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-800 mb-12 text-center">近期活動</h1>

        {/* December Section */}
        <MonthSection title="2025 年 12 月" events={decEvents} />
        
        {/* January Section */}
        <MonthSection title="2026 年 1 月" events={janEvents} />

      </div>
    </div>
  );
};

const MonthSection = ({ title, events }: { title: string, events: Event[] }) => {
  const navigate = useNavigate();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    const dayOfWeekMap = ['日', '一', '二', '三', '四', '五', '六'];
    const dayOfWeek = dayOfWeekMap[date.getDay()];
    return `${month}月${day}號（${dayOfWeek}）`;
  };

  return (
    <div className="mb-16">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 border-l-4 border-primary pl-4">{title}</h2>
      <div className="space-y-6">
        {events.map(event => (
          <div key={event.id} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm hover:shadow-lg transition-all border border-gray-100 group">
             <div className="flex flex-col md:flex-row gap-8">
               
               {/* Date Box - Updated Format */}
               <div className="flex-shrink-0 flex md:flex-col items-center justify-center md:justify-start gap-2 w-full md:w-32 bg-gray-50 md:bg-transparent rounded-lg p-2 md:p-0">
                  <div className="text-lg md:text-xl font-bold text-primary whitespace-nowrap">
                    {formatDate(event.date)}
                  </div>
               </div>

               {/* Content */}
               <div className="flex-grow">
                 <div className="flex items-center gap-3 mb-2">
                   <span className={`px-2 py-1 rounded text-xs font-bold ${
                     event.type === 'official' ? 'bg-primary/10 text-primary' : 'bg-[#F5C27A]/20 text-yellow-700'
                   }`}>
                     {event.type === 'official' ? '官方活動' : '受邀活動'}
                   </span>
                   <span className="text-sm text-gray-400 flex items-center gap-1">
                     <Calendar size={14} /> {event.time}
                   </span>
                 </div>
                 
                 <h3 className="text-xl font-bold text-gray-800 mb-3">{event.title}</h3>
                 <div className="flex items-center gap-1 text-gray-500 text-sm mb-4">
                   <MapPin size={16} /> {event.location}
                 </div>
                 <p className="text-gray-500 text-sm line-clamp-2 mb-6">{event.description}</p>
                 
                 <button 
                   onClick={() => navigate(`/events/${event.id}`)}
                   className="flex items-center gap-2 text-primary font-bold text-sm hover:gap-3 transition-all"
                 >
                   了解更多 <ArrowRight size={16} />
                 </button>
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};