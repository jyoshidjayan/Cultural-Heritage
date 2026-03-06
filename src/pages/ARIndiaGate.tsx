import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { XR, createXRStore, IfInSessionMode, XRDomOverlay, useXRHitTest } from "@react-three/xr";
import * as THREE from "three";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const store = createXRStore();

function Reticle({ onPose }: { onPose: (m: THREE.Matrix4) => void }) {
  const mat = useMemo(() => new THREE.Matrix4(), []);
  const meshRef = useRef<THREE.Mesh>(null);
  (useXRHitTest as unknown as any)((results: any[], getWorldMatrix: (out: THREE.Matrix4, hit: any) => void) => {
    if (!results || results.length === 0) {
      if (meshRef.current) meshRef.current.visible = false;
      return;
    }
    getWorldMatrix(mat, results[0]);
    onPose(mat.clone());
    if (meshRef.current) {
      meshRef.current.visible = true;
      (meshRef.current as any).matrix.fromArray(mat.elements);
      (meshRef.current as any).matrix.decompose((meshRef.current as any).position, (meshRef.current as any).quaternion, (meshRef.current as any).scale);
    }
  }, "viewer", "plane");

  return (
    <mesh ref={meshRef} visible={false} rotation-x={-Math.PI / 2}>
      <ringGeometry args={[0.12, 0.15, 32]} />
      <meshBasicMaterial color="#00FF88" transparent opacity={0.85} />
    </mesh>
  );
}

const IndiaGateModel = ({ position, rotation }: { position: [number, number, number]; rotation: [number, number, number] }) => {
  const { scene } = useGLTF("/models/india_gate.glb");
  return <primitive object={scene} position={position} rotation={rotation} scale={[0.5, 0.5, 0.5]} />;
};

const ARScene = () => {
  const [previewM, setPreviewM] = useState<THREE.Matrix4 | null>(null);
  const [placedM, setPlacedM] = useState<THREE.Matrix4 | null>(null);
  const { scene } = useGLTF("/models/india_gate.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  useEffect(() => {
    if (placedM && model) {
      (model as any).matrixAutoUpdate = false;
      (model as any).visible = true;
      (model as any).matrix.copy(placedM);
      (model as any).scale.setScalar(0.5);
      (model as any).updateMatrix();
    }
  }, [placedM, model]);
  return (
    <>
      <ambientLight intensity={1.2} />
      <Reticle onPose={(m) => setPreviewM(m)} />
      {placedM && <primitive object={model} />}
      {/* Placement handled via overlay button below */}
      <IfInSessionMode allow="immersive-ar">
        <XRDomOverlay style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', pointerEvents: 'none' }}>
          <button
            style={{ marginBottom: 24, pointerEvents: 'auto', padding: '10px 16px', borderRadius: 12, background: 'rgba(0,0,0,0.6)', color: '#fff', border: '1px solid rgba(255,255,255,0.2)' }}
            onClick={() => previewM && setPlacedM(previewM.clone())}
          >
            Place
          </button>
        </XRDomOverlay>
      </IfInSessionMode>
    </>
  );
};

const ARIndiaGate = () => {
  const navigate = useNavigate();
  // Fallback: open model-viewer overlay if WebXR isn't available (or blocked by HTTP)
  const openModelViewer = async () => {
    if (!customElements.get('model-viewer')) {
      await new Promise<void>((res, rej) => {
        const s = document.createElement('script');
        s.type = 'module';
        s.src = 'https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js';
        s.onload = () => res();
        s.onerror = rej;
        document.head.appendChild(s);
      });
    }
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:#000;z-index:9999;';
    const mv = document.createElement('model-viewer');
    mv.setAttribute('src', '/models/india_gate.glb');
    mv.setAttribute('ar', '');
    mv.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
    mv.setAttribute('ios-src', '/models/india_gate.usdz');
    mv.setAttribute('camera-controls', '');
    mv.style.cssText = 'width:100%;height:100%';
    const close = document.createElement('button');
    close.textContent = '×';
    close.style.cssText = 'position:absolute;top:16px;right:16px;width:40px;height:40px;border-radius:50%;border:none;background:#fff;font-size:24px;z-index:10000;';
    close.onclick = () => overlay.remove();
    overlay.appendChild(mv);
    overlay.appendChild(close);
    document.body.appendChild(overlay);
  };

  return (
    <div className="fixed inset-0 bg-black touch-pan-y">
      <Canvas gl={{ antialias: true, alpha: true }} className="!w-screen !h-screen">
        <XR store={store}>
          <ARScene />
        </XR>
      </Canvas>
      <div className="absolute top-3 left-3 right-3 md:top-4 md:left-4 md:right-4 flex justify-between items-center gap-2">
        <div className="px-2.5 py-2 rounded-lg bg-white/10 text-white text-xs md:text-sm border border-white/20 max-w-[70%] md:max-w-none">
          Move your phone to detect a surface, then tap Place.
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            className="bg-white/10 border-white/20 text-white px-3 py-2 text-xs md:text-sm"
            onClick={async () => {
              try {
                const xr: any = (navigator as any).xr;
                const supported = await xr?.isSessionSupported?.('immersive-ar');
                if (supported) {
                  await (store as any).enterAR?.({ mode: 'immersive-ar', requiredFeatures: ['hit-test'], optionalFeatures: ['dom-overlay'], domOverlay: { root: document.body } });
                } else {
                  await openModelViewer();
                }
              } catch {
                await openModelViewer();
              }
            }}
          >
            Start AR
          </Button>
          <Button variant="outline" className="bg-white/10 border-white/20 text-white px-3 py-2 text-xs md:text-sm" onClick={() => navigate(-1)}>
            Exit
          </Button>
        </div>
      </div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/80 text-xs md:hidden bg-black/40 px-3 py-1.5 rounded-full border border-white/10">
        Tip: Use good light and contrast for better plane detection.
      </div>
    </div>
  );
};

export default ARIndiaGate;

useGLTF.preload("/models/india_gate.glb");
