// 1. تبديل الوضع الليلي وحفظ الاختيار
const themeToggle = document.getElementById('theme-toggle');
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// 2. فلترة المشاريع حسب التصنيف
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
});

// 3. تطبيق إدارة المهام مع الحفظ الدائم في المتصفح (LocalStorage)
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

let tasks = JSON.parse(localStorage.getItem('myTasks')) || ['تطوير موقعي الأول', 'نشر الموقع على GitHub'];

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task}</span>
            <button class="delete-task" onclick="removeTask(${index})">حذف</button>
        `;
        taskList.appendChild(li);
    });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
}

addTaskBtn.addEventListener('click', () => {
    const text = taskInput.value.trim();
    if (text !== '') {
        tasks.push(text);
        taskInput.value = '';
        renderTasks();
    }
});

window.removeTask = function(index) {
    tasks.splice(index, 1);
    renderTasks();
};

renderTasks();

// 4. معالجة نموذج التواصل
const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('sender-name').value;
    feedback.textContent = `شكراً لك يا ${name}! تم استلام رسالتك بنجاح.`;
    contactForm.reset();
});