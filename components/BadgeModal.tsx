import React, { useState } from 'react';
import { X, Truck, CheckCircle, Clock, Lock, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Badge } from '../types';

export const BadgeModal: React.FC = () => {
  const { isBadgeModalOpen, closeBadgeModal, badges, user } = useAuth();
  const [activeTab, setActiveTab] = useState<'course' | 'special'>('course');

  if (!isBadgeModalOpen || !user) return null;

  const filteredBadges = badges.filter(b => b.category === activeTab);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden relative animate-fade-in-up flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">我的成就徽章</h2>
            <p className="text-sm text-gray-500">目前等級：Lv. {user.level}</p>
          </div>
          <button
            onClick={closeBadgeModal}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
          >
            <X size={24} />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          <button 
            onClick={() => setActiveTab('course')}
            className={`flex-1 py-4 text-sm font-bold transition-colors relative ${
              activeTab === 'course' ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            課程徽章
            {activeTab === 'course' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
          <button 
            onClick={() => setActiveTab('special')}
            className={`flex-1 py-4 text-sm font-bold transition-colors relative ${
              activeTab === 'special' ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            特殊徽章
            {activeTab === 'special' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
            )}
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-grow min-h-[300px]">
          {filteredBadges.length > 0 ? (
            <div className="grid sm:grid-cols-2 gap-4">
              {filteredBadges.map((badge) => (
                <div 
                  key={badge.id} 
                  className={`border rounded-xl p-4 flex gap-4 transition-all ${
                    badge.status === '未解鎖' 
                      ? 'border-gray-100 bg-gray-50 opacity-60' 
                      : 'border-gray-200 bg-white hover:shadow-md'
                  }`}
                >
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-3xl shadow-inner flex-shrink-0">
                    {badge.status === '未解鎖' ? '🔒' : badge.icon}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start mb-1">
                      <h3 className="font-bold text-gray-800">{badge.name}</h3>
                      <BadgeStatusTag status={badge.status} />
                    </div>
                    <p className="text-xs text-gray-500 leading-relaxed">{badge.description}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <p>尚無相關徽章</p>
            </div>
          )}
        </div>
        
        {/* Footer with Back Button */}
        <div className="p-4 border-t border-gray-100 bg-white flex justify-center">
           <button 
             onClick={closeBadgeModal}
             className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors px-6 py-2 rounded-full hover:bg-gray-100 font-medium"
           >
             <ArrowLeft size={18} />
             返回
           </button>
        </div>
      </div>
    </div>
  );
};

const BadgeStatusTag = ({ status }: { status: string }) => {
  switch (status) {
    case '已領取':
      return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-100 text-green-700 flex items-center gap-1"><CheckCircle size={10} /> 已領取</span>;
    case '寄送中':
      return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 flex items-center gap-1"><Truck size={10} /> 寄送中</span>;
    case '等待寄送':
      return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 flex items-center gap-1"><Clock size={10} /> 等待寄送</span>;
    default:
      return <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-gray-200 text-gray-500 flex items-center gap-1"><Lock size={10} /> 未解鎖</span>;
  }
};