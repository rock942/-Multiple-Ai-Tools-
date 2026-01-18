import React, { useState, useEffect } from 'react';
import { generateImages, editImage } from '../services/geminiService';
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

const WandIcon: React.FC<{ className?: string }> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.528 1.718a.75.75 0 0 1 .162.819A8.97 8.97 0 0 0 9 6a9 9 0 0 0 9 9 8.97 8.97 0 0 0 3.463-.69a.75.75 0 0 1 .819.162l4.992 4.992a.75.75 0 0 1-.528 1.285h-12a.75.75 0 0 1-.528-1.285l4.992-4.992Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 14a4.5 4.5 0 0 0-4.5-4.5m4.5 0a4.5 4.5 0 0 1-4.5 4.5M13.5 14a4.5 4.5 0 0 1-4.5-4.5m4.5 0a4.5 4.5 0 0 0-4.5 4.5m-4.5 0a4.5 4.5 0 0 1-4.5-4.5m4.5 0a4.5 4.5 0 0 0-4.5 4.5" />
    </svg>
);


const logoStyles = ['Minimalist', 'Abstract', 'Vintage', '3D Render', 'Geometric', 'Futuristic', 'Cartoonish'];

const LogoDesigner: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [images, setImages] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [loadingMessage, setLoadingMessage] = useState(IMAGE_LOADING_MESSAGES[0]);

    const [refiningIndex, setRefiningIndex] = useState<number | null>(null);
    const [refinePrompt, setRefinePrompt] = useState('');
    const [isRefining, setIsRefining] = useState(false);
    const [refineError, setRefineError] = useState<string | null>(null);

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
            const file = new File([blob], `logo-${index + 1}.jpg`, { type: 'image/jpeg' });
            await navigator.share({
                title: `Logo Design ${index + 1}`,
                text: `Check out this logo I designed with Creative Suite AI!`,
                files: [file],
            });
        } catch (error) {
            console.error('Error sharing logo:', error);
        }
    };

    const handleDownload = (imgSrc: string, index: number) => {
        const a = document.createElement('a');
        a.href = imgSrc;
        a.download = `logo-design-${index + 1}.jpeg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!prompt) {
            setError('Please enter a description for your logo.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setImages([]);
        setRefiningIndex(null);
        setLoadingMessage(IMAGE_LOADING_MESSAGES[0]);
        try {
            const fullPrompt = `A professional logo for ${prompt}. Vector, flat design, on a plain white background.`;
            const result = await generateImages(fullPrompt, 4);
            setImages(result);
        } catch (e: any) {
            let message = e.message || 'Failed to generate logos.';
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

    const handleStartRefine = (index: number) => {
        setRefiningIndex(index);
        setRefinePrompt('');
        setRefineError(null);
    }
    
    const handleRefineSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (refiningIndex === null || !refinePrompt) return;

        setIsRefining(true);
        setRefineError(null);
        try {
            const originalImage = images[refiningIndex];
            const [header, base64Data] = originalImage.split(',');
            const mimeType = header.match(/:(.*?);/)?.[1] || 'image/jpeg';
            
            const newImage = await editImage(base64Data, mimeType, refinePrompt);
            
            if (newImage) {
                const updatedImages = [...images];
                updatedImages[refiningIndex] = newImage;
                setImages(updatedImages);
                setRefiningIndex(null);
            }

        } catch (e: any) {
            let message = e.message || 'Failed to refine image.';
            try {
                const errorObj = JSON.parse(message);
                if (errorObj?.error?.message) {
                    message = errorObj.error.message;
                }
            } catch (_) {}
            setRefineError(message);
            console.error(e);
        }
        setIsRefining(false);
    };

    return (
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Logo Design</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Design multiple logos in various styles from your text.</p>
            </div>

            <form onSubmit={handleSubmit} className="mb-8">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., a majestic lion wearing a crown"
                    className="w-full p-4 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                    rows={3}
                    disabled={isLoading}
                />
                 <div className="flex flex-wrap gap-2 mt-3">
                    <span className="text-sm text-slate-400 self-center mr-2">Add a style:</span>
                    {logoStyles.map(style => (
                        <button
                            key={style}
                            type="button"
                            onClick={() => setPrompt(p => `${p.trim()} ${style} style`.trim())}
                            className="px-3 py-1 bg-slate-700 hover:bg-slate-600 rounded-full text-sm text-slate-300 transition-colors"
                        >
                            {style}
                        </button>
                    ))}
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                    {isLoading ? 'Designing...' : 'Generate Logos'}
                </button>
            </form>

            {isLoading && <Loader text={loadingMessage}/>}
            {error && <ErrorDisplay error={error} />}
            
            {images.length > 0 && (
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
                    {images.map((imgSrc, index) => (
                        <div key={index} className="group relative bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
                             <img src={imgSrc} alt={`Logo concept ${index + 1}`} className="w-full h-auto object-cover aspect-square" />
                             <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                                <button
                                    onClick={() => handleStartRefine(index)}
                                    className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90"
                                    aria-label="Refine logo"
                                >
                                    <WandIcon className="w-5 h-5"/>
                                </button>
                                <button
                                    onClick={() => handleShare(imgSrc, index)}
                                    className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90"
                                    aria-label="Share logo"
                                >
                                    <ShareIcon className="w-5 h-5"/>
                                </button>
                                <button
                                    onClick={() => handleDownload(imgSrc, index)}
                                    className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90"
                                    aria-label="Download logo"
                                >
                                    <DownloadIcon className="w-5 h-5"/>
                                </button>
                             </div>
                        </div>
                    ))}
                </div>
            )}

            {refiningIndex !== null && (
                <div className="mt-8 p-6 bg-slate-800/80 backdrop-blur-sm rounded-xl border border-slate-700 animate-fade-in">
                    <h3 className="text-xl font-semibold mb-4 text-slate-100">Refine Logo</h3>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <img src={images[refiningIndex]} alt="selected to refine" className="w-32 h-32 rounded-lg border-2 border-indigo-500" />
                        <form onSubmit={handleRefineSubmit} className="flex-grow">
                            <textarea
                                value={refinePrompt}
                                onChange={(e) => setRefinePrompt(e.target.value)}
                                placeholder="e.g., 'make the lion's crown golden' or 'change the background to blue'"
                                className="w-full p-3 bg-slate-700 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 transition duration-200 resize-none"
                                rows={3}
                                disabled={isRefining}
                            />
                            <div className="flex gap-4 mt-3">
                                <button
                                    type="submit"
                                    disabled={isRefining}
                                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 text-white font-bold py-2 px-5 rounded-lg transition"
                                >
                                    {isRefining ? 'Applying...' : 'Apply Refinements'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setRefiningIndex(null)}
                                    className="bg-slate-600 hover:bg-slate-500 text-white font-bold py-2 px-5 rounded-lg transition"
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                    {isRefining && <div className="mt-4"><Loader text="Applying magic..." /></div>}
                    {refineError && <div className="mt-4"><ErrorDisplay error={refineError} /></div>}
                </div>
            )}
        </div>
    );
};

export default LogoDesigner;