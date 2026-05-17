// Глобальная переменная для отслеживания загрузки
let directionsLoaded = false;

async function renderDirectionsPreview() {
    const grid = document.getElementById('directionsGrid');
    if (!grid) return;
    
    // Показываем загрузку
    grid.innerHTML = '<div class="loading-spinner">Загрузка направлений...</div>';
    
    try {
        // Загружаем направления из Firebase (если ещё не загружены)
        let directions = appData.directions;
        
        if (!directions || directions.length === 0) {
            if (typeof window.loadDirections === 'function') {
                directions = await window.loadDirections();
            } else {
                // Fallback на локальные данные
                directions = appData.directions || [];
            }
        }
        
        if (!directions || directions.length === 0) {
            grid.innerHTML = '<div class="loading-spinner" style="color:#ef4444;">⚠️ Направления не найдены</div>';
            return;
        }
        
        // Берём только первые 4 направления для главной
        const previewDirections = directions.slice(0, 4);
        
        let html = '';
        for (const dir of previewDirections) {
            let iconClass = 'fas ' + (dir.icon || 'fa-code');
            if (dir.icon === 'fa-python') iconClass = 'fab fa-python';
            
            html += `
                <div class="direction-card" onclick="location.href='directions.html'">
                    <i class="${iconClass}"></i>
                    <h3>${escapeHtml(dir.name)}</h3>
                    <p>${escapeHtml(dir.description || 'Изучайте современные IT-технологии')}</p>
                </div>
            `;
        }
        
        grid.innerHTML = html;
        directionsLoaded = true;
        
    } catch (error) {
        console.error("Ошибка рендеринга направлений:", error);
        grid.innerHTML = '<div class="loading-spinner" style="color:#ef4444;">❌ Ошибка загрузки направлений</div>';
    }
}

// Вспомогательная функция для защиты от XSS
function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function renderDirectionsFull() {
    const grid = document.getElementById('directionsFullGrid');
    if (!grid) return;
    
    const directions = appData.directions || [];
    
    if (directions.length === 0) {
        grid.innerHTML = '<div class="loading-spinner">Нет направлений</div>';
        return;
    }
    
    let html = '';
    for (const dir of directions) {
        let iconClass = 'fas ' + (dir.icon || 'fa-code');
        if (dir.icon === 'fa-python') iconClass = 'fab fa-python';
        
        html += `
            <div class="direction-card">
                <i class="${iconClass}"></i>
                <h3>${escapeHtml(dir.name)}</h3>
                <p>${escapeHtml(dir.description || 'Изучайте современные IT-технологии')}</p>
            </div>
        `;
    }
    grid.innerHTML = html;
}

