// Тема 4. Объекты и массивы объектов
// Создание, свойства, добавление и удаление, поиск по id, фильтрация, сумма.
window.TASKS_THEME4 = {
  id: "theme4",
  title: "4. Объекты и массивы объектов",
  topic: "Создание, свойства, добавление и удаление, поиск по id, фильтрация, сумма",
  description: "Создание объектов, изменение свойств, добавление и удаление из массива, поиск по идентификатору, фильтрация по нескольким условиям, подсчёт суммы, null и undefined.",

  run(container) {
    container.textContent = ""; // очищаем область результата

    // исходный массив объектов
    let users = [
      { id: 1, name: "Анна", age: 20, active: true },
      { id: 2, name: "Иван", age: 17, active: false },
      { id: 3, name: "Ольга", age: 25, active: true },
      { id: 4, name: "Пётр", age: 30, active: false }
    ];

    // создание объекта, чтение и изменение свойств
    let user = { id: 5, name: "Мария", age: 22, active: true };
    let userName = user.name;
    user.age = 23;
    users.push(user); // добавление в массив

    // создание уникального идентификатора
    // находим максимальный id через reduce и Math.max, прибавляем 1
    let newId = users.reduce(function (max, u) { return Math.max(max, u.id); }, 0) + 1;

    // поиск объекта по идентификатору
    function findById(id) {
      return users.find(function (u) { return u.id === id; });
    }
    let foundUser = findById(3);

    // фильтрация по двум условиям
    let activeAdults = users.filter(function (u) { return u.active === true && u.age >= 18; });

    // получение отдельных свойств через map
    let names = users.map(function (u) { return u.name; });

    // подсчёт количества и суммы числовых свойств
    let count = users.length;
    let totalAge = users.reduce(function (acc, u) { return acc + u.age; }, 0);

    // удаление объекта: findIndex + splice
    // проверка !== -1 обязательна, иначе splice(-1, 1) удалит последний элемент
    let indexToDelete = users.findIndex(function (u) { return u.id === 2; });
    if (indexToDelete !== -1) users.splice(indexToDelete, 1);

    // разница между null и undefined
    // null — свойство есть, значение намеренно пустое
    // undefined — свойства нет вообще
    let emptyObject = { name: "Тест", age: null };
    let nullValue = emptyObject.age;
    let undefinedValue = emptyObject.unknownField;

    // группа 1: создание и изменение объектов
    makeGroup(container, "Создание и изменение объектов",
      "Объекты хранят данные в формате ключ: значение. Свойства можно читать и перезаписывать.",
      [
        'user.name = <span class="val-string">"' + userName + '"</span>',
        'user.age после изменения = <span class="val-number">' + user.age + '</span>',
        'новый уникальный id = <span class="val-number">' + newId + '</span>'
      ]
    );

    // группа 2: поиск и фильтрация
    // тернарный оператор защищает от undefined.name
    makeGroup(container, "Массивы объектов: поиск и фильтрация",
      "Массивы объектов — основа баз данных. find ищет один элемент, filter — несколько.",
      [
        'findById(3) = <span class="val-string">"' + (foundUser ? foundUser.name : "не найден") + '"</span>',
        'active и age >= 18: [<span class="val-string">' + activeAdults.map(u => u.name).join('", "') + '</span>]'
      ]
    );

    // группа 3: трансформация и подсчёт
    makeGroup(container, "Трансформация и подсчёт",
      "map вытаскивает нужные свойства, reduce считает сумму, length даёт количество.",
      [
        'имена всех пользователей: [<span class="val-string">' + names.join('", "') + '</span>]',
        'количество пользователей: <span class="val-number">' + count + '</span>',
        'сумма возраста: <span class="val-number">' + totalAge + '</span>'
      ]
    );

    // группа 4: удаление из массива
    makeGroup(container, "Удаление из массива",
      "findIndex находит индекс, splice удаляет элемент по индексу.",
      [
        'удалён пользователь с id = 2, осталось: [<span class="val-string">' + users.map(u => u.name).join('", "') + '</span>]'
      ]
    );

    // группа 5: null и undefined
    makeGroup(container, "null и undefined",
      "null — намеренное отсутствие значения. undefined — свойство вообще не существует.",
      [
        'null в свойстве age: <span class="val-null">null</span>',
        'undefined в отсутствующем свойстве: <span class="val-undef">undefined</span>'
      ]
    );
  }
};
