// Тема 2. Функции
// Объявление, параметры, return, стрелочные, callback.
window.TASKS_THEME2 = {
  id: "theme2",
  title: "2. Функции",
  topic: "Объявление, параметры, return, стрелочные, callback",
  description: "Обычные и стрелочные функции, параметры и аргументы, возврат результата, callback, возврат массивов и объектов, return и console.log.",

  run(container) {
    container.textContent = ""; // очищаем область результата

    // обычная функция: параметр age, возврат строки через return
    function checkAge(age) {
      if (age < 18) return "Доступ запрещён";
      return "Доступ разрешён";
    }

    // функция с двумя параметрами и проверкой диапазона скидки
    function calculateDiscount(price, discount) {
      if (discount < 0 || discount > 50) return "Некорректная скидка";
      return price - (price * discount) / 100;
    }

    // функция, возвращающая массив чётных чисел
    function getEvenNumbers(start, end) {
      let result = [];
      for (let i = start; i <= end; i++) {
        if (i % 2 === 0) result.push(i);
      }
      return result;
    }

    // функция, возвращающая объект
    function createUser(name, age) {
      return { name: name, age: age, isAdult: age >= 18 };
    }

    // стрелочные функции: короткая запись
    // если тело из одного выражения, return не нужен
    const square = (x) => x * x;
    const sumArrow = (a, b) => a + b;

    // callback-функции: передаются как аргумент
    function formalGreeting(name) { return "Здравствуйте, " + name + "!"; }
    function friendlyGreeting(name) { return "Привет, " + name + "!"; }
    function createMessage(name, callback) { return callback(name); } // вызываем переданную функцию

    // callback с операцией над числом
    function applyDiscount(total) { return total * 0.85; }
    function addDelivery(total) { return total + 350; }
    function processOrder(total, operation) { return operation(total); } // operation — callback

    // return возвращает значение, console.log выводит в консоль и возвращает undefined
    function withReturn() { return "значение вернулось через return"; }
    function withConsoleLog() {
      console.log("значение выведено через console.log");
      return undefined;
    }

    let user = createUser("Анна", 20); // сохраняем объект в переменную

    // группа 1: обычные функции и return
    makeGroup(container, "Обычные функции и return", 
      "Функция выполняет код и возвращает результат через return. Если return нет, функция возвращает undefined.",
      [
        'checkAge(15) = <span class="val-string">"' + checkAge(15) + '"</span>',
        'checkAge(20) = <span class="val-string">"' + checkAge(20) + '"</span>',
        'calculateDiscount(4000, 15) = <span class="val-number">' + calculateDiscount(4000, 15) + ' ₽</span>',
        'calculateDiscount(4000, 60) = <span class="val-string">"' + calculateDiscount(4000, 60) + '"</span>'
      ]
    );

    // группа 2: возврат массива и объекта
    // класс val-bool- склеивается с булевым значением: true → val-bool-true, false → val-bool-false
    makeGroup(container, "Возврат массивов и объектов",
      "Функции могут возвращать сложные структуры данных: массивы и объекты.",
      [
        'getEvenNumbers(1, 10) = [<span class="val-number">' + getEvenNumbers(1, 10).join(', ') + '</span>]',
        'createUser("Анна", 20) = { name: <span class="val-string">"' + user.name + '"</span>, age: <span class="val-number">' + user.age + '</span>, isAdult: <span class="val-bool-' + user.isAdult + '">' + user.isAdult + '</span> }'
      ]
    );

    // группа 3: стрелочные функции
    makeGroup(container, "Стрелочные функции",
      "Короткий синтаксис для простых функций. Если тело состоит из одного выражения, return и фигурные скобки не нужны.",
      [
        'square(5) = <span class="val-number">' + square(5) + '</span>',
        'sumArrow(3, 4) = <span class="val-number">' + sumArrow(3, 4) + '</span>'
      ]
    );

    // группа 4: callback
    makeGroup(container, "Callback-функции",
      "Callback — это функция, переданная как аргумент в другую функцию для вызова внутри неё.",
      [
        'createMessage("Анна", formalGreeting) = <span class="val-string">"' + createMessage("Анна", formalGreeting) + '"</span>',
        'createMessage("Анна", friendlyGreeting) = <span class="val-string">"' + createMessage("Анна", friendlyGreeting) + '"</span>',
        'processOrder(1000, applyDiscount) = <span class="val-number">' + processOrder(1000, applyDiscount) + ' ₽</span>',
        'processOrder(1000, addDelivery) = <span class="val-number">' + processOrder(1000, addDelivery) + ' ₽</span>'
      ]
    );

    // группа 5: return и console.log
    makeGroup(container, "return vs console.log",
      "return отдаёт значение обратно в код, а console.log просто выводит его в консоль браузера.",
      [
        'withReturn() = <span class="val-string">"' + withReturn() + '"</span>',
        'withConsoleLog() = <span class="val-undef">undefined</span> (см. консоль браузера)'
      ]
    );
  }
};
