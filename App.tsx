import React, { useState, Suspense, lazy } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ToolName } from './types';
import { Loader } from './components/Loader';

const Dashboard = lazy(() => import('./components/Dashboard'));
const BrandKitDesigner = lazy(() => import('./components/BrandKitDesigner'));
const LogoDesigner = lazy(() => import('./components/LogoDesigner'));
const ExplainerVideoCreator = lazy(() => import('./components/ExplainerVideoCreator'));
const PublicServicePosterCreator = lazy(() => import('./components/PublicServicePosterCreator'));
const StoryboardCreator = lazy(() => import('./components/StoryboardCreator'));
const MultiScriptAvatarCreator = lazy(() => import('./components/MultiScriptAvatarCreator'));
const EducationalCartoonCreator = lazy(() => import('./components/EducationalCartoonCreator'));
const ProductDetailsGenerator = lazy(() => import('./components/ProductDetailsGenerator'));
const VirtualTryOn = lazy(() => import('./components/VirtualTryOn'));
const ProductPosterCreator = lazy(() => import('./components/ProductPosterCreator'));
const PoseChanger = lazy(() => import('./components/PoseChanger'));
const PackagingDesigner = lazy(() => import('./components/PackagingDesigner'));
const MascotDesigner = lazy(() => import('./components/MascotDesigner'));


const App: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolName | 'dashboard'>('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const renderContent = () => {
    switch (activeTool) {
      case ToolName.BrandKit:
        return <BrandKitDesigner />;
      case ToolName.LogoDesign:
        return <LogoDesigner />;
      case ToolName.ExplainerVideo:
        return <ExplainerVideoCreator />;
      case ToolName.PublicServicePoster:
        return <PublicServicePosterCreator />;
      case ToolName.Storyboard:
        return <StoryboardCreator />;
      case ToolName.MultiScriptAvatar:
        return <MultiScriptAvatarCreator />;
      case ToolName.EducationalCartoon:
        return <EducationalCartoonCreator />;
      case ToolName.ProductDetails:
        return <ProductDetailsGenerator />;
      case ToolName.VirtualTryOn:
        return <VirtualTryOn />;
      case ToolName.ProductPoster:
        return <ProductPosterCreator />;
      case ToolName.PoseChanger:
        return <PoseChanger />;
      case ToolName.PackagingDesign:
        return <PackagingDesigner />;
      case ToolName.MascotDesign:
        return <MascotDesigner />;
      case 'dashboard':
      default:
        return <Dashboard setActiveTool={setActiveTool} />;
    }
  };
  
  const handleSetTool = (tool: ToolName | 'dashboard') => {
    setActiveTool(tool);
    setIsMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      <Header onMenuClick={() => setIsMenuOpen(true)} />
      <Sidebar 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        activeTool={activeTool} 
        setActiveTool={handleSetTool} 
      />
      <main className="pt-24 p-4 sm:p-6 md:p-8">
        <Suspense fallback={<div className="flex items-center justify-center h-full"><Loader /></div>}>
          {renderContent()}
        </Suspense>
      </main>
    </div>
  );
};

export default App;
