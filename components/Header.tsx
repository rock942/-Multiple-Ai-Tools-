import React from 'react';

interface HeaderProps {
    onMenuClick: () => void;
}

const MenuIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
         <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
    </svg>
);

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="fixed top-0 left-0 right-0 h-20 bg-slate-900/80 backdrop-blur-lg border-b border-slate-700/50 z-30">
            <div className="container mx-auto px-4 sm:px-6 md:px-8 flex items-center justify-between h-full">
                 <div className="flex items-center">
                    <div className="bg-indigo-500 p-2 rounded-lg">
                    <svg className="w-8 h-8 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
                    </svg>
                    </div>
                    <h1 className="text-xl font-bold ml-3">Creative Suite</h1>
                </div>
                <button 
                    onClick={onMenuClick}
                    className="p-2 rounded-md text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
                    aria-label="Open menu"
                >
                    <MenuIcon className="w-6 h-6" />
                </button>
            </div>
        </header>
    );
};
