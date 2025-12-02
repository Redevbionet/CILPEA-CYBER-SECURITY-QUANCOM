import React from 'react';
import { ShieldAlert, Lock, Server } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative bg-white dark:bg-cyber-black overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-24 lg:pb-32 transition-colors duration-300">
      <div className="absolute inset-0">
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e7eb_1px,transparent_1px),linear-gradient(to_bottom,#e5e7eb_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] transition-colors duration-300"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl">
          <span className="block">ความปลอดภัยทางไซเบอร์</span>
          <span className="block text-green-600 dark:text-cyber-green cyber-text-glow mt-2">Proactive Security</span>
        </h1>
        <p className="mt-6 max-w-3xl text-xl text-gray-600 dark:text-gray-400">
          ปกป้องโครงสร้างพื้นฐานดิจิทัลของคุณด้วยวิศวกรรมเชิงป้องกันและการทดสอบเชิงรุก 
          เราค้นหาช่องโหว่ก่อนที่ผู้ไม่หวังดีจะพบ
        </p>
        <div className="mt-10 flex gap-4">
          <a href="#services" className="px-8 py-3 border border-transparent text-base font-medium rounded-md text-white dark:text-cyber-black bg-green-600 dark:bg-cyber-green hover:bg-green-700 dark:hover:bg-white transition-all cyber-glow">
            บริการของเรา
          </a>
          <a href="#contact" className="px-8 py-3 border border-green-600 dark:border-cyber-green text-base font-medium rounded-md text-green-600 dark:text-cyber-green hover:bg-green-50 dark:hover:bg-cyber-green/10 transition-all">
            ติดต่อเรา
          </a>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-100 dark:bg-cyber-gray text-green-600 dark:text-cyber-green mb-4 transition-colors">
              <ShieldAlert />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Proactive Security</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">การทดสอบเชิงรุกและการจำลองภัยคุกคาม</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-100 dark:bg-cyber-gray text-green-600 dark:text-cyber-green mb-4 transition-colors">
              <Lock />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Preventive Engineering</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">สร้างระบบที่แข็งแกร่งและทนทาน</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-gray-100 dark:bg-cyber-gray text-green-600 dark:text-cyber-green mb-4 transition-colors">
              <Server />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white">Strategic Advisory</h3>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">คำแนะนำเชิงกลยุทธ์เพื่อความยั่งยืน</p>
          </div>
        </div>
      </div>
    </div>
  );
};