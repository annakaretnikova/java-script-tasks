window.TASKS_THEME1 = {
  id: "theme1", // уникальный id для localStorage
  title: "1. Основы JavaScript",
  topic: "let, const, typeof, преобразование, операторы, if, циклы",
  description: "Переменные, типы данных, преобразование строк в числа, арифметика, сравнение, логика, условия, циклы, накопление суммы.",

  run(container) {
    container.textContent = ""; // очищаем область результата перед выводом

    // объявление переменных: let можно менять, const нельзя
    let count = 5;
    const price = 250;

    // значения разных типов для проверки typeof
    let text = "100";
    let number = 100;
    let flag = true;
    let empty = null;
    let unknown; // undefined по умолчанию

    // группа 1: переменные и типы данных
    // значения вписаны в HTML вручную, потому что они известны заранее
    makeGroup(container, "Переменные и типы данных", 
      "let — переменная, const — константа. typeof показывает тип значения.",
      [
        'let count = <span class="val-number">5</span>, const price = <span class="val-number">250</span>',
        'typeof text = <span class="val-string">"string"</span>',
        'typeof number = <span class="val-string">"number"</span>',
        'typeof flag = <span class="val-string">"boolean"</span>',
        'typeof empty = <span class="val-string">"object"</span> (исторический баг JS)',
        'typeof unknown = <span class="val-string">"undefined"</span>'
      ]
    );

    // преобразование строки в число тремя способами
    let converted = Number(text);   // универсальный способ
    let converted2 = parseInt(text); // только целая часть
    let converted3 = +text;          // короткая запись

    // группа 2: преобразование строк в числа
    makeGroup(container, "Преобразование строк в числа",
      "Три способа превратить строку в число: Number(), parseInt(), унарный плюс.",
      [
        'Number("100") = <span class="val-number">' + converted + '</span>',
        'parseInt("100") = <span class="val-number">' + converted2 + '</span>',
        '+"100" = <span class="val-number">' + converted3 + '</span>'
      ]
    );

    // арифметические операторы
    let sum = count + converted;
    let diff = converted - count;
    let mult = count * price;
    let div = converted / count;
    let mod = converted % 3; // остаток от деления

    // группа 3: арифметика
    makeGroup(container, "Арифметические операторы",
      "Стандартные математические операции. % — остаток от деления.",
      [
        'count + converted = <span class="val-number">' + sum + '</span>',
        'converted - count = <span class="val-number">' + diff + '</span>',
        'count * price = <span class="val-number">' + mult + '</span> ₽',
        'converted / count = <span class="val-number">' + div + '</span>',
        'converted % 3 = <span class="val-number">' + mod + '</span>'
      ]
    );

    // операторы сравнения: нестрогое == и строгое ===
    let eq = (text == number);
    let strictEq = (text === number);
    let notEq = (text != number);
    let strictNotEq = (text !== number);
    let more = (number > count);
    let less = (number < count);

    // группа 4: сравнение
    // тернарный оператор выбирает цвет для true/false
    makeGroup(container, "Операторы сравнения",
      "== сравнивает значения, === сравнивает значения и типы. Строгое сравнение безопаснее.",
      [
        'text == number: ' + (eq ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>') + ' (нестрогое)',
        'text === number: ' + (strictEq ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>') + ' (строгое, разный тип)',
        'text != number: ' + (notEq ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>'),
        'text !== number: ' + (strictNotEq ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>'),
        'number > count: ' + (more ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>'),
        'number < count: ' + (less ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>')
      ]
    );

    // логические операторы
    let andResult = (number > 0 && count > 0);  // И
    let orResult = (number < 0 || count > 0);   // ИЛИ
    let notResult = !flag;                       // НЕ

    // группа 5: логика
    makeGroup(container, "Логические операторы",
      "&& — И (оба true), || — ИЛИ (хотя бы один true), ! — НЕ (инверсия).",
      [
        'number > 0 && count > 0: ' + (andResult ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>'),
        'number < 0 || count > 0: ' + (orResult ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>'),
        '!flag: ' + (notResult ? '<span class="val-bool-true">true</span>' : '<span class="val-bool-false">false</span>')
      ]
    );

    // условная конструкция if / else if / else
    let status;
    if (number > 100) status = "число больше 100";
    else if (number === 100) status = "число равно 100";
    else status = "число меньше 100";

    // группа 6: условия
    makeGroup(container, "Условные конструкции",
      "if/else if/else — ветвление по условиям. Выполняется первый подходящий блок.",
      [
        'if/else if/else: <span class="val-string">"' + status + '"</span>'
      ]
    );

    // цикл for: накапливаем сумму
    let total = 0;
    for (let i = 1; i <= 6; i++) total += 250;

    // цикл while: сумма чисел от 1 до 5
    let whileSum = 0, j = 1;
    while (j <= 5) { whileSum += j; j++; }

    // цикл for...of: перебор массива строк
    let names = ["Анастасия", "Ольга", "Илья"];
    let greetings = [];
    for (const name of names) greetings.push("Привет, " + name);

    // группа 7: циклы
    makeGroup(container, "Циклы",
      "for — счетчик, while — условие, for...of — перебор массива.",
      [
        'for: сумма 6 товаров по 250 = <span class="val-number">' + total + ' ₽</span>',
        'while: сумма 1..5 = <span class="val-number">' + whileSum + '</span>',
        'for...of: <span class="val-string">' + greetings.join("; ") + '</span>'
      ]
    );
  }
};
