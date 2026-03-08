import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows } from '@react-three/drei';
import EnginePlaceholder from './EnginePlaceholder';
import './SimulationViewer.css';

const SimulationViewer = ({ type = 'automotive' }) => {
  const [mode, setMode] = useState('THEORY'); // THEORY, IDENTIFICATION, ASSEMBLY, DISASSEMBLY
  const [selectedPart, setSelectedPart] = useState(null);

  return (
    <div className="simulation-container">
      {/* Simulation Toolbar */}
      <div className="sim-toolbar glass-panel">
        <button className={`sim-btn ${mode === 'THEORY' ? 'active' : ''}`} onClick={() => setMode('THEORY')}>Theory & Inspect</button>
        <button className={`sim-btn ${mode === 'ASSEMBLY' ? 'active' : ''}`} onClick={() => setMode('ASSEMBLY')}>Assembly Mode</button>
        <button className={`sim-btn ${mode === 'DISASSEMBLY' ? 'active' : ''}`} onClick={() => setMode('DISASSEMBLY')}>Disassembly Mode</button>
      </div>

      <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }}>
        <color attach="background" args={['#0a0f18']} />
        <fog attach="fog" args={['#0a0f18', 10, 40]} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />

        <Suspense fallback={null}>
           {type === 'automotive' ? (
             <EnginePlaceholder selectedPart={selectedPart} onSelectPart={setSelectedPart} mode={mode} />
           ) : (
             <mesh><boxGeometry args={[1,1,1]}/><meshStandardMaterial color="yellow" /></mesh> // Placeholder for Electrical
           )}
           <Environment preset="city" />
           <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={20} blur={2} far={4} />
        </Suspense>
        
        <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2 + 0.1} />
      </Canvas>

      {/* Info Panel for Selected Part */}
      {selectedPart && mode === 'THEORY' && (
        <div className="part-info-panel glass-panel">
           <h3>{selectedPart.replace('_', ' ').toUpperCase()}</h3>
           <p>Theory, working principles, & specifications will be loaded from the Knowledge Object database here.</p>
           <button className="read-more-btn">Read Full Module</button>
        </div>
      )}
    </div>
  );
};

export default SimulationViewer;
