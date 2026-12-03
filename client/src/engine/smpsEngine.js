
const CONSTANTS = {
  lineFrequency: 50,             // Hz
  bridgeDiodeDrop: 0.7,          // V per diode
  secondaryDiodeDrop: 0.5,       // V
  transformerTurnsRatio: 0.045,  // Ns / Np
  bulkCapacitance: 100e-6,       // 100 microfarads
  outputCapacitance: 1000e-6,    // 1000 microfarads
  efficiency: 0.85,              // Assumed efficiency
  magnetizingInductance: 1e-3,   // 1 mH
  maxDutyCycle: 0.65,
};

const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

const round = (value, digits = 2) =>
  Number(value.toFixed(digits));

export function simulateSMPS(params) {
  const warnings = [];

  // 1. Read and validate input parameters
  const inputVoltage = Number(params.inputVoltage);
  const frequencyKHz = Number(params.frequency);
  const requestedDuty = Number(params.dutyCycle) / 100;
  const loadPower = Number(params.load);

  if (
    !Number.isFinite(inputVoltage) ||
    !Number.isFinite(frequencyKHz) ||
    !Number.isFinite(requestedDuty) ||
    !Number.isFinite(loadPower) ||
    inputVoltage <= 0 ||
    frequencyKHz <= 0 ||
    loadPower < 0 ||
    requestedDuty <= 0 ||
    requestedDuty >= 1
  ) {
    throw new Error("Invalid SMPS simulation parameters.");
  }

  if (inputVoltage < 100 || inputVoltage > 265) {
    warnings.push("Input voltage is outside the configured 100–265 V RMS range.");
  }

  if (frequencyKHz < 20 || frequencyKHz > 150) {
    warnings.push("Switching frequency is outside the configured 20–150 kHz range.");
  }

  // 2. Apply the educational model's duty-cycle limit
  const duty = clamp(
    requestedDuty,
    0.05,
    CONSTANTS.maxDutyCycle
  );

  if (duty !== requestedDuty) {
    warnings.push(
      "Duty cycle was limited to 5–65% for this educational model."
    );
  }

  const switchingFrequency = frequencyKHz * 1000;

  // 3. AC input and bridge rectification
  const inputPeakVoltage =
    inputVoltage * Math.SQRT2;

  const rectifiedPeakVoltage =
    inputPeakVoltage - 2 * CONSTANTS.bridgeDiodeDrop;

  // 4. Estimate DC bus ripple
  const inputPower =
    loadPower / CONSTANTS.efficiency;

  const busRipple =
    loadPower === 0
      ? 0
      : inputPower /
        (
          2 *
          CONSTANTS.lineFrequency *
          CONSTANTS.bulkCapacitance *
          rectifiedPeakVoltage
        );

  const dcBusVoltage =
    rectifiedPeakVoltage - busRipple / 2;

  const dcBusMinimum =
    rectifiedPeakVoltage - busRipple;

  // 5. Ideal CCM flyback voltage conversion
  const idealSecondaryVoltage =
    dcBusVoltage *
    CONSTANTS.transformerTurnsRatio *
    (duty / (1 - duty));

  const outputVoltage = Math.max(
    0,
    idealSecondaryVoltage -
    CONSTANTS.secondaryDiodeDrop
  );

  // 6. Output electrical quantities
  const outputCurrent =
    outputVoltage > 0
      ? loadPower / outputVoltage
      : 0;

  const loadResistance =
    loadPower > 0 && outputVoltage > 0
      ? (outputVoltage ** 2) / loadPower
      : Infinity;

  // 7. Approximate output capacitor ripple
  const outputRipple =
    loadPower > 0 && outputVoltage > 0
      ? (outputCurrent * duty) /
        (
          CONSTANTS.outputCapacitance *
          switchingFrequency
        )
      : 0;

  // 8. Primary-side magnetizing current ripple
  const primaryCurrentRipple =
    (dcBusVoltage * duty) /
    (
      CONSTANTS.magnetizingInductance *
      switchingFrequency
    );

  const magnetizingEnergy =
    0.5 *
    CONSTANTS.magnetizingInductance *
    primaryCurrentRipple ** 2;

  // 9. Approximate switch voltage stress
  // Leakage-inductance spikes are NOT included.
  const switchVoltage =
    dcBusVoltage +
    (
      outputVoltage +
      CONSTANTS.secondaryDiodeDrop
    ) / CONSTANTS.transformerTurnsRatio;

  // 10. Basic warnings
  if (dcBusMinimum <= 0) {
    warnings.push("The estimated DC bus voltage is non-positive. Check the model inputs.");
  }

  if (outputVoltage < 1) {
    warnings.push("The calculated output voltage is very low.");
  }

  if (busRipple > rectifiedPeakVoltage * 0.1) {
    warnings.push("DC bus ripple exceeds 10% of rectified peak voltage; the small-ripple approximation is weak.");
  }

  if (loadPower > 80) {
    warnings.push("High load demand: thermal limits and converter power capability are not modeled.");
  }

  if (outputRipple > outputVoltage * 0.05) {
    warnings.push("Estimated output ripple exceeds 5% of output voltage.");
  }

  return {
    input: {
      rmsVoltage: round(inputVoltage),
      peakVoltage: round(inputPeakVoltage),
      rectifiedPeakVoltage: round(rectifiedPeakVoltage),
    },

    dcBus: {
      averageVoltage: round(dcBusVoltage),
      minimumVoltage: round(dcBusMinimum),
      rippleVoltage: round(busRipple),
    },

    converter: {
      switchingFrequency: round(switchingFrequency),
      dutyCycle: round(duty * 100),
      turnsRatio: CONSTANTS.transformerTurnsRatio,
      efficiency: CONSTANTS.efficiency * 100,
      magnetizingCurrentRipple: round(primaryCurrentRipple, 3),
      magnetizingEnergyPerCycle: round(magnetizingEnergy * 1e6, 3),
      estimatedSwitchVoltage: round(switchVoltage),
    },

    output: {
      voltage: round(outputVoltage),
      current: round(outputCurrent),
      power: round(loadPower),
      resistance: Number.isFinite(loadResistance)
        ? round(loadResistance)
        : null,
      rippleVoltage: round(outputRipple, 4),
    },

    inputPower: round(inputPower),

    assumptions: CONSTANTS,

    warnings,
  };
}
