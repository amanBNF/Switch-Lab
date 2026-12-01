
import { useState } from "react";
import {
  Zap,
  Info,
  Activity,
  CircuitBoard,
  ArrowRight,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";

import { circuitComponents } from "../../data/components";

export default function CircuitDesigner() {
  const [selected, setSelected] = useState("bridge");

  const component = circuitComponents.find(
    (item) => item.id === selected
  );

  const stages = [
    { id: "ac-input", label: "AC INPUT", subtitle: "230V AC" },
    { id: "bridge", label: "BRIDGE RECTIFIER", subtitle: "AC → DC" },
    { id: "bulk-cap", label: "DC BUS CAPACITOR", subtitle: "C1 · Filtering" },
    { id: "mosfet", label: "MOSFET SWITCH", subtitle: "Q1 · PWM" },
    { id: "transformer", label: "FLYBACK TRANSFORMER", subtitle: "T1 · Isolation" },
    { id: "secondary-diode", label: "OUTPUT DIODE", subtitle: "D1 · Rectification" },
    { id: "output-cap", label: "OUTPUT CAPACITOR", subtitle: "C2 · Filtering" },
    { id: "load", label: "OUTPUT LOAD", subtitle: "RLOAD" },
  ];

  return (
    <div className="designer-layout">
      <section className="panel designer-main">
        <div className="panel-heading">
          <div>
            <div className="panel-title">
              <CircuitBoard size={18} />
              <h3>Flyback Circuit Designer</h3>
            </div>
            <p>Click any component to inspect its properties</p>
          </div>

          <span className="designer-mode">
            EDUCATIONAL MODEL
          </span>
        </div>

        <div className="schematic-area">
          <div className="schematic-grid" />

          <div className="schematic-content">
            <div className="schematic-section-label">
              PRIMARY SIDE
            </div>

            <div className="schematic-flow">
              {stages.slice(0, 5).map((item, index) => (
                <div className="schematic-step" key={item.id}>
                  <button
                    className={`schematic-node ${
                      selected === item.id ? "selected" : ""
                    }`}
                    onClick={() => setSelected(item.id)}
                  >
                    <span>{circuitComponents.find(
                      (c) => c.id === item.id
                    ).symbol}</span>

                    <strong>{item.label}</strong>
                    <small>{item.subtitle}</small>
                  </button>

                  {index !== 4 && (
                    <ArrowRight
                      className="schematic-arrow"
                      size={17}
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="isolation-divider">
              <span>ISOLATION BARRIER</span>
            </div>

            <div className="schematic-section-label secondary-label">
              SECONDARY SIDE
            </div>

            <div className="schematic-flow secondary-flow">
              {stages.slice(5).map((item, index) => (
                <div className="schematic-step" key={item.id}>
                  <button
                    className={`schematic-node ${
                      selected === item.id ? "selected" : ""
                    }`}
                    onClick={() => setSelected(item.id)}
                  >
                    <span>{circuitComponents.find(
                      (c) => c.id === item.id
                    ).symbol}</span>

                    <strong>{item.label}</strong>
                    <small>{item.subtitle}</small>
                  </button>

                  {index !== 2 && (
                    <ArrowRight
                      className="schematic-arrow"
                      size={17}
                    />
                  )}
                </div>
              ))}
            </div>

            <button
              className={`feedback-node ${
                selected === "feedback" ? "selected" : ""
              }`}
              onClick={() => setSelected("feedback")}
            >
              <RefreshCw size={17} />
              <span>
                FEEDBACK / OPTOCOUPLER
              </span>
              <small>Isolated output regulation</small>
            </button>
          </div>
        </div>

        <div className="schematic-legend">
          <span><i className="legend-primary" /> Primary side</span>
          <span><i className="legend-secondary" /> Secondary side</span>
          <span><i className="legend-feedback" /> Feedback</span>
        </div>
      </section>

      <aside className="panel inspector-panel">
        <div className="panel-heading">
          <div>
            <div className="panel-title">
              <Info size={18} />
              <h3>Component Inspector</h3>
            </div>
            <p>Selected component details</p>
          </div>
        </div>

        <div className="inspector-content">
          <div className="component-symbol">
            <Zap size={27} />
          </div>

          <span className="component-type">
            {component.type}
          </span>

          <h2>{component.name}</h2>

          <p className="component-description">
            {component.description}
          </p>

          <div className="inspector-divider" />

          <div className="property-row">
            <span>Reference</span>
            <strong>{component.symbol}</strong>
          </div>

          <div className="property-row">
            <span>Electrical rating / context</span>
            <strong>{component.voltage}</strong>
          </div>

          <div className="inspector-section">
            <h4>Working Principle</h4>
            <p>{component.working}</p>
          </div>

          <div className="role-card">
            <ShieldCheck size={17} />
            <div>
              <strong>Role in circuit</strong>
              <p>{component.role}</p>
            </div>
          </div>

          <div className="inspector-tip">
            <Activity size={15} />
            Select another component in the schematic to inspect it.
          </div>
        </div>
      </aside>
    </div>
  );
}
