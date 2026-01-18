

import React from 'react';
import { Tool, ToolName } from './types';

const PaletteIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.5A2.25 2.25 0 0 1 5.25 2.25h13.5A2.25 2.25 0 0 1 21 4.5v12.75a2.25 2.25 0 0 1-2.25 2.25H5.25a2.25 2.25 0 0 1-2.25-2.25v-2.25m3.34-17.025a2.25 2.25 0 0 0-3.182-3.182L2.25 3.75v13.5a2.25 2.25 0 0 0 2.25 2.25h13.5a2.25 2.25 0 0 0 2.25-2.25V3.75l-3.359-3.359a2.25 2.25 0 0 0-3.182 0z" />
    </svg>
);

const BrushIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.475 2.475-3 3 0 0 0 1.128 5.78C4.47 23.102 4.984 23 5.5 23c.516 0 1.03.102 1.5.304a3 3 0 0 0 5.78-1.128c.102-.516.304-1.03.304-1.5 0-.516-.102-1.03-.304-1.5Zm-8.458-6.422a3 3 0 0 0-1.128-5.78 2.25 2.25 0 0 1-2.475-2.475-3 3 0 0 0-5.78-1.128C.9 1.02 1 1.534 1 2.05c0 .516.102 1.03.304 1.5A3 3 0 0 0 2.422 9.35c.516.102 1.03.304 1.5.304.516 0 1.03-.102 1.5-.304Zm6.422-8.458a3 3 0 0 0-5.78-1.128 2.25 2.25 0 0 1-2.475-2.475-3 3 0 0 0-1.128-5.78C16.47.9 16.984 1 17.5 1c.516 0 1.03-.102 1.5-.304a3 3 0 0 0 1.128 5.78c.102.516.304 1.03.304 1.5 0 .516-.102 1.03-.304 1.5Zm-4.288 12.353a3 3 0 0 0 5.78 1.128 2.25 2.25 0 0 1 2.475 2.475 3 3 0 0 0 1.128 5.78c.516-.102 1.03-.304 1.5-.304.516 0 1.03.102 1.5.304a3 3 0 0 0 5.78-1.128c.102-.516.304-1.03.304-1.5s-.102-1.03-.304-1.5a3 3 0 0 0-5.78-1.128c-.516.102-1.03.304-1.5.304s-1.03-.102-1.5-.304Z" />
    </svg>
);

const VideoIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9A2.25 2.25 0 0 0 13.5 5.25h-9A2.25 2.25 0 0 0 2.25 7.5v9A2.25 2.25 0 0 0 4.5 18.75Z" />
    </svg>
);

const AnnouncementIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.34 15.84c-.688 0-1.25- .563-1.25-1.25s.563-1.25 1.25-1.25 1.25.563 1.25 1.25-.563 1.25-1.25 1.25Zm0 0h.01M6.17 19.5c-1.31 0-2.38-1.06-2.38-2.38v-8.24c0-1.31 1.07-2.38 2.38-2.38h11.66c1.31 0 2.38 1.07 2.38 2.38v8.24c0 1.32-1.07 2.38-2.38 2.38H6.17Zm0-2.38h11.66v-8.24H6.17v8.24Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.09 10.75a1.25 1.25 0 1 1-2.5 0 1.25 1.25 0 0 1 2.5 0Z" />
    </svg>
);

const FilmIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 3v18M18 3v18M3 6h18M3 18h18M7.5 3v1.5M7.5 19.5v1.5M16.5 3v1.5M16.5 19.5v1.5M3 9h18M3 15h18" />
    </svg>
);

const UserGroupIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.75-5.418c.5-1.58.5-3.32 0-4.9a9.094 9.094 0 0 0-3.75-5.418m-12 0A9.094 9.094 0 0 0 2.25 8.4a9.094 9.094 0 0 0 0 7.2c.5 1.58 1.5 2.92 3.75 5.418m.75-12.954a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5m0-4.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5m10.5 4.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5m0-4.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5M12 21a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5m0-4.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5" />
    </svg>
);

const BookOpenIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25" />
    </svg>
);

const ProductDetailsIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
    </svg>
);

const VirtualTryOnIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 10.5V4.5m0 0a2.25 2.25 0 0 1 4.5 0v6m-4.5 0a2.25 2.25 0 0 0-4.5 0v6a2.25 2.25 0 0 0 4.5 0v-6m0 0a2.25 2.25 0 0 1 4.5 0v6m-4.5 0a2.25 2.25 0 0 0 4.5 0v-6m-9 0a2.25 2.25 0 0 1 4.5 0v6a2.25 2.25 0 0 1-4.5 0v-6m13.5 0a2.25 2.25 0 0 1 4.5 0v6a2.25 2.25 0 0 1-4.5 0v-6" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5" />
    </svg>
);

const ProductPosterIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
);

const PoseChangerIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25 21 12m0 0-3.75 3.75M21 12H3m0 0 3.75-3.75M3 12l3.75 3.75" />
    </svg>
);

const PackagingDesignIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 7.5-9-5.25L3 7.5m18 0-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9.75L3 4.5m9 3-9 5.25" />
    </svg>
);

const MascotDesignIcon: React.FC<{className?: string}> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm6 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
    </svg>
);

export const TOOLS: Tool[] = [
    {
        id: ToolName.BrandKit,
        name: 'Brand Kit Design',
        description: 'Create a complete brand visual identity kit for your business.',
        icon: PaletteIcon,
    },
    {
        id: ToolName.LogoDesign,
        name: 'Logo Design',
        description: 'Design multiple logos in various styles from your text.',
        icon: BrushIcon,
    },
    {
        id: ToolName.ExplainerVideo,
        name: 'Explainer Video',
        description: 'Create animation-driven short videos from your creative ideas.',
        icon: VideoIcon,
    },
    {
        id: ToolName.PublicServicePoster,
        name: 'Public Service Poster',
        description: 'Create professional public service posters from your ideas.',
        icon: AnnouncementIcon,
    },
    {
        id: ToolName.Storyboard,
        name: 'Storyboard Images',
        description: 'Create storyboard images from your story ideas.',
        icon: FilmIcon,
    },
    {
        id: ToolName.MultiScriptAvatar,
        name: 'Multi Script Avatar',
        description: 'Generate multiple videos of one character reading scripts.',
        icon: UserGroupIcon,
    },
    {
        id: ToolName.EducationalCartoon,
        name: 'Educational Cartoon',
        description: 'Create educational cartoon videos for kids under one minute.',
        icon: BookOpenIcon,
    },
    {
        id: ToolName.ProductDetails,
        name: 'Product Details',
        description: 'Generate detailed product close-ups and teaser highlights.',
        icon: ProductDetailsIcon,
    },
    {
        id: ToolName.VirtualTryOn,
        name: 'Virtual Try-On',
        description: 'Visualize your items on different models with virtual try-ons.',
        icon: VirtualTryOnIcon,
    },
    {
        id: ToolName.ProductPoster,
        name: 'Product Poster',
        description: 'Create professional marketing posters from your products.',
        icon: ProductPosterIcon,
    },
    {
        id: ToolName.PoseChanger,
        name: 'Pose Changer',
        description: 'Show your items on models in dynamic poses and angles.',
        icon: PoseChangerIcon,
    },
    {
        id: ToolName.PackagingDesign,
        name: 'Packaging Design',
        description: 'Design custom packaging based on your product image.',
        icon: PackagingDesignIcon,
    },
    {
        id: ToolName.MascotDesign,
        name: 'Mascot Design',
        description: 'Create a complete mascot design with multiple views and scenes.',
        icon: MascotDesignIcon,
    }
];

export const VEO_LOADING_MESSAGES = [
    "Warming up the digital canvas...",
    "Choreographing pixels into motion...",
    "Consulting with the muse of animation...",
    "Rendering your vision, frame by frame...",
    "This is taking a bit longer than usual, but good things come to those who wait.",
    "Almost there, adding the final touches...",
    "Finalizing the video masterpiece..."
];

export const IMAGE_LOADING_MESSAGES = [
    "Sketching out some ideas...",
    "Mixing the digital paints...",
    "Focusing the creative lens...",
    "Adding pixels of personality...",
    "Developing the concept...",
    "Bringing your vision to light..."
];
