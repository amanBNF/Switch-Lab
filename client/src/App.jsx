
import { useState, useMemo } from "react";
import {
  Zap,
  Gauge,
  Activity,
  Power,
  RotateCcw,
  Pause,
  Play,
  CircuitBoard,
} from "lucide-react";

import Sidebar from "./components/dashboard/Sidebar";
import Topbar from "./components/dashboard/Topbar";
import MetricCard from "./components/dashboard/MetricCard";
import CircuitPanel from "./components/circuit/CircuitPanel";
import ControlPanel from "./components/controls/ControlPanel";
import WaveformPanel from "./components/charts/WaveformPanel";
import ComingSoon from "./components/dashboard/ComingSoon";
import CircuitDesigner from "./components/circuit/CircuitDesigner";
import SimulationResults from "./components/dashboard/SimulationResults";
import { simulateSMPS } from "./engine/smpsEngine";

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [isRunning, setIsRunning] = useState(false);

  const [params, setParams] = useState({
    inputVoltage: 230,
    frequency: 65,
    dutyCycle: 45,
    load: 40,
  });

  const results = useMemo(
    () => simulateSMPS(params),
    [params]
  );

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Topbar
          activePage={activePage}
          isRunning={isRunning}
        />

        {activePage == "Dashboard" ? (
          <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <h2>Power Supply Workspace</h2>
              <p>
                Explore, configure and analyze your SMPS circuit.
              </p>
            </div>

            <div className="simulation-actions">
              <button
                className="secondary-button"
                onClick={() => {
                  setIsRunning(false);
                  setParams({
                    inputVoltage: 230,
                    frequency: 65,
                    dutyCycle: 45,
                    load: 40,
                  });
                }}
              >
                <RotateCcw size={16} />
                Reset
              </button>

              <button
                className="primary-button"
                onClick={() => setIsRunning(!isRunning)}
              >
                {isRunning ? <Pause size={16} /> : <Play size={16} />}
                {isRunning ? "Pause" : "Start Simulation"}
              </button>
            </div>
          </div>

          <div className="metric-grid">
            <MetricCard
              label="Input Voltage"
              value={params.inputVoltage}
              unit="V"
              description="AC input · RMS setting"
              icon={Zap}
              color="blue"
            />

            <MetricCard
              label="Output Voltage"
              value={results.output.voltage.toFixed(2)}
              unit="V"
              description="Calculated flyback output"
              icon={Gauge}
              color="green"
            />

            <MetricCard
              label="Switching Frequency"
              value={params.frequency}
              unit="kHz"
              description="PWM frequency setting"
              icon={Activity}
              color="purple"
            />

            <MetricCard
              label="Output Load"
              value={params.load}
              unit="W"
              description="Illustrative load setting"
              icon={Power}
              color="orange"
            />
          </div>

          <SimulationResults results={results} />

          <div className="workspace-grid">
            <CircuitPanel />

            <ControlPanel
              params={params}
              setParams={setParams}
            />
          </div>

          <WaveformPanel />

          <footer className="dashboard-footer">
            <span>
              <CircuitBoard size={15} />
              SwitchLab · Educational SMPS Simulator
            </span>

            <span>NOT FOR REAL-WORLD POWER DESIGN</span>
          </footer>
        </div>
        ): activePage === "Circuit Designer" ? (
          <div className="dashboard-content">
            <div className="welcome-row">
              <div>
                <h2>Interactive Circuit Designer</h2>
                <p>
                  Explore the components of an isolated flyback converter.
                </p>
              </div>
            </div>

            <CircuitDesigner />
          </div>
        ) : (
          <div className="dashboard-content">
            <ComingSoon
              title={activePage}
              description={`The ${activePage} workspace is being developed. Stay tuned!`}
            />
          </div>
        )}

        
      </main>
    </div>
  );
}
