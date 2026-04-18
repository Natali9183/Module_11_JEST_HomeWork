const { toFahrenheit, toCelsius } = require("../src/converter");

test("0°C → 32°F", () => {
  expect(toFahrenheit(0)).toBe(32);
});

test("100°C → 212°F", () => {
  expect(toFahrenheit(100)).toBe(212);
});

test("32°F → 0°C", () => {
  expect(toCelsius(32)).toBe(0);
});

test("212°F → 100°C", () => {
  expect(toCelsius(212)).toBe(100);
});

test("-40°C → -40°F (температуры совпадают)", () => {
  expect(toFahrenheit(-40)).toBe(-40);
});

test("Абсолютный ноль по Фаренгейту → -273.15°C", () => {
  expect(toCelsius(-459.67)).toBeCloseTo(-273.15);
});

test("Очень большое число", () => {
  expect(toFahrenheit(1_000_000)).toBe(1_800_032);
});

test("0.5°C → 32.9°F", () => {
  expect(toFahrenheit(0.5)).toBeCloseTo(32.9);
});

test("Ошибка при вводе строки", () => {
  expect(() => toFahrenheit("abc")).toThrow("Input must be a valid number");
});

test("Ошибка при вводе NaN", () => {
  expect(() => toCelsius(NaN)).toThrow("Input must be a valid number");
});

test("Ошибка при вводе Infinity", () => {
  expect(() => toFahrenheit(Infinity)).toThrow("Input must be a valid number");
});

test("throws error when Celsius is below absolute zero", () => {
  expect(() => toFahrenheit(-300)).toThrow(
    "Temperature cannot be below absolute zero (-273.15°C)",
  );
});

test("throws error when Fahrenheit is below absolute zero", () => {
  expect(() => toCelsius(-500)).toThrow(
    "Temperature cannot be below absolute zero (-459.67°F)",
  );
});

test("absolute zero is valid: -273.15°C → -459.67°F", () => {
  expect(toFahrenheit(-273.15)).toBeCloseTo(-459.67);
});
