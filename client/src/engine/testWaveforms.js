
import { simulateSMPS } from "./smpsEngine.js";
import { generateWaveforms } from "./waveformEngine.js";

const params = {
  inputVoltage: 230,
  frequency: 65,
  dutyCycle: 45,
  load: 40,
};

const results = simulateSMPS(params);

const waveforms = generateWaveforms(params, results);

console.log("\n========== SWITCHLAB WAVEFORM TEST ==========\n");

for (const [name, data] of Object.entries(waveforms)) {
  if (Array.isArray(data)) {
    console.log(`${name}:`);
    console.log("Samples:", data.length);
    console.log("First sample:", data[0]);
    console.log("Last sample:", data[data.length - 1]);
    console.log("");
  }
}

console.log("METADATA:");
console.log(waveforms.metadata);

console.log("\n==============================================");
