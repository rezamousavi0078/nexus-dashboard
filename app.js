// ==========================================================================
// Nexus Dashboard — State Management & Logic
// ==========================================================================

// Initial State (Load from localStorage if available)
let transactions = JSON.parse(localStorage.getItem('nexus_transactions')) || [
  { id: 1, desc: 'Client Retainer — Nova Corp', amount: 3200, type: 'income', category: 'Contract', date: 'Oct 24' },
  { id: 2, desc: 'Cloud Infrastructure (AWS)', amount: 149.50, type: 'expense', category: 'Software', date: 'Oct 23' },
  { id: 3, desc: 'Figma Organization License', amount: 45.00, type: 'expense', category: 'Software', date: 'Oct 21' }
];

let tasks = JSON.parse(localStorage.getItem('nexus_tasks')) || [
  { id: 1, title: 'Finalize quarterly financial report', priority: 'High', completed: false },
  { id: 2, title: 'Audit AWS production permissions', priority: 'Medium', completed: true },
  { id: 3, title: 'Prepare design assets for onboarding flow', priority: 'Low', completed: false }
];

// DOM Elements
const netBalanceEl = document.getElementById('netBalance');
const totalIncomeEl = document.getElementById('totalIncome');
const totalExpenseEl = document.getElementById('totalExpense');
const taskRateEl = document.getElementById('taskRate');
const taskCompletionBadge = document.getElementById('taskCompletionBadge');

const transactionListEl = document.getElementById('transactionList');
const txEmptyStateEl = document.getElementById('txEmptyState');
const transactionForm = document.getElementById('transactionForm');

const taskListEl = document.getElementById('taskList');
const taskEmptyStateEl = document.getElementById('taskEmptyState');
const taskForm = document.getElementById('taskForm');

const themeToggleBtn = document.getElementById('themeToggle');

// ==========================================================================
// Core Financial Calculations
// ==========================================================================
function updateFinanceMetrics() {
  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const net = income - expense;

  totalIncomeEl.textContent = `$${income.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  totalExpenseEl.textContent = `$${expense.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  netBalanceEl.textContent = `$${net.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  
  netBalanceEl.style.color = net >= 0 ? 'var(--text-main)' : 'var(--danger)';
}

// ==========================================================================
// Render Transactions
// ==========================================================================
function renderTransactions() {
  transactionListEl.innerHTML = '';

  if (transactions.length === 0) {
    txEmptyStateEl.style.display = 'block';
  } else {
    txEmptyStateEl.style.display = 'none';

    transactions.forEach(tx => {
      const li = document.createElement('li');
      li.className = 'list-item';
      const isIncome = tx.type === 'income';

      li.innerHTML = `
        <div class="item-left">
          <div>
            <div class="item-title">${escapeHTML(tx.desc)}</div>
            <div class="item-meta">${escapeHTML(tx.category)} • ${tx.date || 'Today'}</div>
          </div>
        </div>
        <div style="display: flex; align-items: center; gap: 1rem;">
          <span class="item-amount ${isIncome ? 'income' : 'expense'}">
            ${isIncome ? '+' : '-'}$${tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </span>
          <button class="btn-delete" onclick="deleteTransaction(${tx.id})" title="Delete entry">&times;</button>
        </div>
      `;
      transactionListEl.appendChild(li);
    });
  }

  updateFinanceMetrics();
  saveState();
}

// Add Transaction
transactionForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const desc = document.getElementById('txDescription').value.trim();
  const amount = parseFloat(document.getElementById('txAmount').value);
  const type = document.getElementById('txType').value;
  const category = document.getElementById('txCategory').value;

  if (!desc || isNaN(amount) || amount <= 0) return;

  const newTx = {
    id: Date.now(),
    desc,
    amount,
    type,
    category,
    date: 'Just now'
  };

  transactions.unshift(newTx);
  transactionForm.reset();
  renderTransactions();
});

// Delete Transaction
window.deleteTransaction = function(id) {
  transactions = transactions.filter(t => t.id !== id);
  renderTransactions();
};

// ==========================================================================
// Task Management & KPI Logic
// ==========================================================================
function updateTaskMetrics() {
  const total = tasks.length;
  const done = tasks.filter(t => t.completed).length;
  const rate = total === 0 ? 0 : Math.round((done / total) * 100);

  taskCompletionBadge.textContent = `${done} / ${total}`;
  taskRateEl.textContent = `${rate}%`;
}

function renderTasks() {
  taskListEl.innerHTML = '';

  if (tasks.length === 0) {
    taskEmptyStateEl.style.display = 'block';
  } else {
    taskEmptyStateEl.style.display = 'none';

    tasks.forEach(task => {
      const li = document.createElement('li');
      li.className = 'list-item task-item';

      li.innerHTML = `
        <div class="task-info">
          <input 
            type="checkbox" 
            class="task-checkbox" 
            ${task.completed ? 'checked' : ''} 
            onchange="toggleTaskStatus(${task.id})"
          />
          <span class="task-title ${task.completed ? 'completed' : ''}">${escapeHTML(task.title)}</span>
          <span class="priority-tag priority-${task.priority}">${task.priority}</span>
        </div>
        <button class="btn-delete" onclick="deleteTask(${task.id})" title="Remove deliverable">&times;</button>
      `;
      taskListEl.appendChild(li);
    });
  }

  updateTaskMetrics();
  saveState();
}

// Add Task
taskForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = document.getElementById('taskTitle').value.trim();
  const priority = document.getElementById('taskPriority').value;

  if (!title) return;

  tasks.unshift({
    id: Date.now(),
    title,
    priority,
    completed: false
  });

  taskForm.reset();
  renderTasks();
});

// Toggle Task Done/Undone
window.toggleTaskStatus = function(id) {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    renderTasks();
  }
};

// Delete Task
window.deleteTask = function(id) {
  tasks = tasks.filter(t => t.id !== id);
  renderTasks();
};

// ==========================================================================
// Theme Switcher & Storage
// ==========================================================================
const savedTheme = localStorage.getItem('nexus_theme') || 'dark';
document.body.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggleBtn.addEventListener('click', () => {
  const currentTheme = document.body.getAttribute('data-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.body.setAttribute('data-theme', nextTheme);
  localStorage.setItem('nexus_theme', nextTheme);
  updateThemeIcon(nextTheme);
});

function updateThemeIcon(theme) {
  const icon = themeToggleBtn.querySelector('.theme-icon');
  icon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Helper: Save current lists to localStorage
function saveState() {
  localStorage.setItem('nexus_transactions', JSON.stringify(transactions));
  localStorage.setItem('nexus_tasks', JSON.stringify(tasks));
}

// Helper: Prevent XSS injection
function escapeHTML(str) {
  return str.replace(/[&<>'"]/g, 
    tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
  );
}

// Initial Boot
renderTransactions();
renderTasks();
