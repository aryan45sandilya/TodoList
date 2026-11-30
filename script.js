const STORAGE_KEY = 'monthly-tasks-v1';
function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return {};
        const valid = {};
        for (const [month, list] of Object.entries(saved)) {
            if (!/^\d{4}-\d{1,2}$/.test(month) || !Array.isArray(list)) continue;
            valid[month] = list.filter(task => task &&
                ['string', 'number'].includes(typeof task.id) && typeof task.text === 'string' &&
                typeof task.completed === 'boolean' && typeof task.date === 'string' &&
                Number.isFinite(Date.parse(task.date)));
        }
        return valid;
    } catch { return {}; }
}
let tasks = loadTasks();
let currentDate = new Date();
let currentFilter = 'all';

function getMonthKey() {
    return `${currentDate.getFullYear()}-${currentDate.getMonth()}`;
}

function getMonthName() {
    const options = { month: 'long', year: 'numeric' };
    return currentDate.toLocaleDateString('en-US', options);
}

function updateMonthDisplay() {
    document.getElementById('currentMonth').textContent = getMonthName();
    renderTasks();
}

function getCurrentTasks() {
    const key = getMonthKey();
    return tasks[key] || [];
}

function saveCurrentTasks(taskList) {
    const key = getMonthKey();
    tasks[key] = taskList;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
    catch { console.warn('Browser storage is unavailable. Tasks will only last for this session.'); }
}

function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();

    if (taskText) {
        const currentTasks = getCurrentTasks();
        const newTask = {
            id: crypto.randomUUID(),
            text: taskText,
            completed: false,
            date: new Date().toISOString()
        };

        currentTasks.push(newTask);
        saveCurrentTasks(currentTasks);
        input.value = '';
        renderTasks();
    }
}

function toggleTask(taskId) {
    const currentTasks = getCurrentTasks();
    const task = currentTasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveCurrentTasks(currentTasks);
        renderTasks();
    }
}

function deleteTask(taskId) {
    const currentTasks = getCurrentTasks();
    const filteredTasks = currentTasks.filter(t => t.id !== taskId);
    saveCurrentTasks(filteredTasks);
    renderTasks();
}

function updateStats() {
    const currentTasks = getCurrentTasks();
    const completed = currentTasks.filter(t => t.completed).length;
    const total = currentTasks.length;
    const pending = total - completed;

    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
}

function renderTasks() {
    const tasksList = document.getElementById('tasksList');
    let currentTasks = getCurrentTasks();

    // Apply filter
    if (currentFilter === 'completed') {
        currentTasks = currentTasks.filter(t => t.completed);
    } else if (currentFilter === 'pending') {
        currentTasks = currentTasks.filter(t => !t.completed);
    }

    updateStats();

    if (currentTasks.length === 0) {
        tasksList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <p>${currentFilter === 'all' ? 'No tasks yet. Add your first task to get started!' : `No ${currentFilter} tasks.`}</p>
            </div>
        `;
        return;
    }

    tasksList.replaceChildren();
    for (const task of currentTasks) {
        const item = document.createElement('li');
        item.className = `task-item ${task.completed ? 'completed' : ''}`;
        item.dataset.id = task.id;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.setAttribute('aria-label', `Complete task: ${task.text}`);
        checkbox.addEventListener('change', () => toggleTask(task.id));
        const text = document.createElement('span');
        text.className = 'task-text';
        text.textContent = task.text;
        const date = document.createElement('span');
        date.className = 'task-date';
        date.textContent = new Date(task.date).toLocaleDateString();
        const actions = document.createElement('div');
        actions.className = 'task-actions';
        const remove = document.createElement('button');
        remove.className = 'delete-btn';
        remove.textContent = '🗑️';
        remove.setAttribute('aria-label', `Delete task: ${task.text}`);
        remove.addEventListener('click', () => deleteTask(task.id));
        actions.append(remove);
        item.append(checkbox, text, date, actions);
        tasksList.append(item);
    }
}

// Event Listeners
document.getElementById('addTaskBtn').addEventListener('click', addTask);
document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

document.getElementById('prevMonth').addEventListener('click', () => {
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateMonthDisplay();
});

document.getElementById('nextMonth').addEventListener('click', () => {
    currentDate.setDate(1);
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateMonthDisplay();
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

// Initialize
updateMonthDisplay();