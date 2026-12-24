// Тема 3. Массивы и методы массивов
// length, push, pop, shift, unshift, slice, splice, includes, indexOf,
// forEach, map, filter, reduce, find, findIndex.
window.TASKS_THEME3 = {
  id: "theme3",
  title: "3. Массивы и методы массивов",
  topic: "length, push, pop, shift, unshift, slice, splice, includes, indexOf, forEach, map, filter, reduce, find, findIndex",
  description: "Создание массива, доступ по индексу, изменение исходного массива и возврат нового, последовательное применение методов, пустые массивы.",

  run(container) {
    container.textContent = ""; // очищаем область результата

    // исходный массив заказов
    let orders = [450, 1200, 850, 3000, 1750, 600, 4200];

    // доступ к элементам по индексу и свойство length
    let first = orders[0];
    let last = orders[orders.length - 1];
    let length = orders.length;

    // методы, изменяющие исходный массив: push, pop, shift, unshift
    let changed = orders.slice(); // копия, чтобы не менять исходный
    changed.push(900); // добавляем в конец
    let afterPush = changed.slice();
    let popped = changed.pop(); // удаляем последний
    let afterPop = changed.slice();
    let shifted = changed.shift(); // удаляем первый
    let afterShift = changed.slice();
    changed.unshift(100); // добавляем в начало
    let afterUnshift = changed.slice();

    // slice создаёт новый массив, исходный не меняет
    let sliced = orders.slice(1, 4);

    // splice изменяет исходный массив
    let spliceCopy = orders.slice();
    let removed = spliceCopy.splice(2, 1); // удаляем один элемент с индекса 2
    let afterSplice = spliceCopy.slice();

    // includes и indexOf
    let has850 = orders.includes(850);
    let index850 = orders.indexOf(850);

    // forEach: перебор с индексом
    let forEachLines = [];
    orders.forEach(function (order, index) {
      forEachLines.push("Заказ №" + (index + 1) + ": " + order + " руб.");
    });

    // map: новый массив с изменёнными значениями
    let discounted = orders.map(function (order) { return order * 0.9; });

    // filter: новый массив только подходящих элементов
    let bigOrders = orders.filter(function (order) { return order >= 1000; });

    // reduce: сворачиваем массив в одно число
    let total = orders.reduce(function (acc, order) { return acc + order; }, 0);

    // find и findIndex
    let firstBig = orders.find(function (order) { return order > 2500; });
    let cheapIndex = orders.findIndex(function (order) { return order < 700; });

    // последовательное применение: filter → map → reduce
    // каждый метод возвращает новое значение, поэтому цепочка работает
    let result = orders
      .filter(function (order) { return order >= 1000; })
      .map(function (order) { return order * 0.9; })
      .reduce(function (acc, order) { return acc + order; }, 0);

    // работа с пустым массивом
    let empty = [];
    let emptyFilter = empty.filter(function (n) { return n > 0; });
    let emptyReduce = empty.reduce(function (acc, n) { return acc + n; }, 0); // начальное значение обязательно

    // группа 1: доступ по индексу
    makeGroup(container, "Доступ к элементам и длина",
      "Массивы индексируются с 0. length возвращает количество элементов.",
      [
        'orders = [<span class="val-number">' + orders.join(', ') + '</span>]',
        'orders[0] = <span class="val-number">' + first + '</span>',
        'orders[orders.length - 1] = <span class="val-number">' + last + '</span>',
        'orders.length = <span class="val-number">' + length + '</span>'
      ]
    );

    // группа 2: методы, изменяющие массив
    makeGroup(container, "Методы, изменяющие исходный массив",
      "push/unshift добавляют, pop/shift удаляют. splice удаляет/вставляет по индексу. Все они меняют сам массив.",
      [
        'push(900): [<span class="val-number">' + afterPush.join(', ') + '</span>]',
        'pop() вернул <span class="val-number">' + popped + '</span>: [<span class="val-number">' + afterPop.join(', ') + '</span>]',
        'shift() вернул <span class="val-number">' + shifted + '</span>: [<span class="val-number">' + afterShift.join(', ') + '</span>]',
        'unshift(100): [<span class="val-number">' + afterUnshift.join(', ') + '</span>]',
        'splice(2, 1) удалил [<span class="val-number">' + removed + '</span>]: [<span class="val-number">' + afterSplice.join(', ') + '</span>]'
      ]
    );

    // группа 3: методы, создающие новый массив
    makeGroup(container, "Методы, создающие новый массив",
      "slice возвращает копию части массива, не трогая оригинал.",
      [
        'slice(1, 4): [<span class="val-number">' + sliced.join(', ') + '</span>]'
      ]
    );

    // группа 4: поиск и проверка
    makeGroup(container, "Поиск и проверка",
      "includes проверяет наличие, indexOf ищет индекс. find ищет элемент, findIndex — его индекс.",
      [
        'includes(850) = <span class="val-bool-' + has850 + '">' + has850 + '</span>',
        'indexOf(850) = <span class="val-number">' + index850 + '</span>',
        'find (>2500) = <span class="val-number">' + firstBig + '</span>',
        'findIndex (<700) = <span class="val-number">' + cheapIndex + '</span>'
      ]
    );

    // группа 5: перебор и трансформация
    // toFixed(2) оставляет два знака после запятой
    makeGroup(container, "Перебор и трансформация",
      "forEach просто перебирает, map создаёт новый массив, filter оставляет подходящее, reduce сводит к одному значению.",
      [
        'forEach: ' + forEachLines.join('; '),
        'map (скидка 10%): [<span class="val-number">' + discounted.map(n => n.toFixed(2)).join(', ') + '</span>]',
        'filter (>=1000): [<span class="val-number">' + bigOrders.join(', ') + '</span>]',
        'reduce (сумма): <span class="val-number">' + total + ' ₽</span>'
      ]
    );

    // группа 6: цепочка методов и пустые массивы
    makeGroup(container, "Цепочка методов и пустые массивы",
      "Методы можно вызывать друг за другом. Пустой массив с reduce требует начальное значение, иначе будет ошибка.",
      [
        'filter + map + reduce: <span class="val-number">' + result.toFixed(2) + ' ₽</span>',
        'пустой массив, filter: [] (длина <span class="val-number">' + emptyFilter.length + '</span>)',
        'пустой массив, reduce(0): <span class="val-number">' + emptyReduce + '</span>'
      ]
    );
  }
};
