// Load tasks safely from localStorage
let tasks;

try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
} catch (e) {
    tasks = [];
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
function addTask() {
    let taskInput = document.getElementById("taskInput");
    let priority = document.getElementById("priority").value;

    if (taskInput.value.trim() === "") return;

    let task = {
        text: taskInput.value.trim(),
        priority: priority,
        completed: false
    };

    tasks.push(task);
    taskInput.value = "";

    saveTasks();
    displayTasks();
}

// Display tasks
function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        // Priority styling
        li.classList.add(task.priority.toLowerCase());

        // Completed styling
        if (task.completed) {
            li.classList.add("completed");
            completedCount++;
        }

        li.innerHTML = `
            <span onclick="toggleTask(${index})" style="cursor:pointer;">
                ${task.text}
            </span>
            <div>
                <button onclick="deleteTask(${index})">❌</button>
            </div>
        `;

        list.appendChild(li);
    });

    // Progress calculation
    let progress = tasks.length === 0
        ? 0
        : Math.round((completedCount / tasks.length) * 100);

    document.getElementById("progress").textContent =
        "Progress: " + progress + "%";
}

// Toggle complete
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

// Load tasks
document.addEventListener("DOMContentLoaded", displayTasks);