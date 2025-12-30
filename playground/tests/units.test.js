import { test } from "node:test";
import { strictEqual } from "node:assert";
import { convertTemperature } from "../src/lib/temperature.js";
import { convertDistance } from "../src/lib/distance.js";
import { convertWeight } from "../src/lib/weight.js";

// Kelvin temperature conversions
test("converts Kelvin to Celsius", () => {
  strictEqual(convertTemperature(273.15, "K", "C"), 0);
  strictEqual(convertTemperature(373.15, "K", "C"), 100);
});

test("converts Celsius to Kelvin", () => {
  strictEqual(convertTemperature(0, "C", "K"), 273.15);
  strictEqual(convertTemperature(100, "C", "K"), 373.15);
});

test("converts Kelvin to Fahrenheit", () => {
  strictEqual(convertTemperature(273.15, "K", "F"), 32);
  strictEqual(convertTemperature(373.15, "K", "F"), 212);
});

test("converts Fahrenheit to Kelvin", () => {
  strictEqual(convertTemperature(32, "F", "K"), 273.15);
  strictEqual(convertTemperature(212, "F", "K"), 373.15);
});

// Meter distance conversions
test("converts meters to kilometers", () => {
  strictEqual(convertDistance(1000, "m", "km"), 1);
  strictEqual(convertDistance(5000, "m", "km"), 5);
});

test("converts kilometers to meters", () => {
  strictEqual(convertDistance(1, "km", "m"), 1000);
  strictEqual(convertDistance(5, "km", "m"), 5000);
});

test("converts meters to miles", () => {
  const result = convertDistance(1609.344, "m", "mi");
  // 1609.344 meters = 1 mile (approximately)
  strictEqual(Math.abs(result - 1) < 0.001, true);
});

test("converts miles to meters", () => {
  const result = convertDistance(1, "mi", "m");
  // 1 mile = 1609.344 meters (approximately)
  strictEqual(Math.abs(result - 1609.344) < 1, true);
});

// Pound weight conversions
test("converts pounds to grams", () => {
  strictEqual(convertWeight(1, "lb", "g"), 453.592);
  strictEqual(convertWeight(2, "lb", "g"), 907.184);
});

test("converts grams to pounds", () => {
  const result = convertWeight(453.592, "g", "lb");
  strictEqual(Math.abs(result - 1) < 0.001, true);
});

test("converts pounds to ounces", () => {
  strictEqual(convertWeight(1, "lb", "oz"), 16);
  strictEqual(convertWeight(2, "lb", "oz"), 32);
});

test("converts ounces to pounds", () => {
  strictEqual(convertWeight(16, "oz", "lb"), 1);
  strictEqual(convertWeight(32, "oz", "lb"), 2);
});
