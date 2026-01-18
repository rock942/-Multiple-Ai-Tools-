import React, { useState, useEffect } from 'react';
import { generateImages, generateVideo } from '../services/geminiService';
import { Loader } from './Loader';
import { ErrorDisplay } from './ErrorDisplay';
import { IMAGE_LOADING_MESSAGES } from '../constants';

interface Script {
    id: number;
    text: string;
    videoUrl?: string;
    isLoading: boolean;
    error?: string;
}

const DownloadIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);

const ShareIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.186 2.25 2.25 0 0 0-3.933 2.186Z" />
    </svg>
);


const fileToGenerativePart = async (file: File) => {
    const base64EncodedDataPromise = new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
      reader.readAsDataURL(file);
    });
    return {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    };
};


const MultiScriptAvatarCreator: React.FC = () => {
    const [avatarPrompt, setAvatarPrompt] = useState('');
    const [avatarImage, setAvatarImage] = useState<{ data: string, mimeType: string} | null>(null);
    const [scripts, setScripts] = useState<Script[]>([{ id: 1, text: '', isLoading: false }]);
    const [isAvatarLoading, setIsAvatarLoading] = useState(false);
    const [avatarError, setAvatarError] = useState<string | null>(null);
    const [avatarLoadingMessage, setAvatarLoadingMessage] = useState(IMAGE_LOADING_MESSAGES[0]);

    useEffect(() => {
        let interval: number;
        if (isAvatarLoading) {
            let messageIndex = 0;
            interval = window.setInterval(() => {
                messageIndex = (messageIndex + 1) % IMAGE_LOADING_MESSAGES.length;
                setAvatarLoadingMessage(IMAGE_LOADING_MESSAGES[messageIndex]);
            }, 4000);
        }
        return () => clearInterval(interval);
    }, [isAvatarLoading]);

    const handleShare = async (videoUrl: string | undefined, scriptText: string) => {
        if (!videoUrl) return;
        if (!navigator.share) {
            alert('Share functionality is not supported on your browser.');
            return;
        }
        try {
            const response = await fetch(videoUrl);
            const blob = await response.blob();
            const file = new File([blob], 'avatar-video.mp4', { type: 'video/mp4' });
            await navigator.share({
                title: 'Avatar Video',
                text: `Watch my avatar perform this script: "${scriptText}"`,
                files: [file],
            });
        } catch (error) {
            console.error('Error sharing video:', error);
        }
    };
    
    const handleDownload = (videoUrl: string | undefined, index: number) => {
        if (!videoUrl) return;
        const a = document.createElement('a');
        a.href = videoUrl;
        a.download = `avatar-video-${index + 1}.mp4`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleAvatarSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!avatarPrompt) {
            setAvatarError('Please describe your avatar.');
            return;
        }
        setIsAvatarLoading(true);
        setAvatarError(null);
        setAvatarImage(null);
        setAvatarLoadingMessage(IMAGE_LOADING_MESSAGES[0]);
        try {
            const fullPrompt = `Full body portrait of a character: ${avatarPrompt}. Simple, clean background. Cartoon style.`;
            const result = await generateImages(fullPrompt, 1);
            const response = await fetch(result[0]);
            const blob = await response.blob();
            const file = new File([blob], "avatar.jpg", { type: "image/jpeg" });
            const part = await fileToGenerativePart(file);
            setAvatarImage(part);
        } catch (e: any) {
            let message = e.message || 'Failed to generate avatar.';
            try {
                const errorObj = JSON.parse(message);
                if (errorObj?.error?.message) {
                    message = errorObj.error.message;
                }
            } catch (_) {}
            setAvatarError(message);
            console.error(e);
        }
        setIsAvatarLoading(false);
    };
    
    const handleAddScript = () => {
        setScripts([...scripts, { id: Date.now(), text: '', isLoading: false }]);
    };

    const handleScriptChange = (id: number, text: string) => {
        setScripts(scripts.map(script => script.id === id ? { ...script, text } : script));
    };
    
    const handleGenerateVideos = async () => {
        if (!avatarImage) {
            setAvatarError("Please generate or upload an avatar first.");
            return;
        }
    
        const updateScriptState = (id: number, updates: Partial<Script>) => {
            setScripts(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
        };
    
        scripts.forEach(async (script) => {
            if (!script.text.trim()) return;
    
            updateScriptState(script.id, { isLoading: true, error: undefined, videoUrl: undefined });
    
            try {
                const prompt = `The character in the image says: "${script.text}"`;
                const url = await generateVideo(prompt, avatarImage);
                updateScriptState(script.id, { videoUrl: url, isLoading: false });
            } catch (e: any) {
                console.error(`Failed for script ${script.id}`, e);
                let message = e.message || 'Video generation failed';
                try {
                    const errorObj = JSON.parse(message);
                    if (errorObj?.error?.message) {
                        message = errorObj.error.message;
                    }
                } catch (_) {}
                updateScriptState(script.id, { error: message, isLoading: false });
            }
        });
    };
    

    return (
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Multi Script Avatar</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Generate multiple videos of one character reading scripts.</p>
            </div>
            
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 mb-8">
                <h3 className="text-xl font-semibold mb-3">Step 1: Create Your Avatar</h3>
                <form onSubmit={handleAvatarSubmit} className="flex gap-4">
                    <input
                        type="text"
                        value={avatarPrompt}
                        onChange={(e) => setAvatarPrompt(e.target.value)}
                        placeholder="e.g., a friendly cartoon robot with big eyes"
                        className="flex-grow p-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        disabled={isAvatarLoading}
                    />
                    <button type="submit" disabled={isAvatarLoading} className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 text-white font-bold py-2 px-6 rounded-lg">
                        {isAvatarLoading ? 'Creating...' : 'Generate'}
                    </button>
                </form>
                {isAvatarLoading && <div className="mt-4"><Loader text={avatarLoadingMessage} /></div>}
                {avatarError && <div className="mt-4"><ErrorDisplay error={avatarError} /></div>}
                {avatarImage && <img src={`data:${avatarImage.mimeType};base64,${avatarImage.data}`} alt="Generated Avatar" className="mt-4 w-48 h-48 object-cover rounded-lg mx-auto" />}
            </div>

            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="text-xl font-semibold mb-3">Step 2: Add Scripts</h3>
                <div className="space-y-4 mb-4">
                    {scripts.map((script, index) => (
                        <div key={script.id} className="grid grid-cols-[1fr_auto] gap-4 items-start">
                           <textarea
                                value={script.text}
                                onChange={(e) => handleScriptChange(script.id, e.target.value)}
                                placeholder={`Script #${index + 1}`}
                                className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg resize-none"
                                rows={3}
                            />
                            <div className="w-48 pt-2 space-y-2">
                                {script.isLoading && <Loader text="Generating..." />}
                                {script.error && <ErrorDisplay error={script.error} />}
                                {script.videoUrl && (
                                    <div className="space-y-2">
                                        <video src={script.videoUrl} controls className="w-48 rounded-lg" />
                                        <div className="flex items-center justify-center gap-2">
                                            <button onClick={() => handleShare(script.videoUrl, script.text)} className="flex-1 flex items-center justify-center gap-2 bg-slate-600 hover:bg-slate-500 text-white font-semibold py-1.5 px-3 rounded-lg text-sm">
                                                <ShareIcon className="w-4 h-4" /> Share
                                            </button>
                                            <button onClick={() => handleDownload(script.videoUrl, index)} className="flex-1 flex items-center justify-center gap-2 bg-slate-600 hover:bg-slate-500 text-white font-semibold py-1.5 px-3 rounded-lg text-sm">
                                                <DownloadIcon className="w-4 h-4" /> Download
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
                <button onClick={handleAddScript} className="text-indigo-400 hover:text-indigo-300 font-semibold">+ Add Another Script</button>
            </div>
            
            <button
                onClick={handleGenerateVideos}
                disabled={!avatarImage || scripts.some(s => s.isLoading)}
                className="mt-6 w-full bg-green-600 hover:bg-green-700 disabled:bg-green-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300 text-lg"
            >
                Generate All Videos
            </button>
        </div>
    );
};

export default MultiScriptAvatarCreator;