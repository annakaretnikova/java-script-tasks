// Тема 5. Работа с DOM и события
// querySelector, createElement, appendChild, textContent,
// classList, addEventListener, event.target, preventDefault.
window.TASKS_THEME5 = {
  id: "theme5",
  title: "5. Работа с DOM и события",
  topic: "querySelector, createElement, appendChild, textContent, classList, addEventListener, event.target, preventDefault",
  description: "Динамическое создание элементов, работа с классами, data-атрибуты, события click и input, безопасный вывод текста.",

  run(container) {
    container.textContent = ""; // очищаем область результата

    // группа-инструкция без строк: передаём пустой массив
    makeGroup(container, "Инструкция к интерактиву",
      "Ниже расположен интерактивный стенд. Попробуйте добавить элементы, удалить их, ввести текст в поле и переключить класс. Все действия обрабатываются через addEventListener.",
      []
    );

    let counter = 0; // счётчик добавленных элементов

    // создаём элементы через createElement
    let info = document.createElement("p");
    info.textContent = "Нажмите кнопку, чтобы добавить элемент. Счётчик: 0";
    info.className = "result";

    let btn = document.createElement("button");
    btn.textContent = "Добавить элемент";
    btn.dataset.action = "add"; // создаёт атрибут data-action="add"

    let clearBtn = document.createElement("button");
    clearBtn.textContent = "Очистить";

    let list = document.createElement("div");
    list.className = "result";

    // собираем кнопки в строку через appendChild
    let row = document.createElement("div");
    row.className = "row";
    row.appendChild(btn);
    row.appendChild(clearBtn);

    // вставляем элементы в контейнер
    container.appendChild(info);
    container.appendChild(row);
    container.appendChild(list);

    // обновляем текст счётчика
    function updateInfo() {
      info.textContent = "Нажмите кнопку, чтобы добавить элемент. Счётчик: " + counter;
    }

    // обработчик click: динамически создаём новый элемент
    btn.addEventListener("click", function (event) {
      counter++;
      updateInfo();

      let item = document.createElement("p");
      item.textContent = "Элемент №" + counter;
      item.dataset.number = counter; // сохраняем номер в data-атрибуте

      let removeBtn = document.createElement("button");
      removeBtn.textContent = "Удалить";

      // обработчик добавляется динамически созданной кнопке
      removeBtn.addEventListener("click", function () {
        item.remove(); // удаляем элемент из DOM
        counter = list.children.length; // пересчитываем счётчик по факту
        updateInfo();
      });

      item.appendChild(removeBtn);
      list.appendChild(item);

      // объект события: event.target — элемент, на котором произошло событие
      console.log("event.target:", event.target);
      console.log("data-action:", event.target.dataset.action);
    });

    // очистка списка
    clearBtn.addEventListener("click", function () {
      list.textContent = ""; // удаляем всех потомков
      counter = 0;
      updateInfo();
    });

    // поле ввода: события input и change
    let input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Введите текст";

    let output = document.createElement("p");
    output.className = "result";
    output.textContent = "Здесь появится текст";

    // input срабатывает на каждое нажатие клавиши
    input.addEventListener("input", function () {
      output.textContent = "input (сразу): " + input.value;
    });

    // change срабатывает после потери фокуса или нажатия Enter
    input.addEventListener("change", function () {
      output.textContent = "change (после потери фокуса): " + input.value;
    });

    // classList.toggle и classList.contains
    let toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Переключить класс";

    let block = document.createElement("div");
    block.className = "result";
    block.textContent = "Блок для classList.toggle";

    toggleBtn.addEventListener("click", function () {
      block.classList.toggle("done"); // добавляет класс, если его нет, и удаляет, если есть
      if (block.classList.contains("done")) {
        console.log("класс done добавлен");
      } else {
        console.log("класс done удалён");
      }
    });

    container.appendChild(input);
    container.appendChild(output);
    container.appendChild(toggleBtn);
    container.appendChild(block);
  }
};
