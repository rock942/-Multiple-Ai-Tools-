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

const PublicServicePosterCreator: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [image, setImage] = useState<string | null>(null);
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

    const handleShare = async () => {
        if (!image) return;
        if (!navigator.share) {
            alert('Share functionality is not supported on your browser.');
            return;
        }
        try {
            const response = await fetch(image);
            const blob = await response.blob();
            const file = new File([blob], 'poster.jpg', { type: 'image/jpeg' });
            await navigator.share({
                title: 'Public Service Poster',
                text: `Check out this poster I created about "${prompt}" with Creative Suite AI!`,
                files: [file],
            });
        } catch (error) {
            console.error('Error sharing poster:', error);
        }
    };
    
    const handleDownload = () => {
        if (!image) return;
        const a = document.createElement('a');
        a.href = image;
        a.download = 'public-service-poster.jpeg';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt) {
            setError('Please enter a theme for your poster.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setImage(null);
        setLoadingMessage(IMAGE_LOADING_MESSAGES[0]);
        try {
            const fullPrompt = `A professional public service announcement poster about "${prompt}". The poster should have a clear, impactful message, bold text, and striking visuals. Photographic style.`;
            const result = await generateImages(fullPrompt, 1, '3:4');
            setImage(result[0]);
        } catch (e: any) {
            let message = e.message || 'Failed to generate poster.';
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
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Public Service Poster</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Create professional public service posters from your ideas.</p>
            </div>

            <form onSubmit={handleSubmit} className="mb-8">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., The importance of recycling to protect our oceans"
                    className="w-full p-4 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                    rows={3}
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                    {isLoading ? 'Creating Poster...' : 'Generate Poster'}
                </button>
            </form>

            {isLoading && <Loader text={loadingMessage}/>}
            {error && <ErrorDisplay error={error} />}
            
            {image && (
                 <div className="flex flex-col items-center animate-fade-in">
                     <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 max-w-lg">
                          <img src={image} alt={`Public service poster about ${prompt}`} className="w-full h-auto object-contain" />
                     </div>
                     <div className="mt-4 text-center flex items-center justify-center gap-4">
                        <button onClick={handleShare} className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300">
                            <ShareIcon className="w-5 h-5" />
                            Share
                        </button>
                        <button onClick={handleDownload} className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300">
                            <DownloadIcon className="w-5 h-5" />
                            Download
                        </button>
                    </div>
                 </div>
            )}
        </div>
    );
};

export default PublicServicePosterCreator;