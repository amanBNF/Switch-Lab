
import { Bell, CircleHelp, ChevronDown } from "lucide-react";

export default function Topbar({ activePage, isRunning }) {
  return (
    <header className="topbar">
      <div>
        <p className="breadcrumb">
          WORKSPACE / <span>{activePage.toUpperCase()}</span>
        </p>
        <h1>{activePage}</h1>
      </div>

      <div className="topbar-right">
        <div className="engine-status">
          <span className={`status-dot ${isRunning ? "running" : ""}`} />
          {isRunning ? "Simulation running" : "Simulation paused"}
        </div>

        <button className="icon-button" aria-label="Help">
          <CircleHelp size={19} />
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <button className="profile-button">
          <div className="avatar">SL</div>
          <span>Engineer</span>
          <ChevronDown size={15} />
        </button>
      </div>
    </header>
  );
}
