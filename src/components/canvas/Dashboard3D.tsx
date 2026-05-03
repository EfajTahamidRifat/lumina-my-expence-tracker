import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, ContactShadows, PresentationControls, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { Category, Expense } from '../../types';
import { CATEGORY_COLORS } from '../../constants';

interface Dashboard3DProps {
  expenses: Expense[];
}

function CategorySphere({ 
  category, 
  amount, 
  maxAmount, 
  position 
}: { 
  category: string; 
  amount: number; 
  maxAmount: number;
  position: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const size = Math.max(0.4, (amount / maxAmount) * 2.5);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.1;
      meshRef.current.rotation.y = Math.cos(state.clock.getElapsedTime() * 0.3) * 0.1;
    }
  });

  const color = CATEGORY_COLORS[category as Category] || '#ffffff';

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <mesh position={position} ref={meshRef}>
        <sphereGeometry args={[size, 64, 64]} />
        <meshPhysicalMaterial 
          color={color}
          transmission={0.8}
          roughness={0.1}
          thickness={0.5}
          envMapIntensity={2}
          clearcoat={1}
        />
        <Text
          position={[0, -size - 0.3, 0]}
          fontSize={0.2}
          color="white"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGkyMZhjdP5aTA.woff"
        >
          {category}
        </Text>
      </mesh>
    </Float>
  );
}

export default function Dashboard3D({ expenses }: Dashboard3DProps) {
  const categoryData = useMemo(() => {
    const totals: Record<string, number> = {};
    expenses.forEach(e => {
      totals[e.category] = (totals[e.category] || 0) + e.amount;
    });
    
    const sorted = Object.entries(totals).sort((a, b) => b[1] - a[1]);
    const max = sorted.length > 0 ? sorted[0][1] : 1;
    
    return { sorted, max };
  }, [expenses]);

  return (
    <div className="w-full h-[500px] bg-[#0A0A0A] rounded-[3rem] overflow-hidden relative border border-zinc-800 shadow-2xl shadow-black/50 group">
      <div className="absolute top-10 left-10 z-10 pointer-events-none">
        <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-black mb-2 block">Analytic Workspace</span>
        <h3 className="text-white font-black text-4xl italic tracking-tighter leading-none">Fiscal Universe</h3>
        <p className="text-zinc-600 text-[10px] font-bold uppercase tracking-widest mt-4">Node Count: {categoryData.sorted.length} / Interactive Protocol: ON</p>
      </div>
      
      <Canvas camera={{ position: [0, 0, 10], fov: 40 }}>
        <Environment preset="night" />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
        
        <PresentationControls
          global
          rotation={[0, 0, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
        >
          <group position={[0, 0, 0]}>
            {categoryData.sorted.map(([cat, amount], idx) => {
              // Distribute spheres in a semi-circle/circle
              const angle = (idx / categoryData.sorted.length) * Math.PI * 2;
              const radius = 3.5;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * (radius * 0.5);
              const z = Math.sin(angle) * 0.5;
              
              return (
                <CategorySphere 
                  key={cat}
                  category={cat}
                  amount={amount}
                  maxAmount={categoryData.max}
                  position={[x, y, z]}
                />
              );
            })}
            
            {expenses.length === 0 && (
              <Text fontSize={0.5} color="white">
                No data to visualize yet
              </Text>
            )}
          </group>
        </PresentationControls>
        
        <ContactShadows position={[0, -4, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
      </Canvas>
    </div>
  );
}
