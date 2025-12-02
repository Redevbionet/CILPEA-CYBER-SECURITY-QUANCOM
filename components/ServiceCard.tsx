import React from 'react';
import { Shield, Sword, RadioTower, Cpu, Code, Siren, ListFilter, TrendingUp, Users, ShieldCheck } from 'lucide-react';
import { ServiceItem } from '../types';

// Explicitly map icon names to components to avoid issues with dynamic imports in browser ESM
const ICON_MAP: Record<string, React.ElementType> = {
  Shield,
  Sword,
  RadioTower,
  Cpu,
  Code,
  Siren,
  ListFilter,
  TrendingUp,
  Users,
  ShieldCheck
};

interface ServiceCardProps {
  item: ServiceItem;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ item }) => {
  const Icon = ICON_MAP[item.iconName] || Shield;

  return (
    <div className="bg-white dark:bg-cyber-dark p-6 rounded-lg border border-gray-200 dark:border-cyber-gray hover:border-green-500 dark:hover:border-cyber-green transition-colors duration-300 group shadow-sm dark:shadow-none hover:shadow-md h-full flex flex-col">
      <div className="w-12 h-12 bg-gray-100 dark:bg-cyber-gray/50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-100 dark:group-hover:bg-cyber-green/20 transition-colors shrink-0">
        <Icon className="text-green-600 dark:text-cyber-green w-6 h-6" />
      </div>
      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{item.title}</h3>
      <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed flex-grow">{item.description}</p>
    </div>
  );
};