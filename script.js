
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function saveTasks() {
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}
function addTask() {

    const text = taskInput.value.trim();

    if (text === "") return;

    const task = {
        id: Date.now(),
        text,
        completed: false
    };

    tasks.push(task);

    saveTasks();

    renderTasks();

    taskInput.value = "";
}
function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {

        filteredTasks = tasks.filter(
            task => !task.completed
        );
    }

    if (currentFilter === "completed") {

        filteredTasks = tasks.filter(
            task => task.completed
        );
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="actions">

                <button class="complete-btn">
                    ✓
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });
}

function editTask(id) {

    const task = tasks.find(
        task => task.id == id
    );

    const updatedText = prompt(
        "Edit Task",
        task.text
    );

    if (updatedText !== null &&
        updatedText.trim() !== "") {

        task.text = updatedText.trim();

        saveTasks();

        renderTasks();
    }
}
function toggleTask(id) {

    const task = tasks.find(
        task => task.id == id
    );

    task.completed = !task.completed;

    saveTasks();

    renderTasks();
}
function deleteTask(id) {

    tasks = tasks.filter(
        task => task.id != id
    );

    saveTasks();

    renderTasks();
}
addBtn.addEventListener(
    "click",
    addTask
);

taskInput.addEventListener(
    "keypress",
    function (e) {

        if (e.key === "Enter") {
            addTask();
        }
    }
);
taskList.addEventListener(
    "click",
    function (e) {

        const li = e.target.closest("li");

        if (!li) return;

        const id = li.dataset.id;

        if (e.target.classList.contains("delete-btn")) {

            deleteTask(id);
        }

        if (e.target.classList.contains("edit-btn")) {

            editTask(id);
        }

        if (e.target.classList.contains("complete-btn")) {

            toggleTask(id);
        }
    }
);

document
    .querySelector(".filters")
    .addEventListener(
        "click",
        function (e) {

            if (e.target.dataset.filter) {

                currentFilter =
                    e.target.dataset.filter;

                renderTasks();
            }
        }
    );
renderTasks();