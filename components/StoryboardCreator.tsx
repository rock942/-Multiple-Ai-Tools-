import React, { useState, useEffect } from 'react';
import { generateImages } from '../services/geminiService';
import { Loader } from './Loader';
import { ErrorDisplay } from './ErrorDisplay';
import { IMAGE_LOADING_MESSAGES } from '../constants';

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

const StoryboardCreator: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [images, setImages] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loadingMessage, setLoadingMessage] = useState(IMAGE_LOADING_MESSAGES[0]);

    useEffect(() => {
        let interval: number;
        if (isLoading) {
            let messageIndex = 0;
            interval = window.setInterval(() => {
                messageIndex = (messageIndex + 1) % IMAGE_LOADING_MESSAGES.length;
                setLoadingMessage(IMAGE_LOADING_MESSAGES[messageIndex]);
            }, 4000);
        }
        return () => clearInterval(interval);
    }, [isLoading]);


    const handleShare = async (imgSrc: string, index: number) => {
        if (!navigator.share) {
            alert('Share functionality is not supported on your browser.');
            return;
        }
        try {
            const response = await fetch(imgSrc);
            const blob = await response.blob();
            const file = new File([blob], `storyboard-frame-${index + 1}.jpg`, { type: 'image/jpeg' });
            await navigator.share({
                title: `Storyboard Frame ${index + 1}`,
                text: `Check out this storyboard I created for "${prompt}" with Creative Suite AI!`,
                files: [file],
            });
        } catch (error) {
            console.error('Error sharing storyboard frame:', error);
        }
    };

    const handleDownload = (imgSrc: string, index: number) => {
        const a = document.createElement('a');
        a.href = imgSrc;
        a.download = `storyboard-frame-${index + 1}.jpeg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt) {
            setError('Please enter a story or scene description.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setImages([]);
        setLoadingMessage(IMAGE_LOADING_MESSAGES[0]);
        try {
            const fullPrompt = `A sequence of 4 storyboard images for a scene: "${prompt}". The style should be cinematic, black and white sketch, with clear action and emotion.`;
            const result = await generateImages(fullPrompt, 4, '16:9');
            setImages(result);
        } catch (e: any) {
            let message = e.message || 'Failed to generate storyboard.';
            try {
                const errorObj = JSON.parse(message);
                if (errorObj?.error?.message) {
                    message = errorObj.error.message;
                }
            } catch (_) {}
            setError(message);
            console.error(e);
        }
        setIsLoading(false);
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Storyboard Images</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Create storyboard images from your story ideas.</p>
            </div>

            <form onSubmit={handleSubmit} className="mb-8 max-w-4xl mx-auto">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A detective discovers a hidden clue in an old library at night, a single beam of light from a flashlight illuminating a mysterious symbol on a book."
                    className="w-full p-4 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                    rows={4}
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                    {isLoading ? 'Visualizing...' : 'Generate Storyboard'}
                </button>
            </form>

            {isLoading && <Loader text={loadingMessage}/>}
            {error && <div className="max-w-4xl mx-auto"><ErrorDisplay error={error} /></div>}
            
            {images.length > 0 && (
                 <div className="flex overflow-x-auto space-x-4 pb-4 animate-fade-in scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800">
                    {images.map((imgSrc, index) => (
                        <div key={index} className="group relative flex-shrink-0 w-11/12 sm:w-2/3 md:w-1/2 lg:w-1/3 xl:w-1/4 bg-slate-800 rounded-xl p-2 border border-slate-700">
                             <img src={imgSrc} alt={`Storyboard frame ${index + 1}`} className="w-full h-auto object-cover rounded-lg" />
                             <p className="text-center text-sm text-slate-400 mt-2 font-semibold">Frame {index + 1}</p>
                             <div className="absolute inset-2 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg gap-2">
                                <button
                                    onClick={() => handleShare(imgSrc, index)}
                                    className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90"
                                    aria-label="Share frame"
                                >
                                    <ShareIcon className="w-5 h-5"/>
                                </button>
                                <button
                                    onClick={() => handleDownload(imgSrc, index)}
                                    className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90"
                                    aria-label="Download frame"
                                >
                                    <DownloadIcon className="w-5 h-5"/>
                                </button>
                             </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StoryboardCreator;