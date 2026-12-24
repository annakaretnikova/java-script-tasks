function highlightValue(v) {
  if (v === true)  return '<span class="val-bool-true">true</span>';
  if (v === false) return '<span class="val-bool-false">false</span>';
  if (v === null)  return '<span class="val-null">null</span>';
  if (v === undefined) return '<span class="val-undef">undefined</span>';
  if (typeof v === "number") return '<span class="val-number">' + v + '</span>';
  if (typeof v === "string") return '<span class="val-string">"' + v + '"</span>';
  return String(v);
}

function makeGroup(container, title, description, lines) {
  let group = document.createElement("div");
  group.className = "group";
  
  let h = document.createElement("h4");
  h.textContent = title;
  group.appendChild(h);
  
  if (description) {
    let desc = document.createElement("p");
    desc.className = "description";
    desc.textContent = description;
    group.appendChild(desc);
  }
  
  lines.forEach(function (line) {
    let p = document.createElement("p");
    p.className = "row-line";
    p.innerHTML = line;
    group.appendChild(p);
  });
  
  container.appendChild(group);
}
let TASKS = [
  window.TASKS_THEME1,
  window.TASKS_THEME2,
  window.TASKS_THEME3,
  window.TASKS_THEME4,
  window.TASKS_THEME5,
  window.TASKS_THEME6
];

let tasksList = document.querySelector("#tasksList");
let statTotal = document.querySelector("#stat-total");
let statSolved = document.querySelector("#stat-solved");
let statPercent = document.querySelector("#stat-percent");
let resetProgress = document.querySelector("#resetProgress");

let modal = document.querySelector("#modal");
let modalTitle = document.querySelector("#modalTitle");
let modalDesc = document.querySelector("#modalDesc");
let modalResult = document.querySelector("#modalResult");
let modalMessage = document.querySelector("#modalMessage");
let runBtn = document.querySelector("#runBtn");
let modalClose = document.querySelector("#modalClose");
let closeBtn = document.querySelector("#closeBtn");

let currentTask = null;

function getProgress() {
  let raw = localStorage.getItem("js_trainer_progress");
  if (!raw) {
    return {};
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return {};
  }
}

function saveProgress(progress) {
  localStorage.setItem("js_trainer_progress", JSON.stringify(progress));
}

function showStats() {
  let progress = getProgress();
  let solved = 0;

  TASKS.forEach(function (task) {
    if (progress[task.id]) {
      solved++;
    }
  });

  statTotal.textContent = TASKS.length;
  statSolved.textContent = solved;
  statPercent.textContent = Math.round((solved / TASKS.length) * 100) + "%";
}

function showTasks() {
  let progress = getProgress();
  tasksList.textContent = "";

  TASKS.forEach(function (task) {
    let card = document.createElement("div");
    card.className = "card";
    if (progress[task.id]) {
      card.className = "card done";
    }

    let topic = document.createElement("p");
    topic.className = "hint";
    topic.textContent = task.topic;

    let title = document.createElement("h3");
    title.textContent = task.title;

    let desc = document.createElement("p");
    desc.textContent = task.description;

    let btn = document.createElement("button");
    btn.textContent = progress[task.id] ? "Повторить" : "Открыть";

    btn.addEventListener("click", function () {
      openModal(task);
    });

    card.appendChild(topic);
    card.appendChild(title);
    card.appendChild(desc);
    card.appendChild(btn);

    tasksList.appendChild(card);
  });
}

function openModal(task) {
  currentTask = task;
  modalTitle.textContent = task.title;
  modalDesc.textContent = task.description;
  modalResult.textContent = "";
  modalMessage.textContent = "";
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
  currentTask = null;
}

function runCurrentTask() {
  if (!currentTask) {
    return;
  }

  modalResult.textContent = "";
  modalMessage.textContent = "";

  try {
    currentTask.run(modalResult);
  } catch (e) {
    modalMessage.textContent = "Ошибка выполнения: " + e.message;
    return;
  }

  let progress = getProgress();
  progress[currentTask.id] = true;
  saveProgress(progress);

  modalMessage.className = "message ok";
  modalMessage.textContent = "Задание выполнено";

  showStats();
  showTasks();
}

runBtn.addEventListener("click", function () {
  runCurrentTask();
});

modalClose.addEventListener("click", closeModal);
closeBtn.addEventListener("click", closeModal);

resetProgress.addEventListener("click", function () {
  if (confirm("Сбросить прогресс?")) {
    localStorage.removeItem("js_trainer_progress");
    modalMessage.textContent = "";
    showStats();
    showTasks();
  }
});

showStats();
showTasks();