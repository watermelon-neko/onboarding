import * as temperature from "./lib/temperature.js";
import * as distance from "./lib/distance.js";
import * as weight from "./lib/weight.js";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const defaults = JSON.parse(
  readFileSync(join(__dirname, "../config/defaults.json"), "utf-8")
);

const unitTypeMap = {
  km: "distance", mi: "distance", m: "distance",
  g: "weight", oz: "weight", lb: "weight",
  C: "temperature", F: "temperature", K: "temperature",
};

export function getTypeFromUnit(unit) {
  return unitTypeMap[unit] || null;
}

function validateNumericValue(value) {
  const num = Number(value);
  if (Number.isNaN(num)) {
    throw new Error("Invalid number: value must be numeric");
  }
  return num;
}

function applyPrecision(value) {
  return Number(value.toFixed(defaults.precision));
}

export function convert(type, value, from, to) {
  const numericValue = validateNumericValue(value);
  let result;
  switch (type) {
    case "temperature":
      result = temperature.convertTemperature(
        numericValue,
        from || defaults.temperature.defaultFrom,
        to || defaults.temperature.defaultTo
      );
      break;
    case "distance":
      result = distance.convertDistance(numericValue, from, to);
      break;
    case "weight":
      result = weight.convertWeight(numericValue, from, to);
      break;
    default:
      throw new Error("Unknown type " + type);
  }
  return applyPrecision(result);
}

export function compare(value1, unit1, value2, unit2) {
  const type = getTypeFromUnit(unit1);
  if (!type || type !== getTypeFromUnit(unit2)) {
    throw new Error("Cannot compare values with incompatible units");
  }

  // Convert first value to second unit for comparison
  const converted1 = convert(type, value1, unit1, unit2);

  const symbol = converted1 > value2 ? ">" : converted1 < value2 ? "<" : "=";
  return `${value1} ${unit1} (${converted1} ${unit2}) ${symbol} ${value2} ${unit2}`;
}
