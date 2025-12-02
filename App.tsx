import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServiceCard } from './components/ServiceCard';
import { Advisor } from './components/Advisor';
import { CilPea } from './components/CilPea';
import { SERVICE_CATEGORIES } from './constants';
import { Mail, MapPin, Phone } from 'lucide-react';

const App: React.FC = () => {
  // Initialize from document class or default to true
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-cyber-black text-gray-900 dark:text-white font-sans transition-colors duration-300 selection:bg-green-200 dark:selection:bg-cyber-green dark:selection:text-black">
      <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      
      <main>
        <Hero />
        
        <div id="services" className="space-y-24 py-24 bg-gray-50/50 dark:bg-transparent transition-colors">
          {SERVICE_CATEGORIES.map((category, index) => (
            <section 
              key={category.id} 
              id={category.id}
              className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              <div className="mb-12">
                <span className="text-green-600 dark:text-cyber-green font-mono text-sm tracking-widest uppercase">0{index + 1} / Services</span>
                <h2 className="mt-2 text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">{category.title}</h2>
                <p className="mt-4 text-xl text-gray-600 dark:text-gray-400 max-w-2xl">{category.description}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {category.items.map((item) => (
                  <ServiceCard key={item.title} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <CilPea />

        <Advisor />

        <section id="contact" className="bg-white dark:bg-cyber-dark border-t border-gray-200 dark:border-cyber-gray py-20 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">ติดต่อเรา</h2>
                <p className="text-gray-600 dark:text-gray-400 mb-8">
                  พร้อมยกระดับความปลอดภัยองค์กรของคุณหรือยัง? ติดต่อทีมงานผู้เชี่ยวชาญของเราเพื่อรับคำปรึกษาฟรี
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin className="w-5 h-5 text-green-600 dark:text-cyber-green mr-3" />
                    <span>อาคาร CyberTower ชั้น 24, กรุงเทพมหานคร</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Phone className="w-5 h-5 text-green-600 dark:text-cyber-green mr-3" />
                    <span>+66 2 123 4567</span>
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Mail className="w-5 h-5 text-green-600 dark:text-cyber-green mr-3" />
                    <span>security@cilpea.example.com</span>
                  </div>
                </div>
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-600 dark:text-gray-400">อีเมล</label>
                  <input
                    type="email"
                    id="email"
                    className="mt-1 block w-full rounded-md bg-white dark:bg-black border border-gray-300 dark:border-cyber-gray text-gray-900 dark:text-white p-3 focus:border-green-600 dark:focus:border-cyber-green focus:ring-1 focus:ring-green-600 dark:focus:ring-cyber-green outline-none transition-colors"
                    placeholder="you@company.com"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-600 dark:text-gray-400">ข้อความ</label>
                  <textarea
                    id="message"
                    rows={4}
                    className="mt-1 block w-full rounded-md bg-white dark:bg-black border border-gray-300 dark:border-cyber-gray text-gray-900 dark:text-white p-3 focus:border-green-600 dark:focus:border-cyber-green focus:ring-1 focus:ring-green-600 dark:focus:ring-cyber-green outline-none transition-colors"
                    placeholder="รายละเอียดความต้องการ..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-green-600 dark:bg-cyber-green text-white dark:text-black font-bold py-3 px-4 rounded-md hover:bg-green-700 dark:hover:bg-white transition-colors"
                >
                  ส่งข้อความ
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-100 dark:bg-cyber-black py-8 border-t border-gray-200 dark:border-cyber-gray transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-500 dark:text-gray-600 text-sm">
          <p>&copy; {new Date().getFullYear()} CilPea Cyber Security. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;