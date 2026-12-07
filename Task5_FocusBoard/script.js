const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const prioritySelect = document.getElementById("priority-select");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");
const filterBar = document.getElementById("filter-bar");
const themeToggle = document.getElementById("theme-toggle");
const clearCompletedButton = document.getElementById("clear-completed");

let tasks = [];
let currentFilter = "all";

try {
    const savedTasks = JSON.parse(localStorage.getItem("focusboard_tasks") || "[]");

    if (Array.isArray(savedTasks)) {
        tasks = savedTasks.filter((task) =>
            task &&
            typeof task.id === "number" &&
            typeof task.text === "string" &&
            ["high", "medium", "low"].includes(task.priority) &&
            typeof task.completed === "boolean"
        );
    }
} catch (error) {
    console.error("Could not load saved tasks.", error);
}

function saveTasks() {
    localStorage.setItem("focusboard_tasks", JSON.stringify(tasks));
}

function updateCounter() {
    const left = tasks.filter((task) => !task.completed).length;
    const taskWord = left === 1 ? "task" : "tasks";

    taskCounter.textContent = `${left} ${taskWord} remaining`;
    clearCompletedButton.disabled = !tasks.some((task) => task.completed);
}

function createTaskRow(task) {
    const row = document.createElement("li");
    const label = document.createElement("div");
    const checkbox = document.createElement("input");
    const taskText = document.createElement("span");
    const badge = document.createElement("span");
    const deleteButton = document.createElement("button");
    let clickTimer;

    row.className = `task-item priority-${task.priority}`;
    if (task.completed) {
        row.classList.add("completed");
    }

    label.className = "task-label";
    checkbox.className = "task-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as complete`);
    taskText.className = "task-text";
    taskText.textContent = task.text;
    taskText.setAttribute("role", "button");
    taskText.setAttribute("tabindex", "0");
    taskText.setAttribute("aria-label", `Toggle ${task.text}`);
    badge.className = `priority-badge priority-${task.priority}`;
    badge.textContent = task.priority;
    deleteButton.className = "delete-button";
    deleteButton.type = "button";
    deleteButton.textContent = "×";
    deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

    function toggleTask() {
        task.completed = !task.completed;
        saveTasks();
        renderTasks();
    }

    checkbox.addEventListener("change", toggleTask);

    taskText.addEventListener("click", () => {
        clearTimeout(clickTimer);
        clickTimer = setTimeout(toggleTask, 250);
    });

    taskText.addEventListener("dblclick", (event) => {
        event.preventDefault();
        event.stopPropagation();
        clearTimeout(clickTimer);
        editTask(task, taskText);
    });

    taskText.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleTask();
        }
    });

    deleteButton.addEventListener("click", () => {
        tasks = tasks.filter((savedTask) => savedTask.id !== task.id);
        saveTasks();
        renderTasks();
    });

    label.append(checkbox, taskText);
    row.append(label, badge, deleteButton);
    return row;
}

function editTask(task, taskText) {
    const input = document.createElement("input");
    let finished = false;

    input.className = "edit-input";
    input.type = "text";
    input.value = task.text;
    input.setAttribute("aria-label", "Edit task");
    taskText.replaceWith(input);
    input.focus();
    input.select();

    function finishEditing(saveChange) {
        if (finished) {
            return;
        }

        finished = true;
        const newText = input.value.trim();

        if (saveChange && newText) {
            task.text = newText;
            saveTasks();
        }

        renderTasks();
    }

    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
            event.preventDefault();
            finishEditing(true);
        }

        if (event.key === "Escape") {
            finishEditing(false);
        }
    });

    input.addEventListener("blur", () => finishEditing(true));
}

function renderTasks() {
    taskList.replaceChildren();

    const visibleTasks = tasks.filter((task) => {
        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    if (visibleTasks.length === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.className = "task-item empty-message";
        emptyMessage.textContent = tasks.length === 0
            ? "No tasks yet. Add one above!"
            : "No tasks in this list.";
        taskList.append(emptyMessage);
    } else {
        visibleTasks.forEach((task) => {
            taskList.append(createTaskRow(task));
        });
    }

    updateCounter();
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();

    if (!text) {
        return;
    }

    let id = Date.now();
    while (tasks.some((task) => task.id === id)) {
        id += 1;
    }

    tasks.push({
        id,
        text,
        priority: prioritySelect.value,
        completed: false
    });

    saveTasks();
    taskForm.reset();
    prioritySelect.value = "medium";
    taskInput.focus();
    renderTasks();
});

filterBar.addEventListener("click", (event) => {
    const clickedButton = event.target.closest(".filter-btn");

    if (!clickedButton) {
        return;
    }

    currentFilter = clickedButton.dataset.filter;
    filterBar.querySelectorAll(".filter-btn").forEach((button) => {
        button.classList.toggle("active", button === clickedButton);
    });
    renderTasks();
});

themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark-theme");
    const theme = isDark ? "dark" : "light";

    themeToggle.textContent = isDark ? "☀ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("focusboard_theme", theme);
});

clearCompletedButton.addEventListener("click", () => {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
});

const savedTheme = localStorage.getItem("focusboard_theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
}
themeToggle.textContent = savedTheme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode";

renderTasks();
