import { GoogleGenAI, Type, GenerateContentResponse, Modality } from "@google/genai";

// FIX: To resolve a TypeScript type conflict, the 'aistudio' property on the global Window object
// now uses a named interface 'AIStudio' instead of an inline type, ensuring consistency across declarations.
declare global {
    interface AIStudio {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    }
    interface Window {
      aistudio?: AIStudio;
    }
}

// This key is provided as a fallback to ensure the application is functional,
// as requested by the user to fix a problem where no API key was available.
const FALLBACK_API_KEY = 'AIzaSyDA-ui-6d-QaK7jhS5rmws6m5x9qY4F_WA';


const checkAndGetAIClient = async (): Promise<GoogleGenAI> => {
    if (typeof window.aistudio === 'undefined') {
        // Fallback for environments where aistudio is not available
        return new GoogleGenAI({ apiKey: (process.env.API_KEY || FALLBACK_API_KEY) });
    }

    try {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        if (!hasKey) {
            await window.aistudio.openSelectKey();
        }
    } catch (e) {
        console.error("Error with aistudio key selection, falling back. ", e);
    }
    // Re-create client to ensure it uses the latest key from aistudio, with a fallback.
    const apiKey = process.env.API_KEY || FALLBACK_API_KEY;
    if (!apiKey) {
        // This case is unlikely now but kept for robustness.
        throw new Error("API key not available after selection. Please select a key and refresh.");
    }
    return new GoogleGenAI({ apiKey });
}

export const generateBrandKit = async (prompt: string) => {
    const ai = new GoogleGenAI({ apiKey: (process.env.API_KEY || FALLBACK_API_KEY) });
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Generate a brand kit for a company described as: "${prompt}". The brand kit should include a company name, a color palette with 5 colors (including name and hex code), primary and secondary font suggestions, and a detailed description for a logo.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    companyName: { type: Type.STRING },
                    palette: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING },
                                hex: { type: Type.STRING }
                            },
                            required: ["name", "hex"]
                        }
                    },
                    fonts: {
                        type: Type.OBJECT,
                        properties: {
                            primary: { type: Type.STRING },
                            secondary: { type: Type.STRING }
                        },
                        required: ["primary", "secondary"]
                    },
                    logoDescription: { type: Type.STRING }
                },
                required: ["companyName", "palette", "fonts", "logoDescription"]
            }
        }
    });
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr);
};


export const generateImages = async (prompt: string, count: number = 4, aspectRatio: '1:1' | '3:4' | '4:3' | '9:16' | '16:9' = '1:1') => {
    const ai = new GoogleGenAI({ apiKey: (process.env.API_KEY || FALLBACK_API_KEY) });
    const response = await ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: prompt,
        config: {
            numberOfImages: count,
            outputMimeType: 'image/jpeg',
            aspectRatio: aspectRatio,
        },
    });
    return response.generatedImages.map(img => `data:image/jpeg;base64,${img.image.imageBytes}`);
};

export const editImage = async (base64ImageData: string, mimeType: string, prompt: string) => {
    const ai = new GoogleGenAI({ apiKey: (process.env.API_KEY || FALLBACK_API_KEY) });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
          responseModalities: [Modality.IMAGE],
      },
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData?.data) {
        return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
      }
    }
    throw new Error("Image editing failed to produce an image.");
};

export const generateImageFromTwoImages = async (
    baseImage: { data: string; mimeType: string },
    overlayImage: { data: string; mimeType: string },
    prompt: string
) => {
    const ai = new GoogleGenAI({ apiKey: (process.env.API_KEY || FALLBACK_API_KEY) });
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
            parts: [
                { inlineData: baseImage },
                { inlineData: overlayImage },
                { text: prompt },
            ],
        },
        config: {
            responseModalities: [Modality.IMAGE],
        },
    });

    for (const part of response.candidates[0].content.parts) {
        if (part.inlineData?.data) {
            return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
    }
    throw new Error('Image generation failed to produce an image.');
};


export const generateVideo = async (prompt: string, image?: { data: string, mimeType: string }) => {
    const ai = await checkAndGetAIClient();

    let operation;
    if (image) {
         operation = await ai.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            prompt,
            image: {
                imageBytes: image.data,
                mimeType: image.mimeType,
            },
            config: {
                numberOfVideos: 1,
                resolution: '720p',
                aspectRatio: '16:9'
            }
        });
    } else {
        operation = await ai.models.generateVideos({
            model: 'veo-3.1-fast-generate-preview',
            prompt: prompt,
            config: {
                numberOfVideos: 1,
                resolution: '720p',
                aspectRatio: '16:9',
            },
        });
    }

    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        try {
            operation = await ai.operations.getVideosOperation({ operation: operation });
        } catch (e: any) {
            // FIX: Add check for window.aistudio to prevent runtime error if it's not available.
             if (window.aistudio && e.message.includes("Requested entity was not found.")) {
                 // This can happen if the key is invalid or permissions changed.
                 // Force user to re-select key.
                 await window.aistudio.openSelectKey();
                 throw new Error("API Key seems to be invalid. Please select a valid key and try again.");
             }
             throw e; // re-throw other errors
        }
    }

    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
    if (!downloadLink) {
        throw new Error("Video generation failed to produce a valid URI.");
    }

    const apiKeyForFetch = process.env.API_KEY || FALLBACK_API_KEY;
    const videoResponse = await fetch(`${downloadLink}&key=${apiKeyForFetch}`);
    if (!videoResponse.ok) {
        throw new Error("Failed to download the generated video.");
    }

    const videoBlob = await videoResponse.blob();
    return URL.createObjectURL(videoBlob);
};
