function validateNumber(value) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error("Input must be a valid number");
  }
}

function validateAbsoluteZeroC(celsius) {
  if (celsius < -273.15) {
    throw new Error("Temperature cannot be below absolute zero (-273.15°C)");
  }
}

function validateAbsoluteZeroF(fahrenheit) {
  if (fahrenheit < -459.67) {
    throw new Error("Temperature cannot be below absolute zero (-459.67°F)");
  }
}

function toFahrenheit(celsius) {
  validateNumber(celsius);
  validateAbsoluteZeroC(celsius);
  return (celsius * 9) / 5 + 32;
}

function toCelsius(fahrenheit) {
  validateNumber(fahrenheit);
  validateAbsoluteZeroF(fahrenheit);
  return ((fahrenheit - 32) * 5) / 9;
}

module.exports = { toFahrenheit, toCelsius };
