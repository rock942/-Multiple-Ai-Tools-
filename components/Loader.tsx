import React from 'react';

interface LoaderProps {
    text?: string;
}

export const Loader: React.FC<LoaderProps> = ({ text = "Generating..." }) => {
    return (
        <div className="flex flex-col items-center justify-center space-y-4 p-4">
            <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                <div className="w-4 h-4 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-4 h-4 bg-indigo-400 rounded-full animate-bounce"></div>
            </div>
            <p className="text-lg text-slate-300 font-medium">{text}</p>
        </div>
    );
};