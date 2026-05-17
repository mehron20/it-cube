// js/api.js – единый API для всего сайта
const API_URL = 'api.php';

async function apiGet(action) {
    try {
        const response = await fetch(`${API_URL}?action=${action}`);
        const data = await response.json();
        if (data.error) return [];
        return data;
    } catch(e) {
        console.error('API Error:', e);
        return [];
    }
}

// Функции для страниц
async function loadMainStats() {
    const stats = await apiGet('getStats');
    if (stats) {
        if (document.getElementById('directionsCount')) document.getElementById('directionsCount').innerText = stats.directions || 0;
        if (document.getElementById('teachersCount')) document.getElementById('teachersCount').innerText = stats.employees || 0;
        if (document.getElementById('studentsCount')) document.getElementById('studentsCount').innerText = stats.students || 0;
        if (document.getElementById('contestsCount')) document.getElementById('contestsCount').innerText = stats.contests || 0;
    }
}

async function loadDirections() {
    const container = document.getElementById('directionsContainer');
    if (!container) return;
    const directions = await apiGet('getDirections');
    if (!directions.length) { container.innerHTML = '<p>Нет направлений</p>'; return; }
    container.innerHTML = directions.map(dir => `
        <div class="direction-card" onclick="location.href='schedule.html?direction=' + ${dir.id}">
            <i class="fas ${dir.icon || 'fa-code'}"></i>
            <h3>${escapeHtml(dir.name)}</h3>
            <p>${escapeHtml(dir.description || '')}</p>
        </div>
    `).join('');
}

async function loadTeachers() {
    const container = document.getElementById('teachersContainer');
    if (!container) return;
    const teachers = await apiGet('getEmployees');
    if (!teachers.length) { container.innerHTML = '<p>Нет сотрудников</p>'; return; }
    container.innerHTML = teachers.map(teacher => `
        <div class="teacher-card">
            <div class="teacher-photo"><img src="${teacher.photo_url || 'img/default-avatar.png'}" alt="${escapeHtml(teacher.full_name)}"></div>
            <h3>${escapeHtml(teacher.full_name)}</h3>
            <p>${escapeHtml(teacher.position || 'Педагог')}</p>
        </div>
    `).join('');
}

async function loadContests() {
    const container = document.getElementById('contestsContainer');
    if (!container) return;
    const contests = await apiGet('getContests');
    if (!contests.length) { container.innerHTML = '<p>Нет конкурсов</p>'; return; }
    container.innerHTML = contests.map(contest => `
        <div class="contest-card">
            <i class="fas fa-trophy"></i>
            <h3>${escapeHtml(contest.name)}</h3>
            <span class="status-badge ${contest.status === 'finished' ? 'status-finished' : 'status-planned'}">${contest.status === 'finished' ? 'Завершён' : 'Планируется'}</span>
        </div>
    `).join('');
}

async function loadPublications() {
    const container = document.getElementById('publicationsContainer');
    if (!container) return;
    const publications = await apiGet('getPublications');
    if (!publications.length) { container.innerHTML = '<p>Нет публикаций</p>'; return; }
    container.innerHTML = publications.map(pub => `
        <div class="publication-card">
            <h3>${escapeHtml(pub.title)}</h3>
            <p>${escapeHtml(pub.journal || '')} • ${pub.publication_year || ''}</p>
        </div>
    `).join('');
}

function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[m]));
}

// Автозагрузка
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('directionsCount')) loadMainStats();
    if (document.getElementById('directionsContainer')) loadDirections();
    if (document.getElementById('teachersContainer')) loadTeachers();
    if (document.getElementById('contestsContainer')) loadContests();
    if (document.getElementById('publicationsContainer')) loadPublications();
});