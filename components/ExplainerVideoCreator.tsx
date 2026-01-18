import React, { useState } from 'react';
import { useVideoGenerator } from '../hooks/useVideoGenerator';
import { Loader } from './Loader';
import { ErrorDisplay } from './ErrorDisplay';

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

const ExplainerVideoCreator: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const { isLoading, error, videoUrl, loadingMessage, generate } = useVideoGenerator();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const fullPrompt = `Create a short, engaging explainer video with animated graphics. The topic is: "${prompt}". The style should be modern and clean.`;
        generate({ prompt: fullPrompt });
    };

    const handleShare = async () => {
        if (!videoUrl) return;
        if (!navigator.share) {
            alert('Share functionality is not supported on your browser.');
            return;
        }
        try {
            const response = await fetch(videoUrl);
            const blob = await response.blob();
            const file = new File([blob], 'explainer-video.mp4', { type: 'video/mp4' });
            await navigator.share({
                title: 'Explainer Video',
                text: `Check out this explainer video I created about "${prompt}" with Creative Suite AI!`,
                files: [file],
            });
        } catch (error) {
            console.error('Error sharing video:', error);
        }
    };

    const handleDownload = () => {
        if (!videoUrl) return;
        const a = document.createElement('a');
        a.href = videoUrl;
        a.download = 'explainer-video.mp4';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Explainer Video</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Create animation-driven short videos from your creative ideas.</p>
            </div>
            <div className="bg-yellow-900/40 border border-yellow-600 text-yellow-300 px-4 py-3 rounded-lg mb-6" role="alert">
                <p>Video generation can take a few minutes. Please be patient while we create your masterpiece. You can find billing information at <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="underline font-bold">ai.google.dev/gemini-api/docs/billing</a>.</p>
            </div>

            <form onSubmit={handleSubmit} className="mb-8">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., How blockchain technology works, explained in simple terms"
                    className="w-full p-4 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                    rows={4}
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                    {isLoading ? 'Generating Video...' : 'Create Explainer Video'}
                </button>
            </form>

            {isLoading && <Loader text={loadingMessage} />}
            {error && <ErrorDisplay error={error} />}
            
            {videoUrl && (
                <div className="mt-8 animate-fade-in">
                    <h3 className="text-2xl font-semibold mb-4 text-center">Your Video is Ready!</h3>
                    <video
                        src={videoUrl}
                        controls
                        className="w-full rounded-lg border border-slate-700"
                    >
                        Your browser does not support the video tag.
                    </video>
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

export default ExplainerVideoCreator;