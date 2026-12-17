const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const summary = document.getElementById("summary");
const clearBtn = document.getElementById("clear-done");

let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
  list.innerHTML = "";
  if (tasks.length === 0) {
    list.innerHTML = '<li class="empty">No tasks yet. Add your first one above.</li>';
  }
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("done");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", "Mark done");
    check.addEventListener("change", () => {
      tasks[i].done = check.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.type = "button";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      tasks.splice(i, 1);
      save();
      render();
    });

    li.append(check, text, del);
    list.appendChild(li);
  });

  const done = tasks.filter(t => t.done).length;
  summary.textContent = tasks.length
    ? `${done} of ${tasks.length} tasks done`
    : "Nothing on your list";
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  tasks.push({ text: value, done: false });
  input.value = "";
  save();
  render();
});

clearBtn.addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save();
  render();
});

render();
