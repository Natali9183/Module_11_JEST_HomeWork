const { toFahrenheit, toCelsius } = require("./converter");

function validateInputForUI(value, scale) {
  if (value === null || value.trim() === "") {
    throw new Error("Поле не может быть пустым");
  }

  const num = Number(value);

  if (!Number.isFinite(num)) {
    throw new Error("Введите корректное число");
  }

  if (scale === "C" && num < -273.15) {
    throw new Error("Температура ниже абсолютного нуля (-273.15°C)");
  }

  if (scale === "F" && num < -459.67) {
    throw new Error("Температура ниже абсолютного нуля (-459.67°F)");
  }

  return num;
}

function runConverter() {
  const choice = prompt(
    "Выберите направление перевода:\n1 — Цельсий → Фаренгейт\n2 — Фаренгейт → Цельсий",
  );

  try {
    if (choice === "1") {
      const input = prompt("Введите температуру в °C:");
      const c = validateInputForUI(input, "C");
      const f = toFahrenheit(c);
      alert(`${c}°C равны ${f}°F`);
    } else if (choice === "2") {
      const input = prompt("Введите температуру в °F:");
      const f = validateInputForUI(input, "F");
      const c = toCelsius(f);
      alert(`${f}°F равны ${c}°C`);
    } else {
      alert("Неверный выбор");
    }
  } catch (e) {
    alert("Ошибка: " + e.message);
  }
}

window.runConverter = runConverter;
