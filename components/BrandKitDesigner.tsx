import React, { useState, useEffect } from 'react';
import { generateBrandKit, generateImages } from '../services/geminiService';
import { BrandKit } from '../types';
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

const BrandKitDesigner: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [brandKit, setBrandKit] = useState<BrandKit | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [logoImages, setLogoImages] = useState<string[]>([]);
    const [isLogoLoading, setIsLogoLoading] = useState(false);
    const [logoError, setLogoError] = useState<string | null>(null);
    const [logoLoadingMessage, setLogoLoadingMessage] = useState(IMAGE_LOADING_MESSAGES[0]);

    useEffect(() => {
        let interval: number;
        if (isLogoLoading) {
            let messageIndex = 0;
            interval = window.setInterval(() => {
                messageIndex = (messageIndex + 1) % IMAGE_LOADING_MESSAGES.length;
                setLogoLoadingMessage(IMAGE_LOADING_MESSAGES[messageIndex]);
            }, 4000);
        }
        return () => clearInterval(interval);
    }, [isLogoLoading]);

    const getBrandKitText = () => {
        if (!brandKit) return '';
        return `
Brand Kit for: ${brandKit.companyName}

🎨 Color Palette:
${brandKit.palette.map(c => `- ${c.name} (${c.hex})`).join('\n')}

✒️ Fonts:
- Primary: ${brandKit.fonts.primary}
- Secondary: ${brandKit.fonts.secondary}

💡 Logo Concept:
${brandKit.logoDescription}
        `.trim();
    };

    const handleShare = async () => {
        if (!brandKit) return;
        const textToShare = getBrandKitText();

        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Brand Kit for ${brandKit.companyName}`,
                    text: textToShare,
                });
            } catch (error) {
                console.error('Error sharing:', error);
            }
        } else {
            navigator.clipboard.writeText(textToShare).then(() => alert('Brand kit details copied to clipboard!'));
        }
    };
    
    const handleDownload = () => {
        if (!brandKit) return;
        const textToDownload = getBrandKitText();
        const blob = new Blob([textToDownload], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${brandKit.companyName.toLowerCase().replace(/\s+/g, '-')}-brand-kit.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleGenerateLogos = async () => {
        if (!brandKit?.logoDescription) return;

        setIsLogoLoading(true);
        setLogoError(null);
        setLogoImages([]);
        setLogoLoadingMessage(IMAGE_LOADING_MESSAGES[0]);
        try {
            const logoPrompt = `A professional logo for a company. The design should be inspired by: "${brandKit.logoDescription}". Minimalist, vector, flat design, on a plain white background.`;
            const result = await generateImages(logoPrompt, 4);
            setLogoImages(result);
        } catch(e: any) {
            let message = e.message || 'Failed to generate logos.';
            try {
                const errorObj = JSON.parse(message);
                if (errorObj?.error?.message) {
                    message = errorObj.error.message;
                }
            } catch (_) {}
            setLogoError(message);
            console.error(e);
        }
        setIsLogoLoading(false);
    };

    const handleShareLogo = async (imgSrc: string, index: number) => {
        if (!navigator.share) {
            alert('Share functionality is not supported on your browser.');
            return;
        }
        try {
            const response = await fetch(imgSrc);
            const blob = await response.blob();
            const file = new File([blob], `logo-${index + 1}.jpg`, { type: 'image/jpeg' });
            await navigator.share({
                title: `Logo Design for ${brandKit?.companyName}`,
                text: `Check out this logo I designed with Creative Suite AI!`,
                files: [file],
            });
        } catch (error) {
            console.error('Error sharing logo:', error);
        }
    };

    const handleDownloadLogo = (imgSrc: string, index: number) => {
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
            setError('Please enter a description for your business.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setBrandKit(null);
        setLogoImages([]);
        setLogoError(null);

        try {
            const result = await generateBrandKit(prompt);
            setBrandKit(result);
        } catch (e: any) {
            let message = e.message || 'Failed to generate brand kit.';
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
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Brand Kit Design</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Create a complete brand visual identity kit for your business.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="mb-8">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., A cozy, eco-friendly coffee shop in a bustling city that serves artisanal pastries."
                    className="w-full p-4 bg-slate-800 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                    rows={4}
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading}
                    className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                    {isLoading ? 'Designing...' : 'Generate Brand Kit'}
                </button>
            </form>

            {isLoading && <Loader text="Building your brand..."/>}
            {error && <ErrorDisplay error={error} />}
            {brandKit && (
                <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 animate-fade-in">
                    <h3 className="text-2xl font-bold mb-2 text-center">{brandKit.companyName}</h3>
                    <div className="space-y-6">
                        <div>
                            <h4 className="font-semibold text-lg mb-2 text-slate-300">Color Palette</h4>
                            <div className="flex flex-wrap gap-4">
                                {brandKit.palette.map((color, index) => (
                                    <div key={index} className="text-center">
                                        <div className="w-20 h-20 rounded-full border-2 border-slate-600" style={{ backgroundColor: color.hex }}></div>
                                        <p className="mt-2 text-sm font-medium">{color.name}</p>
                                        <p className="text-xs text-slate-400">{color.hex}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                         <div>
                            <h4 className="font-semibold text-lg mb-2 text-slate-300">Typography</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-slate-700 p-4 rounded-lg">
                                    <p className="text-xs text-slate-400 mb-1">Primary Font</p>
                                    <p className="text-2xl" style={{ fontFamily: brandKit.fonts.primary,  fontWeight: 700 }}>{brandKit.fonts.primary}</p>
                                </div>
                                <div className="bg-slate-700 p-4 rounded-lg">
                                    <p className="text-xs text-slate-400 mb-1">Secondary Font</p>
                                    <p className="text-lg" style={{ fontFamily: brandKit.fonts.secondary }}>{brandKit.fonts.secondary}</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h4 className="font-semibold text-lg mb-2 text-slate-300">Logo Concept</h4>
                            <p className="text-slate-400 bg-slate-700 p-4 rounded-lg">{brandKit.logoDescription}</p>
                             <div className="mt-4 text-center">
                                <button
                                    onClick={handleGenerateLogos}
                                    disabled={isLogoLoading}
                                    className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-2 px-5 rounded-lg transition duration-300"
                                >
                                    {isLogoLoading ? 'Generating...' : 'Generate Logo Ideas'}
                                </button>
                            </div>
                        </div>
                        {isLogoLoading && <div className="mt-4"><Loader text={logoLoadingMessage}/></div>}
                        {logoError && <div className="mt-4"><ErrorDisplay error={logoError}/></div>}
                        {logoImages.length > 0 && (
                            <div className="animate-fade-in">
                                <h4 className="font-semibold text-lg my-4 text-slate-300">Generated Logos</h4>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {logoImages.map((imgSrc, index) => (
                                        <div key={index} className="group relative bg-slate-700 rounded-lg overflow-hidden border border-slate-600">
                                            <img src={imgSrc} alt={`Logo concept ${index + 1}`} className="w-full h-auto object-cover aspect-square"/>
                                            <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                                <button onClick={() => handleShareLogo(imgSrc, index)} className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90">
                                                    <ShareIcon className="w-5 h-5"/>
                                                </button>
                                                <button onClick={() => handleDownloadLogo(imgSrc, index)} className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90">
                                                    <DownloadIcon className="w-5 h-5"/>
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="mt-8 pt-6 border-t border-slate-700 text-center flex items-center justify-center gap-4">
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

export default BrandKitDesigner;