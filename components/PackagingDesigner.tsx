import React, { useState, useEffect } from 'react';
import { editImage } from '../services/geminiService';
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

const UploadIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5" />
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

const PackagingDesigner: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [productImage, setProductImage] = useState<{file: File, data: string, mimeType: string} | null>(null);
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

    const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const { data, mimeType } = await fileToGenerativePart(file);
            setProductImage({ file, data, mimeType });
        }
    };
    
    const handleShare = async (imgSrc: string, index: number) => {
        if (!navigator.share) {
            alert('Share functionality is not supported on your browser.');
            return;
        }
        try {
            const response = await fetch(imgSrc);
            const blob = await response.blob();
            const file = new File([blob], `packaging-${index + 1}.jpg`, { type: 'image/jpeg' });
            await navigator.share({
                title: `Packaging Design ${index + 1}`, files: [file],
            });
        } catch (error) {
            console.error('Error sharing image:', error);
        }
    };

    const handleDownload = (imgSrc: string, index: number) => {
        const a = document.createElement('a');
        a.href = imgSrc;
        a.download = `packaging-design-${index + 1}.jpeg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!productImage) {
            setError('Please upload a product image.');
            return;
        }
        if (!prompt) {
            setError('Please describe the desired packaging style.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setImages([]);
        setLoadingMessage(IMAGE_LOADING_MESSAGES[0]);
        try {
            const fullPrompt = `Based on the provided product image, design a product packaging box. The style should be: "${prompt}". Show the packaging from multiple angles.`;
            const result = await editImage(productImage.data, productImage.mimeType, fullPrompt);
            // editImage returns a single image, let's adapt to generate more later if needed
            if (result) setImages([result]); 

        } catch (e: any) {
            let message = e.message || 'Failed to generate packaging.';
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
        <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Packaging Design</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Design custom packaging based on your product image.</p>
            </div>

            <form onSubmit={handleSubmit} className="mb-8 p-6 bg-slate-800/80 rounded-xl border border-slate-700">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">1. Upload Product Image</label>
                        <label htmlFor="product-upload" className="cursor-pointer group block w-full aspect-square rounded-lg border-2 border-dashed border-slate-600 hover:border-indigo-500 transition-colors flex items-center justify-center text-center p-4 bg-slate-900">
                           {productImage ? (
                                <img src={URL.createObjectURL(productImage.file)} alt="Product" className="max-w-full max-h-full object-contain rounded-md" />
                           ) : (
                                <div className="text-slate-400 group-hover:text-indigo-400">
                                   <UploadIcon className="w-10 h-10 mx-auto mb-2" />
                                   <span>Click to upload</span>
                                </div>
                           )}
                        </label>
                        <input id="product-upload" type="file" accept="image/*" onChange={handleFileChange} className="sr-only" disabled={isLoading} />
                    </div>
                     <div>
                        <label htmlFor="style-prompt" className="block text-sm font-medium text-slate-300 mb-2">2. Describe Packaging Style</label>
                        <textarea
                            id="style-prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., minimalist and eco-friendly with pastel colors"
                            className="w-full h-40 p-4 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                            disabled={isLoading}
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    disabled={isLoading || !productImage}
                    className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                    {isLoading ? 'Designing...' : 'Generate Packaging'}
                </button>
            </form>

            {isLoading && <Loader text={loadingMessage}/>}
            {error && <ErrorDisplay error={error} />}
            
            {images.length > 0 && (
                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-in">
                    {images.map((imgSrc, index) => (
                        <div key={index} className="group relative bg-slate-800 rounded-lg overflow-hidden border border-slate-700">
                             <img src={imgSrc} alt={`Packaging concept ${index + 1}`} className="w-full h-auto object-cover aspect-square" />
                             <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                <button
                                    onClick={() => handleShare(imgSrc, index)}
                                    className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90"
                                    aria-label="Share design"
                                >
                                    <ShareIcon className="w-5 h-5"/>
                                </button>
                                <button
                                    onClick={() => handleDownload(imgSrc, index)}
                                    className="p-2 bg-indigo-600/80 hover:bg-indigo-500/80 rounded-full text-white transition-transform transform-gpu group-hover:scale-100 scale-90"
                                    aria-label="Download design"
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

export default PackagingDesigner;