function renderTeachers() {
    const grid = document.getElementById('teachersGrid');
    if (!grid) return;
    
    const teachers = (appData.employees || []).filter(e => e.position && e.position.includes("Педагог"));
    
    if (teachers.length === 0) {
        grid.innerHTML = '<div style="text-align:center; padding:60px;">Нет данных о педагогах</div>';
        return;
    }
    
    function calculateExperience(startDate) {
        if (!startDate) return 0;
        const start = new Date(startDate);
        const now = new Date();
        let years = now.getFullYear() - start.getFullYear();
        const monthDiff = now.getMonth() - start.getMonth();
        if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < start.getDate())) {
            years--;
        }
        return years;
    }
    
    function getTeacherLessonsCount(teacherId) {
        return (appData.schedule || []).filter(lesson => lesson.teacherId === teacherId).length;
    }
    
    function getTeacherStudentsCount(teacherId) {
        const teacherGroupIds = [...new Set((appData.schedule || []).filter(l => l.teacherId === teacherId).map(l => l.groupId))];
        const enrollments = appData.groupEnrollments || [];
        const studentIds = new Set();
        teacherGroupIds.forEach(groupId => {
            enrollments.filter(e => e.groupId === groupId && !e.endDate).forEach(e => studentIds.add(e.studentId));
        });
        return studentIds.size;
    }
    
    let html = '';
    for (const teacher of teachers) {
        const experience = calculateExperience(teacher.startDate);
        const lessonsCount = getTeacherLessonsCount(teacher.id);
        const studentsCount = getTeacherStudentsCount(teacher.id);
        
        html += `
            <div class="teacher-card">
                <div class="teacher-photo">
                    <div class="teacher-photo-empty">
                        <i class="fas fa-user-circle"></i>
                    </div>
                </div>
                <div class="teacher-info">
                    <h3 class="teacher-name">${escapeHtml(teacher.fullName)}</h3>
                    <span class="teacher-position">${escapeHtml(teacher.position)}</span>
                    <div class="teacher-details">
                        <div class="teacher-detail-item">
                            <i class="fas fa-birthday-cake"></i>
                            <span>Год рождения: ${teacher.birthYear}</span>
                        </div>
                        <div class="teacher-detail-item">
                            <i class="fas fa-calendar-alt"></i>
                            <span>Стаж работы: ${experience} ${getYearWord(experience)}</span>
                        </div>
                    </div>
                    <div class="teacher-stats">
                        <div class="teacher-stat">
                            <div class="teacher-stat-value">${studentsCount}</div>
                            <div class="teacher-stat-label">учеников</div>
                        </div>
                        <div class="teacher-stat">
                            <div class="teacher-stat-value">${lessonsCount}</div>
                            <div class="teacher-stat-label">занятий в неделю</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    grid.innerHTML = html;
}

function getYearWord(years) {
    if (years % 10 === 1 && years % 100 !== 11) return 'год';
    if (years % 10 >= 2 && years % 10 <= 4 && (years % 100 < 10 || years % 100 >= 20)) return 'года';
    return 'лет';
}

function renderContests() {
    const table = document.getElementById('contestsTable');
    if (!table) return;
    
    const contests = appData.contests || [];
    
    if (contests.length === 0) {
        table.innerHTML = '<tr><td colspan="3">Нет конкурсов</td></tr>';
        return;
    }
    
    let html = '';
    for (const contest of contests) {
        html += `
            <tr>
                <td>${escapeHtml(contest.name)}</td>
                <td>${contest.date || '—'}</td>
                <td><span class="status-badge ${contest.status === 'finished' ? 'status-finished' : 'status-planned'}">${contest.status === 'finished' ? 'Завершён' : 'Планируется'}</span></td>
            </tr>
        `;
    }
    table.innerHTML = html;
}

function renderContestResults() {
    const container = document.getElementById('contestResults');
    if (!container) return;
    
    const participations = appData.contestParticipations || [];
    
    if (participations.length === 0) {
        container.innerHTML = '<p>Нет результатов конкурсов</p>';
        return;
    }
    
    function getContestName(contestId) {
        const contest = (appData.contests || []).find(c => c.id === contestId);
        return contest ? contest.name : '—';
    }
    
    let html = '';
    for (const part of participations) {
        let participantName = '—';
        if (part.participantType === 'student') {
            const student = (appData.students || []).find(s => s.id === part.studentId);
            participantName = student ? student.fullName : '—';
        } else {
            const employee = (appData.employees || []).find(e => e.id === part.employeeId);
            participantName = employee ? employee.fullName : '—';
        }
        
        let mentorName = '—';
        if (part.mentorId) {
            const mentor = (appData.employees || []).find(e => e.id === part.mentorId);
            mentorName = mentor ? mentor.fullName : '—';
        }
        
        html += `
            <div class="lesson-item">
                <div><strong>${escapeHtml(getContestName(part.contestId))}</strong></div>
                <div>${escapeHtml(participantName)}</div>
                <div class="status-badge status-finished">${escapeHtml(part.result || 'Участник')}</div>
                <div>${mentorName !== '—' ? 'Наставник: ' + escapeHtml(mentorName) : ''}</div>
            </div>
        `;
    }
    container.innerHTML = html;
}

function renderEvents() {
    const container = document.getElementById('eventsList');
    if (!container) return;
    
    const typeMap = {
        'prof_test': 'Профпроба',
        'master_class_school': 'МК для школ',
        'master_class_teacher': 'МК для педагогов'
    };
    
    const events = appData.eventConductings || [];
    
    if (events.length === 0) {
        container.innerHTML = '<div class="text-center" style="padding: 40px;">Нет мероприятий</div>';
        return;
    }
    
    let html = '';
    for (const cond of events) {
        const event = (appData.events || []).find(e => e.id === cond.eventId);
        const employee = (appData.employees || []).find(e => e.id === cond.employeeId);
        
        html += `
            <div class="lesson-item">
                <div><strong>${event ? escapeHtml(event.name) : '—'}</strong></div>
                <div>${typeMap[event?.type] || '—'}</div>
                <div>${cond.date || '—'}</div>
                <div>${cond.location || '—'}</div>
                <div>Участников: ${cond.participantsCount || 0}</div>
                <div>Ведущий: ${employee ? escapeHtml(employee.fullName) : '—'}</div>
            </div>
        `;
    }
    container.innerHTML = html;
}

function renderScience() {
    const container = document.getElementById('scienceContent');
    if (!container) return;
    
    const publications = appData.publications || [];
    const conferences = appData.conferences || [];
    
    let html = '<div class="achievements-grid">';
    
    html += '<div class="achievement-card"><h3>📄 Публикации</h3>';
    if (publications.length === 0) {
        html += '<p>Нет публикаций</p>';
    } else {
        for (const pub of publications) {
            const author = (appData.employees || []).find(e => e.id === pub.employeeId);
            html += `<p><strong>${escapeHtml(pub.title)}</strong> — ${escapeHtml(pub.journal)}, ${pub.year}<br><small>Автор: ${author ? escapeHtml(author.fullName) : '—'}</small></p>`;
        }
    }
    html += '</div>';
    
    html += '<div class="achievement-card"><h3>🎤 Конференции</h3>';
    if (conferences.length === 0) {
        html += '<p>Нет конференций</p>';
    } else {
        for (const conf of conferences) {
            html += `<p><strong>${escapeHtml(conf.name)}</strong> — ${conf.date}<br><small>${conf.level}</small></p>`;
        }
    }
    html += '</div>';
    
    html += '</div>';
    container.innerHTML = html;
}

function renderSchedule() {
    const table = document.getElementById('scheduleTableBody');
    if (!table) return;
    
    const schedule = appData.schedule || [];
    
    if (schedule.length === 0) {
        table.innerHTML = '<tr><td colspan="5">Нет расписания</td></tr>';
        return;
    }
    
    let html = '';
    for (const lesson of schedule) {
        html += `
            <tr>
                <td>${escapeHtml(lesson.groupName || '—')}</td>
                <td>${escapeHtml(lesson.weekday || '—')}</td>
                <td>${lesson.startTime || '—'} - ${lesson.endTime || '—'}</td>
                <td>${escapeHtml(lesson.classroom || '—')}</td>
                <td>${escapeHtml(lesson.topic || '—')}</td>
            </tr>
        `;
    }
    table.innerHTML = html;
}

function renderCabinet() {
    const teacherName = document.getElementById('teacherName');
    const teacherInfo = document.getElementById('teacherInfo');
    const lessonsContainer = document.getElementById('teacherLessons');
    
    if (teacherName) teacherName.textContent = "Антонова Елена Николаевна";
    if (teacherInfo) teacherInfo.innerHTML = "Педагог дополнительного образования • Стаж: 12 лет • Высшая категория";
    
    if (lessonsContainer) {
        const teacherGroups = (appData.groups || []).filter(g => g.teacherId === 1);
        const teacherGroupIds = teacherGroups.map(g => g.id);
        const lessons = (appData.schedule || []).filter(l => teacherGroupIds.includes(l.groupId));
        
        if (lessons.length === 0) {
            lessonsContainer.innerHTML = '<div class="lesson-item">Нет занятий</div>';
        } else {
            let html = '';
            for (const lesson of lessons) {
                html += `
                    <div class="lesson-item">
                        <div class="lesson-date">${escapeHtml(lesson.weekday || '—')}, ${lesson.startTime || '—'}</div>
                        <div><strong>${escapeHtml(lesson.groupName || '—')}</strong></div>
                        <div>${escapeHtml(lesson.classroom || '—')}</div>
                        <div>${escapeHtml(lesson.topic || '—')}</div>
                        <button class="btn-sm" onclick="markLessonComplete(this)">Провести занятие</button>
                    </div>
                `;
            }
            lessonsContainer.innerHTML = html;
        }
    }
}

function markLessonComplete(btn) {
    btn.textContent = "✓ Проведено";
    btn.disabled = true;
    btn.style.background = "#10b981";
    alert("Занятие отмечено как проведённое. В реальной системе данные сохранятся в БД.");
}

function doLogin(event) {
    if (event) event.preventDefault();
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    
    if (email === "teacher@itcube.ru" && password === "123") {
        window.location.href = "cabinet.html";
    } else if (email === "admin@itcube.ru" && password === "123") {
        alert("Администратор: в реальной системе переход в админку");
    } else {
        alert("Неверный логин или пароль. Демо: teacher@itcube.ru / 123");
    }
    return false;
}

// Инициализация страницы
document.addEventListener('DOMContentLoaded', function() {
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', function() {
            if (mobileMenu.style.display === 'flex') {
                mobileMenu.style.display = 'none';
            } else {
                mobileMenu.style.display = 'flex';
            }
        });
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Ждём загрузки данных из Firebase
    const waitForDataAndRender = async () => {
        if (typeof window.loadAppDataFromFirebase === 'function') {
            await window.loadAppDataFromFirebase();
        }
        
        if (currentPage === 'index.html' || currentPage === '') {
            await renderDirectionsPreview();
        } else if (currentPage === 'directions.html') {
            renderDirectionsFull();
        } else if (currentPage === 'teachers.html') {
            renderTeachers();
        } else if (currentPage === 'contests.html') {
            renderContests();
            renderContestResults();
        } else if (currentPage === 'events.html') {
            renderEvents();
        } else if (currentPage === 'science.html') {
            renderScience();
        } else if (currentPage === 'schedule.html') {
            renderSchedule();
        } else if (currentPage === 'cabinet.html') {
            renderCabinet();
        }
    };
    
    waitForDataAndRender();
});