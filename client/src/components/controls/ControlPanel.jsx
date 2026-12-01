
import { SlidersHorizontal, RotateCcw } from "lucide-react";

export default function ControlPanel({ params, setParams }) {
  const controls = [
    {
      key: "inputVoltage",
      label: "Input voltage",
      unit: "V",
      min: 100,
      max: 265,
      step: 1,
    },
    {
      key: "frequency",
      label: "Switching frequency",
      unit: "kHz",
      min: 20,
      max: 150,
      step: 1,
    },
    {
      key: "dutyCycle",
      label: "Duty cycle",
      unit: "%",
      min: 10,
      max: 80,
      step: 1,
    },
    {
      key: "load",
      label: "Output load",
      unit: "W",
      min: 1,
      max: 100,
      step: 1,
    },
  ];

  function updateValue(key, value) {
    setParams((previous) => ({
      ...previous,
      [key]: Number(value),
    }));
  }

  function reset() {
    setParams({
      inputVoltage: 230,
      frequency: 65,
      dutyCycle: 45,
      load: 40,
    });
  }

  return (
    <section className="panel control-panel">
      <div className="panel-heading">
        <div>
          <div className="panel-title">
            <SlidersHorizontal size={18} />
            <h3>Parameters</h3>
          </div>
          <p>Adjust simulation inputs</p>
        </div>

        <button className="icon-button" onClick={reset}>
          <RotateCcw size={16} />
        </button>
      </div>

      <div className="controls-list">
        {controls.map((control) => (
          <div className="control-item" key={control.key}>
            <div className="control-label">
              <label htmlFor={control.key}>
                {control.label}
              </label>

              <strong>
                {params[control.key]} {control.unit}
              </strong>
            </div>

            <input
              id={control.key}
              type="range"
              min={control.min}
              max={control.max}
              step={control.step}
              value={params[control.key]}
              onChange={(e) =>
                updateValue(control.key, e.target.value)
              }
            />

            <div className="range-labels">
              <span>{control.min} {control.unit}</span>
              <span>{control.max} {control.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="control-note">
        <span>i</span>
        Values are illustrative until the simulation engine is implemented.
      </div>
    </section>
  );
}
