
export const circuitComponents = [
  {
    id: "ac-input",
    name: "AC Input",
    type: "Input",
    symbol: "AC",
    voltage: "230 V RMS",
    description: "Provides alternating current to the power supply.",
    working:
      "The input voltage is supplied to the EMI filter and bridge rectifier. The AC waveform alternates between positive and negative cycles.",
    role: "Provides electrical energy to the entire converter.",
  },
  {
    id: "bridge",
    name: "Bridge Rectifier",
    type: "Rectifier",
    symbol: "BR",
    voltage: "High-voltage DC",
    description: "Converts AC electricity into pulsating DC.",
    working:
      "Four diodes conduct in pairs during alternate AC half-cycles, producing full-wave rectified DC.",
    role: "AC to DC conversion.",
  },
  {
    id: "bulk-cap",
    name: "Bulk Capacitor",
    type: "Capacitor",
    symbol: "C1",
    voltage: "High-voltage DC bus",
    description: "Smooths the rectified DC voltage.",
    working:
      "The capacitor charges near the peaks of the rectified waveform and discharges between peaks, reducing voltage ripple.",
    role: "DC bus energy storage and smoothing.",
  },
  {
    id: "mosfet",
    name: "Switching MOSFET",
    type: "Switch",
    symbol: "Q1",
    voltage: "Primary switching node",
    description: "Controls energy transfer into the transformer.",
    working:
      "When the MOSFET turns on, primary current increases and energy is stored in the transformer magnetizing inductance. When it turns off, energy is transferred to the secondary.",
    role: "High-frequency switching.",
  },
  {
    id: "transformer",
    name: "Flyback Transformer",
    type: "Magnetic",
    symbol: "T1",
    voltage: "Isolated energy transfer",
    description: "Transfers stored energy to the isolated secondary.",
    working:
      "During the MOSFET on-time, energy is stored in the magnetic field. During the off-time, the secondary winding delivers that energy to the output.",
    role: "Isolation and voltage conversion.",
  },
  {
    id: "secondary-diode",
    name: "Secondary Rectifier",
    type: "Diode",
    symbol: "D1",
    voltage: "Pulsating DC",
    description: "Rectifies the transformer secondary pulses.",
    working:
      "The diode conducts during the transformer energy-transfer interval and blocks reverse current.",
    role: "Secondary-side rectification.",
  },
  {
    id: "output-cap",
    name: "Output Capacitor",
    type: "Capacitor",
    symbol: "C2",
    voltage: "12 V illustrative",
    description: "Smooths the output voltage.",
    working:
      "It supplies the load between secondary charging pulses and reduces output ripple.",
    role: "Output filtering and energy storage.",
  },
  {
    id: "load",
    name: "Output Load",
    type: "Load",
    symbol: "RLOAD",
    voltage: "12 V illustrative",
    description: "Represents the device consuming electrical power.",
    working:
      "The load draws current from the regulated output. Changes in load affect the power demand on the converter.",
    role: "Consumes output power.",
  },
  {
    id: "feedback",
    name: "Feedback Circuit",
    type: "Control",
    symbol: "FB",
    voltage: "Isolated feedback",
    description: "Monitors the output and helps regulate it.",
    working:
      "A typical isolated flyback uses an optocoupler to transfer feedback information across the isolation barrier to the primary-side controller.",
    role: "Output voltage regulation.",
  },
];
