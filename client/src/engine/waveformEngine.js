
const DEFAULTS = {
  lineFrequency: 50,
  samples: 1000,
  secondaryDiodeDrop: 0.5,
};

const clamp = (value, min, max) =>
  Math.min(Math.max(value, min), max);

function makeSamples(count, duration, calculate) {
  return Array.from({ length: count }, (_, index) => {
    const time = (index / (count - 1)) * duration;

    return {
      time: Number((time * 1000).toFixed(5)),
      value: Number(calculate(time).toFixed(5)),
    };
  });
}

function triangleCurrent(time, frequency, duty, minimum, ripple) {
  const period = 1 / frequency;
  const phase = (time % period) / period;

  if (phase < duty) {
    return minimum + (ripple / duty) * phase;
  }

  const offPhase = (phase - duty) / (1 - duty);

  return minimum + ripple * (1 - offPhase);
}

export function generateWaveforms(params, results, options = {}) {
  const samples = options.samples ?? DEFAULTS.samples;
  const switchingFrequency = Number(params.frequency) * 1000;
  const duty = clamp(Number(params.dutyCycle) / 100, 0.05, 0.65);

  const inputVoltage = results.input.rmsVoltage;
  const busVoltage = results.dcBus.averageVoltage;
  const outputVoltage = results.output.voltage;
  const outputCurrent = results.output.current;

  const primaryRipple =
    results.converter.magnetizingCurrentRipple;

  const inputPower = results.inputPower;

  // Estimate average primary current during MOSFET ON time.
  const primaryAverage =
    busVoltage > 0 && duty > 0
      ? inputPower / (busVoltage * duty)
      : 0;

  const primaryMinimum =
    primaryAverage - primaryRipple / 2;

  const primaryMaximum =
    primaryAverage + primaryRipple / 2;

  const primaryCCM =
    primaryMinimum > 0;

  // Approximate secondary current from output current.
  const secondaryAverage =
    outputCurrent / (1 - duty);

  const turnsRatio = results.converter.turnsRatio;
  
  const secondaryRipple =
    primaryRipple / turnsRatio;

  const secondaryMinimum =
    secondaryAverage - secondaryRipple / 2;

  const secondaryCCM = primaryCCM;

  // Separate time scales:
  // 20 ms for mains waveforms, 0.5 ms for switching waveforms.
  const mainsDuration = 1 / DEFAULTS.lineFrequency;
  const switchingDuration = 50 / switchingFrequency;

  // 1. AC input voltage
  const acInput = makeSamples(
    samples,
    mainsDuration,
    (time) =>
      inputVoltage *
      Math.SQRT2 *
      Math.sin(2 * Math.PI * DEFAULTS.lineFrequency * time)
  );

  // 2. Full-wave bridge rectifier output.
  const rectifiedDC = makeSamples(
    samples,
    mainsDuration,
    (time) =>
      Math.max(
        0,
        Math.abs(
          inputVoltage *
          Math.SQRT2 *
          Math.sin(2 * Math.PI * DEFAULTS.lineFrequency * time)
        ) - 1.4
      )
  );

  // 3. MOSFET PWM gate signal
  const pwm = makeSamples(
    samples,
    switchingDuration,
    (time) => {
      const phase =
        (time * switchingFrequency) % 1;

      return phase < duty ? 1 : 0;
    }
  );

  // 4. Transformer primary magnetizing current
  
const primaryCurrent = makeSamples(
  samples,
  switchingDuration,
  (time) => {
    const phase =
      (time * switchingFrequency) % 1;

    if (primaryCCM) {
      return triangleCurrent(
        time,
        switchingFrequency,
        duty,
        primaryMinimum,
        primaryRipple
      );
    }

    // DCM: magnetizing current starts at zero,
    // increases during MOSFET ON time,
    // then decreases to zero during OFF time.

    if (phase < duty) {
      return primaryRipple * (phase / duty);
    }

    const reflectedVoltage =
      (outputVoltage + DEFAULTS.secondaryDiodeDrop) /
      results.converter.turnsRatio;

    const demagnetizationFraction =
      (primaryRipple *
        results.assumptions.magnetizingInductance *
        switchingFrequency) /
      Math.max(reflectedVoltage, 0.001);

    const decayEnd = duty + demagnetizationFraction;

    if (phase < decayEnd) {
      return primaryRipple *
        (1 - (phase - duty) / demagnetizationFraction);
    }

    return 0;
  }
);


  // 5. Secondary rectifier current.
  // Current flows during the MOSFET OFF interval.
  const secondaryCurrent = makeSamples(
    samples,
    switchingDuration,
    (time) => {
      const phase =
        (time * switchingFrequency) % 1;

      if (phase < duty) return 0;

      const offPhase = (phase - duty) / (1 - duty);

      return Math.max(
        0,
        secondaryAverage * 2 * (1 - offPhase)
      );
    }
  );

  // 6. Output capacitor voltage ripple approximation.
  const ripple = results.output.rippleVoltage;

  const outputWaveform = makeSamples(
    samples,
    switchingDuration,
    (time) => {
      const phase =
        (time * switchingFrequency) % 1;

      // Approximate discharge and recharge shape.
      return (
        outputVoltage +
        ripple * (0.5 - phase)
      );
    }
  );

  return {
    acInput,
    rectifiedDC,
    pwm,
    primaryCurrent,
    secondaryCurrent,
    outputWaveform,

    metadata: {
      mainsDurationMs: mainsDuration * 1000,
      switchingDurationMs: switchingDuration * 1000,
      switchingFrequency,
      dutyCycle: duty * 100,
      primaryCCM,
      secondaryCCM,
      primaryMinimum: Number(primaryMinimum.toFixed(4)),
      primaryMaximum: Number(primaryMaximum.toFixed(4)),
      secondaryAverage: Number(secondaryAverage.toFixed(4)),
      secondaryCCMWarning: !secondaryCCM,
    },
  };
}
