import React, { useState, useRef, useCallback } from 'react';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { Suspense } from "react";
import { Button } from '@/components/ui/button';
import { Maximize, Minimize, ZoomIn, ZoomOut, RotateCcw, X } from 'lucide-react';
import { HeritageSite } from '@/data/heritageSites';
import { useLanguage } from '@/contexts/LanguageContext';

interface FullscreenViewerProps {
  site: HeritageSite;
  ModelComponent: React.ComponentType;
  isOpen: boolean;
  onClose: () => void;
}

export const FullscreenViewer: React.FC<FullscreenViewerProps> = ({
  site,
  ModelComponent,
  isOpen,
  onClose
}) => {
  const [cameraDistance, setCameraDistance] = useState(8);
  const controlsRef = useRef<any>(null);
  const { t } = useLanguage();

  const handleZoomIn = useCallback(() => {
    setCameraDistance(prev => Math.max(3, prev - 1));
  }, []);

  const handleZoomOut = useCallback(() => {
    setCameraDistance(prev => Math.min(20, prev + 1));
  }, []);

  const handleReset = useCallback(() => {
    setCameraDistance(8);
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col">
      {/* Header */}
      <div className="bg-black/80 backdrop-blur-sm p-4 flex justify-between items-center text-white">
        <div>
          <h2 className="text-xl font-bold">{site.name}</h2>
          <p className="text-sm text-white/70">{site.location}</p>
        </div>
        
        {/* Controls */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            onClick={handleZoomIn}
            className="bg-white/10 border-white/20 hover:bg-white/20 text-white"
          >
            <ZoomIn className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={handleZoomOut}
            className="bg-white/10 border-white/20 hover:bg-white/20 text-white"
          >
            <ZoomOut className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={handleReset}
            className="bg-white/10 border-white/20 hover:bg-white/20 text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="icon"
            onClick={onClose}
            className="bg-white/10 border-white/20 hover:bg-white/20 text-white"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* 3D Viewer */}
      <div className="flex-1">
        <Canvas camera={{ position: [cameraDistance, 5, cameraDistance], fov: 50 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.6} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -5]} intensity={0.3} />
            
            <ModelComponent />
            
            <OrbitControls 
              ref={controlsRef}
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={3}
              maxDistance={20}
              maxPolarAngle={Math.PI / 2}
            />
            
            {/* Enhanced skybox */}
            <Environment preset="city" />
          </Suspense>
        </Canvas>
      </div>

      {/* Footer Instructions */}
      <div className="bg-black/80 backdrop-blur-sm p-4 text-center text-white/70 text-sm">
        Click and drag to rotate • Right-click to pan • Scroll to zoom • Use controls above for precise adjustments
      </div>
    </div>
  );
};