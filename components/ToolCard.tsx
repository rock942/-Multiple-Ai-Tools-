import React from 'react';
import { Tool } from '../types';

interface ToolCardProps {
  tool: Tool;
  onClick: () => void;
}

export const ToolCard: React.FC<ToolCardProps> = ({ tool, onClick }) => {
  const Icon = tool.icon;
  return (
    <div 
        onClick={onClick}
        className="group relative cursor-pointer rounded-xl border border-white/10 bg-slate-800/80 p-6 backdrop-blur-sm transition-all duration-300 ease-in-out hover:border-indigo-400/60 hover:bg-slate-800/90 hover:-translate-y-1 hover:shadow-2xl hover:shadow-indigo-500/20"
    >
      <div className="absolute inset-0 rounded-xl bg-indigo-500/20 opacity-0 transition-opacity duration-300 group-hover:opacity-50 blur-xl"></div>
      <div className="relative">
        <div className="flex items-center mb-4">
          <div className="p-3 rounded-lg bg-indigo-500/20 text-indigo-400 transition-colors duration-300 group-hover:bg-indigo-500/30 group-hover:text-indigo-300">
              <Icon className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-semibold ml-4 text-slate-100">{tool.name}</h3>
        </div>
        <p className="text-slate-400">{tool.description}</p>
      </div>
    </div>
  );
};