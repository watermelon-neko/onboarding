#!/usr/bin/env node
import { convert, compare } from "../src/convert.js";

const [,, command, ...args] = process.argv;

if (command === "compare") {
  const [value1, unit1, value2, unit2] = args;
  if (!value1 || !unit1 || !value2 || !unit2) {
    console.error("Usage: convert compare <value1> <unit1> <value2> <unit2>");
    process.exit(1);
  }
  const result = compare(Number(value1), unit1, Number(value2), unit2);
  console.log(result);
} else {
  // Existing convert logic: command is the type
  const type = command;
  const [value, from, to] = args;
  if (!type || !value) {
    console.error("Usage: convert <type> <value> [from] [to]");
    process.exit(1);
  }
  const result = convert(type, Number(value), from, to);
  console.log(result);
}
