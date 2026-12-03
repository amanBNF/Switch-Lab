
import {
  Gauge,
  Zap,
  Activity,
  BatteryCharging,
  AlertTriangle,
} from "lucide-react";

export default function SimulationResults({ results }) {
  const measurements = [
    {
      label: "DC Bus Voltage",
      value: `${results.dcBus.averageVoltage} V`,
      detail: `Ripple: ${results.dcBus.rippleVoltage} V`,
      icon: BatteryCharging,
    },
    {
      label: "Output Current",
      value: `${results.output.current} A`,
      detail: "Calculated from load power",
      icon: Activity,
    },
    {
      label: "Input Power",
      value: `${results.inputPower} W`,
      detail: `Output demand: ${results.output.power} W`,
      icon: Zap,
    },
    {
      label: "Switch Voltage Stress",
      value: `${results.converter.estimatedSwitchVoltage} V`,
      detail: "Ideal reflected-voltage estimate",
      icon: Gauge,
    },
    {
      label: "Primary Current Ripple",
      value: `${results.converter.magnetizingCurrentRipple} A`,
      detail: "Calculated from magnetizing inductance",
      icon: Activity,
    },
    {
      label: "Output Voltage Ripple",
      value: `${results.output.rippleVoltage} V`,
      detail: "Approximate capacitor ripple",
      icon: BatteryCharging,
    },
  ];

  return (
    <section className="results-section">
      <div className="results-heading">
        <div>
          <h3>Electrical Measurements</h3>
          <p>Calculated by the SwitchLab simulation engine</p>
        </div>

        <span className="calculation-status">
          <span />
          CALCULATED
        </span>
      </div>

      <div className="results-grid">
        {measurements.map((item) => {
          const Icon = item.icon;

          return (
            <div className="result-card" key={item.label}>
              <div className="result-card-top">
                <span>{item.label}</span>
                <Icon size={17} />
              </div>

              <strong>{item.value}</strong>
              <small>{item.detail}</small>
            </div>
          );
        })}
      </div>

      {results.warnings.length > 0 && (
        <div className="simulation-warnings">
          <div className="warning-heading">
            <AlertTriangle size={17} />
            Model warnings
          </div>

          {results.warnings.map((warning, index) => (
            <p key={index}>{warning}</p>
          ))}
        </div>
      )}

      <div className="model-disclaimer">
        Educational averaged model · Not validated for hardware design
      </div>
    </section>
  );
}
