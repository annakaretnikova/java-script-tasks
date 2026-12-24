// Тема 6. Формы и валидация
// input, select, Number, trim, пустые поля, длина строки, диапазон,
// isInteger, isFinite, классы ошибок, очистка.
window.TASKS_THEME6 = {
  id: "theme6",
  title: "6. Формы и валидация",
  topic: "input, select, Number, trim, пустые поля, длина строки, диапазон, isInteger, isFinite, классы ошибок, очистка",
  description: "Получение значений из input и select, преобразование в число, проверка пустых полей, длины, диапазона, целых и конечных чисел, вывод ошибок, очистка формы.",

  run(container) {
    container.textContent = ""; // очищаем область результата

    // группа-инструкция без строк
    makeGroup(container, "Инструкция к интерактиву",
      "Заполните форму ниже. Попробуйте ввести некорректные данные (пустое имя, возраст буквами или вне диапазона), чтобы увидеть обработку ошибок и красную рамку.",
      []
    );

    let form = document.createElement("form");

    // текстовое поле для имени
    let nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.placeholder = "Имя (минимум 3 символа)";

    // поле возраста: type="text", чтобы можно было ввести буквы и показать ошибку
    // если бы был type="number", браузер сам блокировал бы буквы
    let ageInput = document.createElement("input");
    ageInput.type = "text";
    ageInput.placeholder = "Возраст (целое от 1 до 120)";

    // выпадающий список ролей
    let roleSelect = document.createElement("select");
    let option1 = document.createElement("option");
    option1.value = "student";
    option1.textContent = "Ученик";
    let option2 = document.createElement("option");
    option2.value = "teacher";
    option2.textContent = "Преподаватель";
    roleSelect.appendChild(option1);
    roleSelect.appendChild(option2);

    // кнопка submit отправляет форму, type="button" — просто кнопка
    let submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.textContent = "Проверить";

    let resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.textContent = "Очистить";

    form.appendChild(nameInput);
    form.appendChild(ageInput);
    form.appendChild(roleSelect);
    form.appendChild(submitBtn);
    form.appendChild(resetBtn);

    let message = document.createElement("p");
    message.className = "message";

    let result = document.createElement("div");
    result.className = "result";
    result.textContent = "Результат проверки появится здесь";

    container.appendChild(form);
    container.appendChild(message);
    container.appendChild(result);

    // обработчик submit: preventDefault отменяет перезагрузку страницы
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      // сбрасываем прошлые сообщения и классы ошибок
      message.textContent = "";
      message.classList.remove("ok");
      nameInput.classList.remove("error");
      ageInput.classList.remove("error");

      // trim удаляет лишние пробелы по краям
      let name = nameInput.value.trim();
      let age = Number(ageInput.value.trim()); // преобразуем строку в число
      let role = roleSelect.value; // выбранное значение select

      // проверка пустого поля
      if (!name) {
        message.textContent = "Имя не должно быть пустым";
        nameInput.classList.add("error");
        return; // прерываем проверку
      }

      // проверка длины строки
      if (name.length < 3) {
        message.textContent = "Имя должно содержать минимум 3 символа";
        nameInput.classList.add("error");
        return;
      }

      // проверка, что поле возраста не пустое до преобразования
      // иначе Number("") даст 0 и проверка isFinite пройдёт
      if (!ageInput.value.trim()) {
        message.textContent = "Возраст не должен быть пустым";
        ageInput.classList.add("error");
        return;
      }

      // Number.isFinite ловит NaN и Infinity (буквы, пустое значение)
      if (!Number.isFinite(age)) {
        message.textContent = "Возраст должен быть конечным числом";
        ageInput.classList.add("error");
        return;
      }

      // Number.isInteger ловит дробные числа
      if (!Number.isInteger(age)) {
        message.textContent = "Возраст должен быть целым числом";
        ageInput.classList.add("error");
        return;
      }

      // проверка числового диапазона
      if (age < 1 || age > 120) {
        message.textContent = "Возраст должен быть от 1 до 120";
        ageInput.classList.add("error");
        return;
      }

      // если все проверки пройдены — выводим результат
      message.classList.add("ok");
      message.textContent = "Проверка пройдена";

      result.textContent = "Имя: " + name + ", возраст: " + age + ", роль: " + role;

      // очистка полей формы
      nameInput.value = "";
      ageInput.value = "";
      roleSelect.value = "student";
    });

    // кнопка «Очистить»: сбрасываем поля, сообщения, классы и результат
    resetBtn.addEventListener("click", function () {
      nameInput.value = "";
      ageInput.value = "";
      roleSelect.value = "student";
      message.textContent = "";
      message.classList.remove("ok");
      nameInput.classList.remove("error");
      ageInput.classList.remove("error");
      result.textContent = "Результат проверки появится здесь";
    });
  }
};
