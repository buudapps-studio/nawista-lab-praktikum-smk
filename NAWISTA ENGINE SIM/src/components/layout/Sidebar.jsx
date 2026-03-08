import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Wrench, Zap, CPU, ShieldCheck, MessageSquare } from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
  return (
    <div className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon"></div>
          <h2>NAWISTA</h2>
        </div>
        <p className="subtitle">Engine & Electrical Sim</p>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <h3>Curriculum</h3>
          <NavLink to="/" className={({isActive}) => isActive ? "nav-item active" : "nav-item"} end>
            <BookOpen size={20} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/theory" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <CPU size={20} />
            <span>Theory & Objects</span>
          </NavLink>
        </div>

        <div className="nav-section">
          <h3>Simulations</h3>
          <NavLink to="/automotive" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <Wrench size={20} />
            <span>Automotive Engine</span>
          </NavLink>
          <NavLink to="/electrical" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <Zap size={20} />
            <span>Electrical Systems</span>
          </NavLink>
        </div>

        <div className="nav-section">
          <h3>Assessment & Help</h3>
          <NavLink to="/quiz" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <ShieldCheck size={20} />
            <span>Interactive Quiz</span>
          </NavLink>
          <NavLink to="/ai-assist" className={({isActive}) => isActive ? "nav-item active" : "nav-item"}>
            <MessageSquare size={20} />
            <span>AI Assistant</span>
          </NavLink>
        </div>
      </nav>

      <div className="user-profile">
        <div className="avatar">S</div>
        <div className="user-info">
          <span className="name">Siswa SMK</span>
          <span className="role">Kelas 11 Otomotif</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
