
// DAY 26: PERFECT'S INTERACTIVE TO-DO LIST

// Select HTML elements
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");
const message = document.querySelector("#message");

// Store tasks in an array
let tasks = [];

// Validate task input
function validateTask(taskText) {
    if (taskText === "") {
        return false;
    }

    return true;
}

// Create a task element
function createTaskElement(task) {
    const listItem = document.createElement("li");

    const taskText = document.createElement("span");
    taskText.textContent = task.text;
    taskText.classList.add("task-text");

    if (task.completed) {
        taskText.classList.add("completed");
    }

    const buttonsContainer = document.createElement("div");
    buttonsContainer.classList.add("task-buttons");

    // Complete or undo button
    const completeButton = document.createElement("button");

    completeButton.textContent = task.completed ? "Undo" : "Complete";

    completeButton.addEventListener("click", function () {
        task.completed = !task.completed;
        renderTasks();
    });

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
        tasks = tasks.filter(function (item) {
            return item.id !== task.id;
        });

        renderTasks();
        showMessage("Task deleted successfully.", "success");
    });

    buttonsContainer.appendChild(completeButton);
    buttonsContainer.appendChild(deleteButton);

    listItem.appendChild(taskText);
    listItem.appendChild(buttonsContainer);

    return listItem;
}

// Display all tasks
function renderTasks() {
    taskList.textContent = "";

    for (const task of tasks) {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    }

    updateTaskCount();
}

// Count unfinished tasks
function updateTaskCount() {
    let remaining = 0;

    for (const task of tasks) {
        if (!task.completed) {
            remaining++;
        }
    }

    taskCount.textContent = `Tasks remaining: ${remaining}`;

    return remaining;
}

// Display messages
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Handle form submission
taskForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (!validateTask(taskText)) {
        showMessage(
            "Please enter a task before adding.",
            "error"
        );

        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    renderTasks();

    taskInput.value = "";

    showMessage("Task added successfully!", "success");
});

// Initial display
renderTasks();
