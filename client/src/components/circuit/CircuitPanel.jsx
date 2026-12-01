
import { CircuitBoard, Maximize2 } from "lucide-react";

const blocks = [
  { title: "AC INPUT", subtitle: "230V AC", color: "#64748b" },
  { title: "RECTIFIER", subtitle: "AC → DC", color: "#38bdf8" },
  { title: "DC BUS", subtitle: "Bulk capacitor", color: "#a78bfa" },
  { title: "SWITCH", subtitle: "MOSFET / PWM", color: "#f59e0b" },
  { title: "TRANSFORMER", subtitle: "Isolation", color: "#22c55e" },
  { title: "OUTPUT", subtitle: "Regulated DC", color: "#38bdf8" },
];

export default function CircuitPanel() {
  return (
    <section className="panel circuit-panel">
      <div className="panel-heading">
        <div>
          <div className="panel-title">
            <CircuitBoard size={18} />
            <h3>Circuit Overview</h3>
          </div>
          <p>Simplified isolated flyback topology</p>
        </div>

        <button className="icon-button">
          <Maximize2 size={17} />
        </button>
      </div>

      <div className="circuit-canvas">
        <div className="circuit-grid" />

        <div className="circuit-flow">
          {blocks.map((block, index) => (
            <div className="circuit-step" key={block.title}>
              <div
                className="circuit-block"
                style={{ "--block-color": block.color }}
              >
                <span className="block-indicator" />
                <strong>{block.title}</strong>
                <small>{block.subtitle}</small>
              </div>

              {index !== blocks.length - 1 && (
                <div className="circuit-connector">
                  <span />
                  <span className="connector-arrow">›</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="circuit-footer">
          <span>TOPOLOGY: FLYBACK CONVERTER</span>
          <span>MODE: EDUCATIONAL</span>
        </div>
      </div>
    </section>
  );
}
