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

const PoseChanger: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [modelImage, setModelImage] = useState<{file: File, data: string, mimeType: string} | null>(null);
    const [resultImage, setResultImage] = useState<string | null>(null);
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
            setModelImage({ file, data, mimeType });
        }
    };
    
    const handleShare = async () => {
        if (!resultImage) return;
        try {
            const response = await fetch(resultImage);
            const blob = await response.blob();
            const file = new File([blob], `pose-changed.jpg`, { type: 'image/jpeg' });
            await navigator.share({
                title: `Pose Changer Result`, files: [file],
            });
        } catch (error) {
            console.error('Error sharing image:', error);
        }
    };

    const handleDownload = () => {
        if (!resultImage) return;
        const a = document.createElement('a');
        a.href = resultImage;
        a.download = `pose-changed.jpeg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!modelImage) {
            setError('Please upload an image of the model.');
            return;
        }
        if (!prompt) {
            setError('Please describe the new pose.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setResultImage(null);
        setLoadingMessage(IMAGE_LOADING_MESSAGES[0]);
        try {
            const fullPrompt = `Recreate the image with the person in a new pose: "${prompt}". Maintain the same clothing, character features, and background style.`;
            const result = await editImage(modelImage.data, modelImage.mimeType, fullPrompt);
            if (result) setResultImage(result);

        } catch (e: any) {
            let message = e.message || 'Failed to change pose.';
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
                <h2 className="text-4xl font-extrabold text-slate-100 tracking-tight">Pose Changer</h2>
                <p className="mt-2 text-lg text-slate-400 max-w-2xl mx-auto">Show your items on models in dynamic poses and angles.</p>
            </div>

            <form onSubmit={handleSubmit} className="mb-8 p-6 bg-slate-800/80 rounded-xl border border-slate-700">
                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">1. Upload Image of Model</label>
                        <label htmlFor="model-upload" className="cursor-pointer group block w-full aspect-square rounded-lg border-2 border-dashed border-slate-600 hover:border-indigo-500 transition-colors flex items-center justify-center text-center p-4 bg-slate-900">
                           {modelImage ? (
                                <img src={URL.createObjectURL(modelImage.file)} alt="Model" className="max-w-full max-h-full object-contain rounded-md" />
                           ) : (
                                <div className="text-slate-400 group-hover:text-indigo-400">
                                   <UploadIcon className="w-10 h-10 mx-auto mb-2" />
                                   <span>Click to upload</span>
                                </div>
                           )}
                        </label>
                        <input id="model-upload" type="file" accept="image/*" onChange={handleFileChange} className="sr-only" disabled={isLoading} />
                    </div>
                     <div>
                        <label htmlFor="pose-prompt" className="block text-sm font-medium text-slate-300 mb-2">2. Describe New Pose</label>
                        <textarea
                            id="pose-prompt"
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            placeholder="e.g., jumping in the air, arms outstretched"
                            className="w-full h-40 p-4 bg-slate-900 border border-slate-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none"
                            disabled={isLoading}
                        />
                    </div>
                </div>
                <button
                    type="submit"
                    disabled={isLoading || !modelImage}
                    className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition duration-300"
                >
                    {isLoading ? 'Changing Pose...' : 'Generate New Pose'}
                </button>
            </form>

            {isLoading && <Loader text={loadingMessage}/>}
            {error && <ErrorDisplay error={error} />}
            
            {resultImage && (
                <div className="flex flex-col items-center animate-fade-in">
                    <h3 className="text-2xl font-semibold mb-4 text-center">New Pose Generated!</h3>
                    <div className="bg-slate-800 rounded-lg overflow-hidden border border-slate-700 max-w-lg">
                        <img src={resultImage} alt={`Model in new pose`} className="w-full h-auto object-contain" />
                    </div>
                    <div className="mt-4 text-center flex items-center justify-center gap-4">
                        <button onClick={handleShare} className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300">
                            <ShareIcon className="w-5 h-5" /> Share
                        </button>
                        <button onClick={handleDownload} className="inline-flex items-center gap-2 bg-slate-700 hover:bg-slate-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300">
                            <DownloadIcon className="w-5 h-5" /> Download
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PoseChanger;
