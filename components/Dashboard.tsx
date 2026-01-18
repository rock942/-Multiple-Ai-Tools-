import React from 'react';
import { ToolName } from '../types';
import { TOOLS } from '../constants';
import { ToolCard } from './ToolCard';

interface DashboardProps {
    setActiveTool: (tool: ToolName) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ setActiveTool }) => {
    return (
        <div className="animate-fade-in space-y-12">
            <div className="text-center pt-8 pb-12">
                <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-cyan-400 mb-4">
                    Unleash Your Creativity
                </h1>
                <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-300">
                    Your all-in-one AI-powered suite to design, animate, and create. From brand kits to explainer videos, bring your ideas to life in minutes.
                </p>
            </div>
            
            <div>
                <h2 className="text-2xl font-bold text-slate-200 mb-6 px-2">Choose a Tool to Begin</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {TOOLS.map(tool => (
                        <ToolCard key={tool.id} tool={tool} onClick={() => setActiveTool(tool.id)} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;