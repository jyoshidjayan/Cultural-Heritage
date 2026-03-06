import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Smartphone, Monitor } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { HeritageSite } from '@/data/heritageSites';

interface ARViewerProps {
  site: HeritageSite;
}

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'a-scene': any;
      'a-marker': any;
      'a-box': any;
      'a-text': any;
      'a-entity': any;
      'a-camera': any;
      'model-viewer': any;
    }
  }
}

export const ARViewer: React.FC<ARViewerProps> = ({ site }) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isARSupported, setIsARSupported] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    // Check if device is mobile
    const checkMobile = () => {
      setIsMobile(/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent));
    };

    // Check WebXR support
    const checkARSupport = async () => {
      if ('xr' in navigator) {
        try {
          const isSupported = await (navigator as any).xr?.isSessionSupported('immersive-ar');
          setIsARSupported(isSupported);
        } catch (error) {
          setIsARSupported(false);
        }
      }
    };

    checkMobile();
    checkARSupport();
  }, []);

  const handleARView = async () => {
    try {
      // If Taj Mahal or India Gate and mobile, navigate to dedicated WebXR route
      const isTaj = site.id === 'taj-mahal';
      const isIndiaGate = site.id === 'gateway-of-india';
      const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      
      if (isTaj && isMobileDevice) {
        window.location.href = '/ar/taj';
        return;
      }
      
      if (isIndiaGate && isMobileDevice) {
        window.location.href = '/ar/india-gate';
        return;
      }
      
      // If Taj Mahal or India Gate, use model-viewer WebXR/Scene Viewer for realistic AR placement
      if (site.id === 'taj-mahal' || site.id === 'gateway-of-india') {
        const ensureScript = (src: string): Promise<void> => {
          return new Promise((resolve, reject) => {
            // Guard: avoid duplicate loads
            if ((window as any).ModelViewerElement || customElements.get('model-viewer')) {
              resolve();
              return;
            }
            const script = document.createElement('script');
            script.type = 'module';
            script.src = src;
            script.onload = () => resolve();
            script.onerror = reject;
            document.head.appendChild(script);
          });
        };

        await ensureScript('https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js');

        const overlay = document.createElement('div');
        overlay.style.cssText = `
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          background: #000;
          z-index: 9999;
        `;

        const mv: any = document.createElement('model-viewer');
        const modelPath = site.id === 'taj-mahal' ? '/models/taj_mahal.glb' : '/models/india_gate.glb';
        mv.setAttribute('src', modelPath);
        mv.setAttribute('ar', '');
        mv.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
        mv.setAttribute('camera-controls', '');
        mv.setAttribute('auto-rotate', '');
        mv.setAttribute('shadow-intensity', '1');
        mv.setAttribute('exposure', '1');
        mv.setAttribute('alt', site.name);
        mv.style.cssText = 'width: 100%; height: 100%; background: linear-gradient(180deg, #0b1020, #000)';

        const closeButton = document.createElement('button');
        closeButton.innerHTML = '×';
        closeButton.style.cssText = `
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(255,255,255,0.9);
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          font-size: 24px;
          cursor: pointer;
          z-index: 10000;
        `;
        closeButton.onclick = () => {
          if (overlay.parentElement) overlay.parentElement.removeChild(overlay);
        };

        overlay.appendChild(mv);
        overlay.appendChild(closeButton);
        document.body.appendChild(overlay);

        // Trigger built-in AR flow if available (Android Scene Viewer / WebXR)
        // Users can tap the AR button in the model-viewer UI; no extra code needed.
        return;
      }

      // Fallback: existing marker-based AR for other sites (mobile only)
      if (!isMobile) {
        alert(t('common.arNotSupported'));
        return;
      }

      const loadScript = (src: string): Promise<void> => {
        return new Promise((resolve, reject) => {
          // Guard duplicate
          const exists = Array.from(document.scripts).some(s => s.src === src);
          if (exists) return resolve();
          const script = document.createElement('script');
          script.src = src;
          script.onload = () => resolve();
          script.onerror = reject;
          document.head.appendChild(script);
        });
      };

      await loadScript('https://aframe.io/releases/1.6.0/aframe.min.js');
      await loadScript('https://cdn.jsdelivr.net/gh/AR-js-org/AR.js@3.4.5/aframe/build/aframe-ar.js');

      const arContainer = document.createElement('div');
      arContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        z-index: 9999;
        background: black;
      `;

      const arScene = document.createElement('a-scene');
      arScene.setAttribute('embedded', '');
      arScene.setAttribute('arjs', 'sourceType: webcam; debugUIEnabled: false;');

      const marker = document.createElement('a-marker');
      marker.setAttribute('preset', 'hiro');

      const model = document.createElement('a-box');
      model.setAttribute('position', '0 0.5 0');
      model.setAttribute('material', 'color: #8B4513;');
      model.setAttribute('animation', 'property: rotation; to: 0 360 0; loop: true; dur: 2000');

      const text = document.createElement('a-text');
      text.setAttribute('value', site.name);
      text.setAttribute('position', '0 1.5 0');
      text.setAttribute('align', 'center');
      text.setAttribute('color', 'white');

      marker.appendChild(model);
      marker.appendChild(text);

      const camera = document.createElement('a-entity');
      camera.setAttribute('camera', '');

      arScene.appendChild(marker);
      arScene.appendChild(camera);

      const closeButton = document.createElement('button');
      closeButton.innerHTML = '×';
      closeButton.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: rgba(255,255,255,0.9);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        font-size: 24px;
        cursor: pointer;
        z-index: 10000;
      `;
      closeButton.onclick = () => {
        if (arContainer.parentElement) arContainer.parentElement.removeChild(arContainer);
        arScene.remove();
      };

      arContainer.appendChild(arScene);
      arContainer.appendChild(closeButton);
      document.body.appendChild(arContainer);

    } catch (error) {
      console.error('AR initialization failed:', error);
      alert('AR feature is not available on this device');
    }
  };

  return (
    <Button
      onClick={handleARView}
      variant="outline"
      className="w-full mt-4 border-primary/20 hover:bg-primary/10"
    >
      {isMobile ? (
        <Smartphone className="h-4 w-4 mr-2" />
      ) : (
        <Monitor className="h-4 w-4 mr-2" />
      )}
      {t('explore.viewInAR')}
    </Button>
  );
};