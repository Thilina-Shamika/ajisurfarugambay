import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';

export default function SurferModel() {
  const group = useRef<THREE.Group>(null);
  
  // Create a stylized surfer using primitives
  const boardGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, -2.2);
    shape.quadraticCurveTo(0.7, -1.8, 0.8, 0);
    shape.quadraticCurveTo(0.7, 1.8, 0, 2.4);
    shape.quadraticCurveTo(-0.7, 1.8, -0.8, 0);
    shape.quadraticCurveTo(-0.7, -1.8, 0, -2.2);
    
    const extrudeSettings = {
      steps: 1,
      depth: 0.15,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.05,
      bevelOffset: 0,
      bevelSegments: 5
    };
    
    return new THREE.ExtrudeGeometry(shape, extrudeSettings);
  }, []);

  return (
    <group ref={group}>
      {/* Surfboard */}
      <group rotation={[Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <mesh geometry={boardGeometry}>
          <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Purple patterns on board (Simplified) */}
        <mesh position={[0, 0, 0.08]}>
          <planeGeometry args={[1.2, 3.5]} />
          <meshStandardMaterial color="#8a2be2" transparent opacity={0.3} />
        </mesh>
        {/* Spider Logo Placeholder */}
        <mesh position={[0, -1.2, 0.16]}>
          <circleGeometry args={[0.2, 32]} />
          <meshStandardMaterial color="#fff" />
        </mesh>
      </group>
      
      {/* Surfer Character (Stylized Humanoid) */}
      <group position={[0, 0.1, -0.5]} rotation={[0, -Math.PI / 6, 0]}>
        {/* Legs in a surfing crouch */}
        {/* Back Leg */}
        <group position={[-0.2, 0.3, 0]} rotation={[0.4, 0, 0.2]}>
          <mesh position={[0, -0.15, 0]}>
            <capsuleGeometry args={[0.08, 0.3, 4, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        </group>
        
        {/* Front Leg */}
        <group position={[0.2, 0.3, 0.6]} rotation={[-0.6, 0, -0.2]}>
          <mesh position={[0, -0.15, 0]}>
            <capsuleGeometry args={[0.08, 0.3, 4, 8]} />
            <meshStandardMaterial color="#1a1a1a" />
          </mesh>
        </group>
        
        {/* Torso leaning forward */}
        <group position={[0, 0.7, 0.2]} rotation={[0.3, 0, 0]}>
          {/* Shirt (Black with purple accents) */}
          <mesh>
            <capsuleGeometry args={[0.16, 0.45, 4, 8]} />
            <meshStandardMaterial color="#111" />
          </mesh>
          
          {/* Purple Accent on Shirt */}
          <mesh position={[0, 0.1, 0.1]} scale={[1.05, 0.3, 1.05]}>
            <capsuleGeometry args={[0.16, 0.1, 4, 8]} />
            <meshStandardMaterial color="#8a2be2" />
          </mesh>
          
          {/* Head & Hair */}
          <group position={[0, 0.4, 0.1]} rotation={[-0.2, 0, 0]}>
            {/* Face */}
            <mesh>
              <sphereGeometry args={[0.13, 16, 16]} />
              <meshStandardMaterial color="#ffdbac" />
            </mesh>
            {/* Purple Hair (Stylized) */}
            <mesh position={[0, 0.05, 0]} scale={[1.1, 1.2, 1.1]}>
              <sphereGeometry args={[0.13, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
              <meshStandardMaterial color="#8a2be2" />
            </mesh>
            {/* Hair Spikes */}
            {[...Array(5)].map((_, i) => (
              <mesh key={i} position={[Math.sin(i) * 0.1, 0.15, Math.cos(i) * 0.1]} rotation={[0.5, i, 0]}>
                <coneGeometry args={[0.04, 0.15, 8]} />
                <meshStandardMaterial color="#4b0082" />
              </mesh>
            ))}
          </group>
          
          {/* Arms for balance */}
          {/* Left Arm */}
          <group position={[-0.2, 0.2, 0]} rotation={[0, 0, 1.2]}>
            <mesh position={[0, 0.2, 0]}>
              <capsuleGeometry args={[0.06, 0.35, 4, 8]} />
              <meshStandardMaterial color="#ffdbac" />
            </mesh>
          </group>
          
          {/* Right Arm */}
          <group position={[0.2, 0.2, 0]} rotation={[0, 0, -1.2]}>
            <mesh position={[0, 0.2, 0]}>
              <capsuleGeometry args={[0.06, 0.35, 4, 8]} />
              <meshStandardMaterial color="#ffdbac" />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}
