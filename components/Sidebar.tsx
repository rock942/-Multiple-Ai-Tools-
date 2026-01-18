import React from 'react';
import { ToolName } from '../types';
import { TOOLS } from '../constants';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeTool: ToolName | 'dashboard';
  setActiveTool: (tool: ToolName | 'dashboard') => void;
}

const HomeIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
);

const XIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);


export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeTool, setActiveTool }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
      />

      {/* Sidebar */}
      <aside 
        className={`fixed top-0 left-0 h-full w-72 bg-slate-900/90 backdrop-blur-lg border-r border-slate-700/50 p-4 flex flex-col z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="bg-indigo-500 p-2 rounded-lg">
              <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold ml-3">Creative Suite</h1>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <XIcon className="w-6 h-6" />
          </button>
        </div>
        <nav className="flex flex-col space-y-2">
          <button
            onClick={() => setActiveTool('dashboard')}
            className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
              activeTool === 'dashboard' ? 'bg-indigo-500 text-white' : 'hover:bg-slate-700'
            }`}
          >
            <HomeIcon className="w-5 h-5 mr-3" />
            Dashboard
          </button>
          {TOOLS.map((tool) => {
            const Icon = tool.icon;
            return (
              <button
                key={tool.id}
                onClick={() => setActiveTool(tool.id)}
                className={`flex items-center px-4 py-2 rounded-lg transition-colors duration-200 ${
                  activeTool === tool.id ? 'bg-indigo-500 text-white' : 'hover:bg-slate-700'
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {tool.name}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
};
