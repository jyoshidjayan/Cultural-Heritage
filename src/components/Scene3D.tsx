import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Box, Sphere, Cylinder, useGLTF } from "@react-three/drei";
import { Suspense, useMemo } from "react";
import { HeritageSite } from "@/data/heritageSites";

interface Scene3DProps {
  site: HeritageSite;
}

// 3D model components
const TajMahalModel = () => {
  const { scene } = useGLTF("/models/taj_mahal.glb");
  return <primitive object={scene} scale={[2, 2, 2]} position={[0, -1, 0]} />;
};

const RedFortModel = () => {
  return (
    <group>
      {/* Main fort walls */}
      <Box args={[6, 2, 4]} position={[0, 1, 0]}>
        <meshStandardMaterial color="#8B4513" metalness={0.1} roughness={0.8} />
      </Box>
      
      {/* Towers */}
      {[[-2.5, 0, -1.5], [2.5, 0, -1.5], [-2.5, 0, 1.5], [2.5, 0, 1.5]].map((pos, i) => (
        <Cylinder key={i} args={[0.4, 0.4, 2.5]} position={pos as [number, number, number]}>
          <meshStandardMaterial color="#A0522D" metalness={0.1} roughness={0.8} />
        </Cylinder>
      ))}
      
      {/* Central palace */}
      <Box args={[2, 1.5, 2]} position={[0, 2.75, 0]}>
        <meshStandardMaterial color="#CD853F" metalness={0.2} roughness={0.6} />
      </Box>
    </group>
  );
};

const QutubMinarModel = () => {
  return (
    <group>
      {/* Main minaret - tapering cylinder */}
      <Cylinder args={[0.3, 0.8, 6]} position={[0, 3, 0]}>
        <meshStandardMaterial color="#8B4513" metalness={0.1} roughness={0.8} />
      </Cylinder>
      
      {/* Base */}
      <Cylinder args={[1, 1, 1]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#A0522D" metalness={0.1} roughness={0.8} />
      </Cylinder>
      
      {/* Decorative bands */}
      {[1, 2, 3, 4, 5].map((height, i) => (
        <Cylinder key={i} args={[0.32 + (5-height)*0.1, 0.32 + (5-height)*0.1, 0.1]} position={[0, height, 0]}>
          <meshStandardMaterial color="#DEB887" metalness={0.3} roughness={0.5} />
        </Cylinder>
      ))}
    </group>
  );
};

const HawaMahalModel = () => {
  return (
    <group>
      {/* Main facade */}
      <Box args={[4, 4, 0.5]} position={[0, 2, 0]}>
        <meshStandardMaterial color="#FFB6C1" metalness={0.1} roughness={0.6} />
      </Box>
      
      {/* Windows grid */}
      {Array.from({length: 5}).map((_, row) =>
        Array.from({length: 6}).map((_, col) => (
          <Box 
            key={`${row}-${col}`} 
            args={[0.3, 0.3, 0.1]} 
            position={[-1.5 + col*0.6, 0.5 + row*0.7, 0.3]}
          >
            <meshStandardMaterial color="#8B4513" metalness={0.2} roughness={0.7} />
          </Box>
        ))
      )}
      
      {/* Crown-like top */}
      <Cylinder args={[0.5, 1, 1]} position={[0, 4.5, 0]}>
        <meshStandardMaterial color="#FF69B4" metalness={0.3} roughness={0.5} />
      </Cylinder>
    </group>
  );
};

const GatewayOfIndiaModel = () => {
  const { scene } = useGLTF("/models/india_gate.glb");
  return <primitive object={scene} scale={[2, 2, 2]} position={[0, -1, 0]} />;
};

const getModelComponent = (siteId: string) => {
  switch (siteId) {
    case "taj-mahal":
      return TajMahalModel;
    case "red-fort":
      return RedFortModel;
    case "qutub-minar":
      return QutubMinarModel;
    case "hawa-mahal":
      return HawaMahalModel;
    case "gateway-of-india":
      return GatewayOfIndiaModel;
    default:
      return TajMahalModel;
  }
};

export const Scene3D = ({ site }: Scene3DProps) => {
  const ModelComponent = useMemo(() => getModelComponent(site.id), [site.id]);

  return (
    <div className="h-64 md:h-96 w-full rounded-xl overflow-hidden bg-gradient-to-b from-sky-200 to-sky-100 dark:from-sky-900 dark:to-sky-800">
      <Canvas camera={{ position: [8, 5, 8], fov: 50 }}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.3} />
          
          <ModelComponent />
          
          <OrbitControls 
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={5}
            maxDistance={15}
            maxPolarAngle={Math.PI / 2}
          />
          
          {/* Enhanced skybox environment */}
          <Environment 
            preset="city"
            background
            blur={0.5}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};