// cabinet.js – работает только через API
let currentTeacherId = null;

async function initCabinetPage() {
    console.log('Инициализация кабинета');
    const user = AuthManager.getCurrentUser();
    if (!user || user.role !== 'teacher') {
        window.location.href = 'login.html';
        return;
    }
    currentTeacherId = user.employeeId;
    await Promise.all([
        loadTeacherInfo(),
        loadTeacherStats(),
        loadTeacherSchedule(),
        loadTeacherAchievements()
    ]);
}

async function loadTeacherInfo() {
    const employees = await API.getEmployees();
    const teacher = employees.find(e => e.id === currentTeacherId);
    if (teacher) {
        document.getElementById('teacherName').innerText = teacher.full_name;
        const startDate = new Date(teacher.start_date);
        const years = new Date().getFullYear() - startDate.getFullYear();
        document.getElementById('teacherInfo').innerHTML = `
            <span><i class="fas fa-briefcase"></i> ${teacher.position}</span>
            <span><i class="fas fa-calendar-alt"></i> Стаж: ${years} лет</span>
        `;
    }
}

async function loadTeacherStats() {
    const schedule = await API.getSchedule();
    const groups = await API.getGroups();
    const enrollments = await API.getGroupEnrollments();
    const lessons = schedule.filter(l => l.teacher_id === currentTeacherId);
    const groupIds = [...new Set(lessons.map(l => l.group_id))];
    let studentsCount = 0;
    enrollments.forEach(e => {
        if (groupIds.includes(e.group_id) && !e.end_date) studentsCount++;
    });
    document.getElementById('statsGrid').innerHTML = `
        <div class="stat-card"><div class="stat-number">${groupIds.length}</div><div>Групп</div></div>
        <div class="stat-card"><div class="stat-number">${studentsCount}</div><div>Учеников</div></div>
        <div class="stat-card"><div class="stat-number">${lessons.length * 1.5}</div><div>Часов/неделю</div></div>
    `;
}

async function loadTeacherSchedule() {
    const schedule = await API.getSchedule();
    const groups = await API.getGroups();
    const teachers = await API.getEmployees();
    const lessons = schedule.filter(l => l.teacher_id === currentTeacherId);
    const tbody = document.getElementById('lessonsTableBody');
    if (!tbody) return;
    if (lessons.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6">Нет занятий</td></tr>';
        return;
    }
    let html = '';
    for (const l of lessons) {
        const group = groups.find(g => g.id === l.group_id);
        html += `<tr>
            <td>${l.weekday || '—'}</td>
            <td>${l.start_time || '—'} — ${l.end_time || '—'}</td>
            <td>${group ? group.name : '—'}</td>
            <td>${l.classroom || '—'}</td>
            <td>${l.topic || '—'}</td>
            <td><button class="btn-sm" onclick="editLesson(${l.id})">Ред.</button></td>
        </tr>`;
    }
    tbody.innerHTML = html;
}

async function editLesson(id) {
    const schedule = await API.getSchedule();
    const lesson = schedule.find(l => l.id === id);
    if (!lesson) return;
    const newTopic = prompt('Тема занятия:', lesson.topic);
    if (newTopic && newTopic.trim()) {
        await API.updateLesson(id, { topic: newTopic.trim() });
        await loadTeacherSchedule();
        alert('Обновлено');
    }
}

async function loadTeacherAchievements() {
    const achievements = await API.getTeacherAchievements();
    const my = achievements.filter(a => a.teacher_id === currentTeacherId);
    const container = document.getElementById('achievementsGrid');
    if (!container) return;
    if (my.length === 0) {
        container.innerHTML = '<div class="empty-state">Нет достижений</div>';
        return;
    }
    const typeLabels = { diploma: '🏅 Диплом', certificate: '📜 Сертификат', gratitude: '🙏 Благодарность', publication: '📚 Публикация', other: '✨ Другое' };
    container.innerHTML = my.map(a => `
        <div class="achievement-card">
            <div class="achievement-title">${escapeHtml(a.title)}</div>
            <div class="achievement-date">${a.date}</div>
            <div class="achievement-desc">${escapeHtml(a.description || '—')}</div>
            <div><span class="achievement-badge">${typeLabels[a.type] || a.type}</span></div>
            <button class="btn-sm" onclick="deleteAchievement(${a.id})">Удалить</button>
        </div>
    `).join('');
}

async function deleteAchievement(id) {
    if (confirm('Удалить достижение?')) {
        await API.deleteTeacherAchievement(id);
        await loadTeacherAchievements();
    }
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof AuthManager !== 'undefined' && AuthManager.isAuthenticated()) {
        initCabinetPage();
    } else {
        window.location.href = 'login.html';
    }
});