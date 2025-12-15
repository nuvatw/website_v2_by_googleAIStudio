import React from 'react';
import { Instagram, Facebook, Linkedin, Disc as Discord } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-xl font-bold text-primary mb-2">nuva有限公司</h3>
            <p className="text-sm text-gray-500">© 2025 nuva. All rights reserved.</p>
            <a href="mailto:hello@meetnuva.com" className="text-sm text-gray-500 hover:text-primary mt-1 block">
              hello@meetnuva.com
            </a>
          </div>

          {/* Social Links */}
          <div className="flex space-x-6">
            <SocialIcon icon={<Instagram size={20} />} />
            <SocialIcon icon={<Facebook size={20} />} />
            <SocialIcon icon={<Linkedin size={20} />} />
            <SocialIcon icon={<Discord size={20} />} />
          </div>

          {/* Policy Links */}
          <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-gray-600">隱私權政策</a>
            <a href="#" className="hover:text-gray-600">服務條款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon }: { icon: React.ReactNode }) => (
  <a href="#" className="text-gray-400 hover:text-primary transition-colors p-2 rounded-full hover:bg-gray-50">
    {icon}
  </a>
);