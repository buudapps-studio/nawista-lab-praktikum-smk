import React from 'react';
import Sidebar from './components/layout/Sidebar';
import SimulationViewer from './components/simulation/SimulationViewer';
import AIAssistant from './components/ai/AIAssistant';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Dashboard / Knowledge Objects List Feature Placeholder
const Dashboard = () => {
  const objects = [
    { title: "Sistem Pendingin", desc: "Radiator, thermostat, & water pump.", type: "theory", icon: "🌡️" },
    { title: "Cylinder Block & Head", desc: "Komponen utama mesin pembakaran dalam.", type: "sim", icon: "⚙️" },
    { title: "Sistem Pengapian", desc: "Busi, koil, dan distributor kelistrikan.", type: "theory", icon: "⚡" },
    { title: "Transmisi Manual", desc: "Roda gigi, kopling, dan poros transmisi.", type: "sim", icon: "🕹️" },
    { title: "Asesmen Perakitan Mesin", desc: "Uji kemampuan identifikasi & rakit komponen.", type: "quiz", icon: "📝" },
    { title: "Wiring Diagram Dasar", desc: "Dasar-dasar membaca jalur kabel bodi.", type: "theory", icon: "🔌" }
  ];

  return (
    <div className="page-content">
      <h2>Curriculum Modules (200+ Knowledge Objects)</h2>
      <div className="grid-container">
        {objects.map((obj, i) => (
          <div key={i} className="glass-panel ko-card">
            <div className="ko-icon">{obj.icon}</div>
            <h3>{obj.title}</h3>
            <p>{obj.desc}</p>
            <div className="ko-footer">
              <span className={`ko-badge ${obj.type}`}>
                {obj.type === 'theory' ? 'Theory / ID' : obj.type === 'sim' ? '3D Sim' : 'Quiz'}
              </span>
              <span className="ko-action">Mulai <span style={{fontSize: '1.2rem'}}>→</span></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Theory = () => <div className="page-content glass-panel"><h2>Theory & Identification</h2><p>Pilih modul di sebelah kiri untuk memulai pembelajaran teori.</p></div>;
const AutomotiveSim = () => (
  <div className="page-content" style={{ padding: '0 0 2rem 0', height: '100%' }}>
    <h2 style={{ padding: '2rem 2rem 0 2rem' }}>Automotive Engine 3D View</h2>
    <div style={{ flexGrow: 1, padding: '0 2rem' }}>
       <SimulationViewer type="automotive" />
    </div>
  </div>
);
const ElectricalSim = () => (
  <div className="page-content" style={{ padding: '0 0 2rem 0', height: '100%' }}>
    <h2 style={{ padding: '2rem 2rem 0 2rem' }}>Electrical Systems 3D View</h2>
    <div style={{ flexGrow: 1, padding: '0 2rem' }}>
       <SimulationViewer type="electrical" />
    </div>
  </div>
);
const Quiz = () => <div className="page-content glass-panel"><h2>Interactive Assessment</h2><p>Test your knowledge on engine assembly.</p></div>;

function App() {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/theory" element={<Theory />} />
            <Route path="/automotive" element={<AutomotiveSim />} />
            <Route path="/electrical" element={<ElectricalSim />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/ai-assist" element={<div className="page-content" style={{height: '100%'}}><AIAssistant /></div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
