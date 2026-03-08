import React, { useState, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';

const EnginePlaceholder = ({ selectedPart, onSelectPart, mode }) => {
  const parts = [
    { id: 'cylinder_block', name: 'Cylinder Block', position: [0, 0, 0], color: '#71717a' },
    { id: 'cylinder_head', name: 'Cylinder Head', position: [0, 1.5, 0], color: '#d4d4d8' },
    { id: 'crankshaft', name: 'Crankshaft', position: [0, -1.2, 0], color: '#a1a1aa' },
    { id: 'pistons', name: 'Pistons (x4)', position: [0, 0, 0], color: '#e4e4e7', visibleInDisassembly: true }
  ];

  return (
    <group>
      {parts.map((part) => {
        // Simple logic for DISASSEMBLY mode (separating parts)
        const isDisassembled = mode === 'DISASSEMBLY';
        const yOffset = isDisassembled ? part.position[1] * 2 : part.position[1];
        const isSelected = selectedPart === part.id;

        return (
          <mesh 
            key={part.id} 
            position={[part.position[0], yOffset, part.position[2]]}
            onClick={(e) => { e.stopPropagation(); onSelectPart(part.id); }}
          >
            {part.id === 'crankshaft' ? (
              <cylinderGeometry args={[0.3, 0.3, 3, 32]} rotation={[0, 0, Math.PI / 2]} />
            ) : part.id === 'pistons' ? (
                <cylinderGeometry args={[0.4, 0.4, 0.8, 32]} />
            ) : (
               <boxGeometry args={[3, 1.2, 2]} />
            )}
            
            <meshStandardMaterial 
              color={isSelected ? '#3b82f6' : part.color} 
              metalness={0.7} 
              roughness={0.2} 
              emissive={isSelected ? '#1d4ed8' : '#000000'}
              emissiveIntensity={isSelected ? 0.5 : 0}
            />

            {/* Labels - Only show in THEORY or if selected */}
            {(mode === 'THEORY' || isSelected) && (
              <Html distanceFactor={10} position={[0, 1, 0]}>
                <div className={`annotation ${isSelected ? 'active' : ''}`}>
                  {part.name}
                </div>
              </Html>
            )}
          </mesh>
        );
      })}
    </group>
  );
};

export default EnginePlaceholder;
