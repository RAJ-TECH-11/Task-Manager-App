const taskInput = document.getElementById('taskInput');
const addTaskButton = document.getElementById('addtask');
const taskList = document.getElementById('tasklist');
const fetchTaskButton = document.getElementById('fetchtask');

function addTask() {
    const taskText = taskInput.value;

    const li = document.createElement('li');
    li.innerHTML = `${taskText} <button class="delete">Delete</button>`
    taskList.appendChild(li); 
    taskInput.value = " ";
}

addTaskButton.addEventListener('click', addTask);

function deleteTask(e) {
    if(e.target.classList.contains('delete')) {
        e.target.parentElement.remove();
    }
}

taskList.addEventListener('click', deleteTask);

async function fetchTasks() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const tasks = await response.json();
        tasks.forEach(task => {
            const li = document.createElement('li');
            li.innerHTML = `${task.title} <button class="delete">Delete</button>`;
            taskList.appendChild(li);
        });
    } catch (error) {
        console.error('Error fetching tasks:', error);
    }
}

fetchTaskButton.addEventListener('click', fetchTasks);