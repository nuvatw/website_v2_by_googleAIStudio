import React from 'react';
import { X, Check, Lock } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl relative overflow-hidden animate-fade-in-up my-8">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10 p-2 bg-white rounded-full shadow-sm">
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Subscription (Left - Highlighted) */}
          <div className="p-8 md:p-10 bg-gradient-to-br from-primary/5 to-primary/10 relative">
            <div className="absolute top-0 left-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-br-lg">
              最推薦
            </div>
            <h3 className="text-2xl font-bold text-primary mb-2">Nuva 全站訂閱</h3>
            <div className="flex items-baseline gap-1 mb-6">
              <span className="text-4xl font-bold text-gray-800">NT$ 990</span>
              <span className="text-gray-500">/ 月</span>
            </div>
            
            <ul className="space-y-4 mb-8">
              {[
                "無限觀看全站 50+ 堂課程",
                "每月新增至少一堂新課程",
                "獲取專屬數位學習徽章",
                "訂閱滿三月：每季學習報告與小禮物",
                "訂閱滿半年：實體徽章包寄送到府",
                "專屬線上直播與品牌日優惠"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                  <Check size={18} className="text-primary mt-0.5 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-primary/20 transition-all transform hover:-translate-y-1">
              開始訂閱（首月免費）
            </button>
          </div>

          {/* Single Purchase (Right) */}
          <div className="p-8 md:p-10 bg-white flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">單堂購買</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-3xl font-bold text-gray-800">NT$ 2,400</span>
                <span className="text-gray-400 text-sm">/ 永久觀看</span>
              </div>
              
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3 text-sm text-gray-600">
                  <Check size={18} className="text-gray-400 mt-0.5 flex-shrink-0" />
                  <span>僅可觀看本堂課程內容</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <X size={18} className="mt-0.5 flex-shrink-0" />
                  <span>不包含數位 / 實體徽章與會員福利</span>
                </li>
                <li className="flex items-start gap-3 text-sm text-gray-400">
                  <X size={18} className="mt-0.5 flex-shrink-0" />
                  <span>不包含其他課程與未來新課</span>
                </li>
              </ul>
            </div>

            <button className="w-full bg-white border-2 border-gray-200 hover:border-gray-400 text-gray-600 hover:text-gray-800 py-3 rounded-xl font-bold transition-colors">
              只買這一堂課
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};