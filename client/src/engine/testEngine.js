
import { simulateSMPS } from "./smpsEngine.js";

const params = {
  inputVoltage: 230,
  frequency: 65,
  dutyCycle: 45,
  load: 40,
};

const result = simulateSMPS(params);

console.log("\n========== SWITCHLAB ENGINE TEST ==========\n");

console.log("INPUT");
console.log(result.input);

console.log("\nDC BUS");
console.log(result.dcBus);

console.log("\nCONVERTER");
console.log(result.converter);

console.log("\nOUTPUT");
console.log(result.output);

console.log("\nINPUT POWER");
console.log(result.inputPower, "W");

console.log("\nWARNINGS");
console.log(result.warnings);

console.log("\n===========================================\n");
