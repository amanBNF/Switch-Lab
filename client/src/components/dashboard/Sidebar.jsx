
import {
  Zap,
  LayoutDashboard,
  CircuitBoard,
  Activity,
  SlidersHorizontal,
  AlertTriangle,
  BookOpen,
  Settings,
  ChevronLeft,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Circuit Designer", icon: CircuitBoard },
  { name: "Waveforms", icon: Activity },
  { name: "Parameters", icon: SlidersHorizontal },
  { name: "Fault Analysis", icon: AlertTriangle },
  { name: "Documentation", icon: BookOpen },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Zap size={23} fill="currentColor" />
        </div>
        <div>
          <h2>SwitchLab</h2>
          <span>POWER ELECTRONICS</span>
        </div>
      </div>

      <div className="sidebar-section">
        <p className="section-label">WORKSPACE</p>

        {menuItems.map(({ name, icon: Icon }) => (
          <button
            key={name}
            onClick={() => setActivePage(name)}
            className={`nav-item ${
              activePage === name ? "active" : ""
            }`}
          >
            <Icon size={18} />
            <span>{name}</span>
          </button>
        ))}
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-status">
          <span className="status-dot" />
          Simulation engine ready
        </div>

        <button className="nav-item">
          <Settings size={18} />
          <span>Settings</span>
        </button>

        <div className="version">
          SWITCHLAB v1.0.0
          <br />
          Educational simulator
        </div>
      </div>
    </aside>
  );
}
