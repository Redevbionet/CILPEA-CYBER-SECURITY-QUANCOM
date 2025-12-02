import React from 'react';
import { ShieldCheck, Menu, X, Sun, Moon, Cpu } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isDark, toggleTheme }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed w-full z-50 bg-white/90 dark:bg-cyber-black/90 backdrop-blur-md border-b border-gray-200 dark:border-cyber-gray transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <ShieldCheck className="h-8 w-8 text-green-600 dark:text-cyber-green" />
            <span className="ml-2 text-xl font-bold tracking-wider text-gray-900 dark:text-white">CILPEA</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <a href="#proactive" className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green px-3 py-2 rounded-md text-sm font-medium transition-colors">Proactive</a>
              <a href="#preventive" className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green px-3 py-2 rounded-md text-sm font-medium transition-colors">Preventive</a>
              <a href="#advisory" className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green px-3 py-2 rounded-md text-sm font-medium transition-colors">Advisory</a>
              <a href="#cilpea" className="text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-1">
                <Cpu className="w-4 h-4" /> CilPea
              </a>
              <a href="#ai-advisor" className="bg-green-600 dark:bg-cyber-green text-white dark:text-cyber-black px-4 py-2 rounded-md text-sm font-bold hover:bg-green-700 dark:hover:bg-white transition-colors">AI Advisor</a>
              
              <button 
                onClick={toggleTheme}
                className="p-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500"
                aria-label="Toggle Dark Mode"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <div className="-mr-2 flex md:hidden items-center">
             <button 
                onClick={toggleTheme}
                className="p-2 mr-2 rounded-full text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors focus:outline-none"
                aria-label="Toggle Dark Mode"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white dark:bg-cyber-dark border-b border-gray-200 dark:border-cyber-gray transition-colors duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#proactive" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green">Proactive</a>
            <a href="#preventive" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green">Preventive</a>
            <a href="#advisory" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green">Advisory</a>
            <a href="#cilpea" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-cyber-green">CilPea Quantum</a>
            <a href="#ai-advisor" className="block px-3 py-2 rounded-md text-base font-medium text-green-600 dark:text-cyber-green">AI Advisor</a>
          </div>
        </div>
      )}
    </nav>
  );
};