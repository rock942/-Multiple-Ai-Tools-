// FIX: Import React to provide the React namespace for types like React.ComponentType.
import React from 'react';

export enum ToolName {
    BrandKit = 'Brand Kit Design',
    LogoDesign = 'Logo Design',
    ExplainerVideo = 'Explainer Video',
    PublicServicePoster = 'Public Service Poster',
    Storyboard = 'Storyboard Images',
    MultiScriptAvatar = 'Multi Script Avatar',
    EducationalCartoon = 'Educational Cartoon',
    ProductDetails = 'Product Details',
    VirtualTryOn = 'Virtual Try-On',
    ProductPoster = 'Product Poster',
    PoseChanger = 'Pose Changer',
    PackagingDesign = 'Packaging Design',
    MascotDesign = 'Mascot Design',
}

export interface Tool {
    id: ToolName;
    name: string;
    description: string;
    icon: React.ComponentType<{ className?: string }>;
}

export interface BrandKit {
    companyName: string;
    palette: { name: string; hex: string }[];
    fonts: { primary: string; secondary: string };
    logoDescription: string;
}
