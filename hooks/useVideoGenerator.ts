

import { useState, useCallback, useEffect } from 'react';
import { generateVideo } from '../services/geminiService';
import { VEO_LOADING_MESSAGES } from '../constants';

interface VideoGeneratorOptions {
    prompt: string;
    image?: { data: string, mimeType: string };
}

export const useVideoGenerator = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [loadingMessage, setLoadingMessage] = useState(VEO_LOADING_MESSAGES[0]);

    useEffect(() => {
        let interval: number;
        if (isLoading) {
            let messageIndex = 0;
            interval = window.setInterval(() => {
                messageIndex = (messageIndex + 1) % VEO_LOADING_MESSAGES.length;
                setLoadingMessage(VEO_LOADING_MESSAGES[messageIndex]);
            }, 7000);
        }
        return () => clearInterval(interval);
    }, [isLoading]);

    const generate = useCallback(async ({ prompt, image }: VideoGeneratorOptions) => {
        if (!prompt) {
            setError("Prompt cannot be empty.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setVideoUrl(null);
        setLoadingMessage(VEO_LOADING_MESSAGES[0]);

        try {
            const url = await generateVideo(prompt, image);
            setVideoUrl(url);
        } catch (e: any) {
            console.error(e);
            let message = e.message || "An unknown error occurred during video generation.";
            try {
                const errorObj = JSON.parse(message);
                if (errorObj?.error?.message) {
                    message = errorObj.error.message;
                }
            } catch (_) {
                // Not a json message
            }
            setError(message);
        } finally {
            setIsLoading(false);
        }
    }, []);

    return { isLoading, error, videoUrl, loadingMessage, generate };
};