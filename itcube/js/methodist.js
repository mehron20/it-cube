// methodist.js - логика кабинета методиста для Firebase

let currentModalType = null;
let currentEditId = null;

function initMethodistPage() {
    console.log("Инициализация кабинета методиста");
    
    waitForData(async () => {
        const user = AuthManager.getCurrentUser();
        if (user) {
            document.getElementById('methodistName').innerHTML = '<i class="fas fa-user"></i> ' + user.name;
        }
        
        await loadReports();
        await loadPrograms();
        await loadPlan();
        await loadCourses();
        await loadPublications();
        await loadQualificationPlan();
        await loadMethodWorkLog();
        await loadMethodDevelopments();
        await loadCharts();
        setupTabs();
    });
}

function setupTabs() {
    const tabs = document.querySelectorAll('.methodist-tab');
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].addEventListener('click', function() {
            const target = this.getAttribute('data-tab');
            for (let j = 0; j < tabs.length; j++) {
                tabs[j].classList.remove('active');
            }
            this.classList.add('active');
            const contents = document.querySelectorAll('.tab-content');
            for (let k = 0; k < contents.length; k++) {
                contents[k].classList.remove('active');
            }
            document.getElementById('tab-' + target).classList.add('active');
        });
    }
}

// ========== ГРАФИКИ ==========
async function loadCharts() {
    const teachers = (appData.employees || []).filter(e => e.position && e.position.includes("Педагог"));
    const teacherNames = teachers.map(t => t.fullName.split(' ')[0]);
    const lessonCounts = teachers.map(t => (appData.schedule || []).filter(l => l.teacherId === t.id).length);
    
    const studentCounts = teachers.map(t => {
        const teacherGroupIds = [...new Set((appData.schedule || []).filter(l => l.teacherId === t.id).map(l => l.groupId))];
        let total = 0;
        const enrollments = appData.groupEnrollments || [];
        for (const groupId of teacherGroupIds) {
            for (const e of enrollments) {
                if (e.groupId === groupId && !e.endDate) total++;
            }
        }
        return total;
    });
    
    let chartContainer = document.getElementById('chartsContainer');
    if (!chartContainer) {
        const reportsTab = document.getElementById('tab-reports');
        if (reportsTab) {
            const chartsHtml = `<div id="chartsContainer" style="margin: 30px 0;"><h3>📊 Графики и диаграммы</h3><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 30px;"><div><canvas id="loadChart" style="max-height: 300px; width: 100%;"></canvas><p style="text-align: center;">Количество занятий у педагогов</p></div><div><canvas id="studentsChart" style="max-height: 300px; width: 100%;"></canvas><p style="text-align: center;">Количество учеников у педагогов</p></div></div></div>`;
            reportsTab.insertAdjacentHTML('afterbegin', chartsHtml);
        }
    }
    drawSimpleBarChart('loadChart', teacherNames, lessonCounts, '#667eea');
    drawSimpleBarChart('studentsChart', teacherNames, studentCounts, '#10b981');
}

function drawSimpleBarChart(canvasId, labels, data, color) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.clientWidth;
    const height = canvas.height = 300;
    ctx.clearRect(0, 0, width, height);
    if (data.length === 0) return;
    
    let maxValue = Math.max(...data);
    if (maxValue === 0) maxValue = 1;
    const barWidth = (width - 100) / data.length - 10;
    const startX = 50;
    
    for (let i = 0; i < data.length; i++) {
        const barHeight = (data[i] / maxValue) * (height - 80);
        const x = startX + i * (barWidth + 10);
        const y = height - barHeight - 30;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, barWidth, barHeight);
        ctx.fillStyle = '#333';
        ctx.font = '12px Inter';
        ctx.fillText(labels[i], x, height - 10);
        ctx.fillStyle = '#666';
        ctx.fillText(data[i], x + barWidth / 2 - 10, y - 5);
    }
    ctx.beginPath();
    ctx.moveTo(40, 0);
    ctx.lineTo(40, height - 30);
    ctx.lineTo(width - 20, height - 30);
    ctx.stroke();
}

// ========== ОТЧЁТЫ ==========
async function loadReports() {
    await loadTeacherLoad();
    await loadQualification();
    await loadPublicationsReport();
    await loadContestsReport();
    await loadEventsReport();
    await loadStudentsReport();
}

async function loadTeacherLoad() {
    const teachers = (appData.employees || []).filter(e => e.position && e.position.includes("Педагог"));
    let html = '<table class="uniform-table"><thead><tr><th>Педагог</th><th>Группы</th><th>Кол-во групп</th><th>Часов в неделю</th><th>Учеников</th></tr></thead><tbody>';
    
    for (const teacher of teachers) {
        const groups = (appData.groups || []).filter(g => g.teacherId === teacher.id);
        const groupNames = groups.map(g => g.name).join(', ');
        let lessonsCount = 0;
        for (const group of groups) {
            lessonsCount += (appData.schedule || []).filter(l => l.groupId === group.id).length;
        }
        const weeklyHours = lessonsCount * 1.5;
        let studentsCount = 0;
        const enrollments = appData.groupEnrollments || [];
        for (const group of groups) {
            for (const e of enrollments) {
                if (e.groupId === group.id && !e.endDate) studentsCount++;
            }
        }
        html += `<tr><td>${teacher.fullName}</td><td>${groupNames || '—'}</td><td>${groups.length}</td><td>${weeklyHours}</td><td>${studentsCount}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('loadTable').innerHTML = html;
}

async function loadQualification() {
    let html = '<table class="uniform-table"><thead><tr><th>Сотрудник</th><th>Должность</th><th>Пройденные курсы</th><th>Всего часов</th><th>Последний курс</th></tr></thead><tbody>';
    
    for (const emp of (appData.employees || [])) {
        const completions = (appData.courseCompletions || []).filter(c => c.employeeId === emp.id);
        const courses = [];
        for (const c of completions) {
            const course = (appData.advancedTrainingCourses || []).find(crs => crs.id === c.courseId);
            if (course) courses.push(course.name);
        }
        const totalHours = completions.reduce((sum, c) => sum + c.hours, 0);
        let lastCourse = '—';
        if (completions.length > 0) {
            const sorted = [...completions].sort((a, b) => new Date(b.endDate) - new Date(a.endDate));
            lastCourse = sorted[0].endDate;
        }
        html += `<tr><td>${emp.fullName}</td><td>${emp.position}</td><td>${courses.join(', ') || '—'}</td><td>${totalHours}</td><td>${lastCourse}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('qualificationTable').innerHTML = html;
}

async function loadPublicationsReport() {
    let html = '<table class="uniform-table"><thead><tr><th>Название</th><th>Журнал</th><th>Год</th><th>Автор</th><table></thead><tbody>';
    
    for (const pub of (appData.publications || [])) {
        const author = (appData.employees || []).find(e => e.id === pub.employeeId);
        html += `<tr><td>${pub.title}</td><td>${pub.journal}</td><td>${pub.year}</td><td>${author ? author.fullName : '—'}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('publicationsReportTable').innerHTML = html;
}

async function loadContestsReport() {
    let html = '<table class="uniform-table"><thead><tr><th>Конкурс</th><th>Участник</th><th>Тип</th><th>Результат</th><th>Награда</th><th>Наставник</th></tr></thead><tbody>';
    
    for (const part of (appData.contestParticipations || [])) {
        const contest = (appData.contests || []).find(c => c.id === part.contestId);
        let participantName = '';
        if (part.participantType === 'student') {
            const student = (appData.students || []).find(s => s.id === part.studentId);
            participantName = student ? student.fullName : '—';
        } else {
            const employee = (appData.employees || []).find(e => e.id === part.employeeId);
            participantName = employee ? employee.fullName : '—';
        }
        const mentor = part.mentorId ? (appData.employees || []).find(e => e.id === part.mentorId) : null;
        html += `<tr><td>${contest ? contest.name : '—'}</td><td>${participantName}</td><td>${part.participantType === 'student' ? 'Ученик' : 'Сотрудник'}</td><td>${part.result}</td><td>${part.award || '—'}</td><td>${mentor ? mentor.fullName : '—'}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('contestsReportTable').innerHTML = html;
}

async function loadEventsReport() {
    const typeLabels = { 'prof_test': 'Профпроба', 'master_class_school': 'МК для школ', 'master_class_teacher': 'МК для педагогов' };
    let html = '<table class="uniform-table"><thead><tr><th>Мероприятие</th><th>Тип</th><th>Дата</th><th>Место</th><th>Участников</th><th>Ведущий</th></tr></thead><tbody>';
    
    for (const cond of (appData.eventConductings || [])) {
        const event = (appData.events || []).find(e => e.id === cond.eventId);
        const employee = (appData.employees || []).find(e => e.id === cond.employeeId);
        html += `<tr><td>${event ? event.name : '—'}</td><td>${typeLabels[event?.type] || '—'}</td><td>${cond.date}</td><td>${cond.location}</td><td>${cond.participantsCount}</td><td>${employee ? employee.fullName : '—'}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('eventsReportTable').innerHTML = html;
}

async function loadStudentsReport() {
    let html = '<table class="uniform-table"><thead><tr><th>Ученик</th><th>Дата рождения</th><th>Школа</th><th>Группа</th><th>Родитель</th><th>Конкурсы</th></tr></thead><tbody>';
    
    for (const student of (appData.students || [])) {
        const enrollment = (appData.groupEnrollments || []).find(e => e.studentId === student.id && !e.endDate);
        const group = enrollment ? (appData.groups || []).find(g => g.id === enrollment.groupId) : null;
        const participationsCount = (appData.contestParticipations || []).filter(p => p.participantType === 'student' && p.studentId === student.id).length;
        html += `<tr><td>${student.fullName}</td><td>${student.birthDate}</td><td>${student.school}</td><td>${group ? group.name : '—'}</td><td>${student.parent || '—'} (${student.relation || '—'})</td><td>${participationsCount}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('studentsReportTable').innerHTML = html;
}

// ========== ЭКСПОРТ В DOC ==========
function exportReport(type) {
    let title = '';
    let headers = [];
    let rows = [];
    
    if (type === 'load') {
        title = 'Отчёт по нагрузке педагогов';
        headers = ['Педагог', 'Группы', 'Кол-во групп', 'Часов в неделю', 'Учеников'];
        const teachers = (appData.employees || []).filter(e => e.position && e.position.includes("Педагог"));
        for (const teacher of teachers) {
            const groups = (appData.groups || []).filter(g => g.teacherId === teacher.id);
            const groupNames = groups.map(g => g.name).join(', ');
            let lessonsCount = 0;
            for (const group of groups) {
                lessonsCount += (appData.schedule || []).filter(l => l.groupId === group.id).length;
            }
            const weeklyHours = lessonsCount * 1.5;
            let studentsCount = 0;
            const enrollments = appData.groupEnrollments || [];
            for (const group of groups) {
                for (const e of enrollments) {
                    if (e.groupId === group.id && !e.endDate) studentsCount++;
                }
            }
            rows.push([teacher.fullName, groupNames || '—', groups.length, weeklyHours, studentsCount]);
        }
    } else if (type === 'qualification') {
        title = 'Отчёт по повышению квалификации';
        headers = ['Сотрудник', 'Должность', 'Пройденные курсы', 'Всего часов'];
        for (const emp of (appData.employees || [])) {
            const completions = (appData.courseCompletions || []).filter(c => c.employeeId === emp.id);
            const courses = [];
            for (const c of completions) {
                const course = (appData.advancedTrainingCourses || []).find(crs => crs.id === c.courseId);
                if (course) courses.push(course.name);
            }
            const totalHours = completions.reduce((sum, c) => sum + c.hours, 0);
            rows.push([emp.fullName, emp.position, courses.join(', ') || '—', totalHours]);
        }
    } else if (type === 'publications') {
        title = 'Отчёт по публикациям';
        headers = ['Название', 'Журнал', 'Год', 'Автор'];
        for (const pub of (appData.publications || [])) {
            const author = (appData.employees || []).find(e => e.id === pub.employeeId);
            rows.push([pub.title, pub.journal, pub.year, author ? author.fullName : '—']);
        }
    } else if (type === 'contests') {
        title = 'Отчёт по участию в конкурсах';
        headers = ['Конкурс', 'Участник', 'Тип', 'Результат', 'Награда'];
        for (const part of (appData.contestParticipations || [])) {
            const contest = (appData.contests || []).find(c => c.id === part.contestId);
            let participantName = '';
            if (part.participantType === 'student') {
                const student = (appData.students || []).find(s => s.id === part.studentId);
                participantName = student ? student.fullName : '—';
            } else {
                const employee = (appData.employees || []).find(e => e.id === part.employeeId);
                participantName = employee ? employee.fullName : '—';
            }
            rows.push([contest ? contest.name : '—', participantName, part.participantType === 'student' ? 'Ученик' : 'Сотрудник', part.result, part.award || '—']);
        }
    } else if (type === 'events') {
        title = 'Отчёт по проведённым мероприятиям';
        headers = ['Мероприятие', 'Тип', 'Дата', 'Место', 'Участников', 'Ведущий'];
        const typeLabels = { 'prof_test': 'Профпроба', 'master_class_school': 'МК для школ', 'master_class_teacher': 'МК для педагогов' };
        for (const cond of (appData.eventConductings || [])) {
            const event = (appData.events || []).find(e => e.id === cond.eventId);
            const employee = (appData.employees || []).find(e => e.id === cond.employeeId);
            rows.push([event ? event.name : '—', typeLabels[event?.type] || '—', cond.date, cond.location, cond.participantsCount, employee ? employee.fullName : '—']);
        }
    } else if (type === 'students') {
        title = 'Отчёт по занятости учащихся';
        headers = ['Ученик', 'Дата рождения', 'Школа', 'Группа', 'Родитель'];
        for (const student of (appData.students || [])) {
            const enrollment = (appData.groupEnrollments || []).find(e => e.studentId === student.id && !e.endDate);
            const group = enrollment ? (appData.groups || []).find(g => g.id === enrollment.groupId) : null;
            rows.push([student.fullName, student.birthDate, student.school, group ? group.name : '—', student.parent || '—']);
        }
    }
    
    let docHtml = '<!DOCTYPE html><html><head><meta charset="UTF-8"><title>' + title + '</title>';
    docHtml += '<style>body { font-family: Arial, sans-serif; margin: 40px; } ';
    docHtml += 'h1 { color: #1e3c72; text-align: center; } ';
    docHtml += 'table { width: 100%; border-collapse: collapse; margin-top: 20px; } ';
    docHtml += 'th { background: #1e3c72; color: white; padding: 10px; } ';
    docHtml += 'td { border: 1px solid #ddd; padding: 8px; } ';
    docHtml += '.footer { margin-top: 50px; text-align: center; font-size: 12px; color: #666; }';
    docHtml += '</style></head><body>';
    docHtml += '<h1>' + title + '</h1>';
    docHtml += '<p><strong>Дата формирования:</strong> ' + new Date().toLocaleDateString('ru-RU') + '</p>';
    docHtml += '<p><strong>Центр цифрового образования "IT-Куб", г. Ангарск</strong></p>';
    docHtml += '<table><thead><tr>';
    for (const h of headers) docHtml += '<th>' + h + '</th>';
    docHtml += '</tr></thead><tbody>';
    for (const row of rows) {
        docHtml += '<tr>';
        for (const cell of row) docHtml += '<td>' + cell + '</td>';
        docHtml += '</tr>';
    }
    docHtml += '</tbody></table>';
    docHtml += '<div class="footer"><p>© 2025 IT-Куб. Все права защищены.</p></div>';
    docHtml += '</body></html>';
    
    const blob = new Blob([docHtml], { type: 'application/msword' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = title.replace(/ /g, '_') + '_' + new Date().toISOString().slice(0,19).replace(/:/g, '-') + '.doc';
    link.click();
    alert('Отчёт "' + title + '" выгружен');
}

// ========== УЧЕБНЫЕ ПРОГРАММЫ ==========
async function loadPrograms() {
    let html = '<table class="uniform-table"><thead><tr><th>Название</th><th>Направление</th><th>Версия</th><th>Год</th><th>Статус</th><th>Действия</th></tr></thead><tbody>';
    
    for (const prog of (appData.educationalPrograms || [])) {
        const direction = (appData.directions || []).find(d => d.id === prog.directionId);
        const statusClass = prog.status === 'approved' ? 'status-approved' : (prog.status === 'pending' ? 'status-pending' : 'status-draft');
        const statusText = prog.status === 'approved' ? '✅ Утверждена' : (prog.status === 'pending' ? '⏳ На утверждении' : '📝 Черновик');
        
        let actions = '';
        if (prog.status !== 'approved') {
            actions += '<button class="btn-sm" onclick="approveProgram(\'' + prog.id + '\')">✅ Утвердить</button>';
        }
        actions += '<button class="btn-sm" onclick="editProgram(\'' + prog.id + '\')">✏️ Ред.</button>';
        actions += '<button class="btn-sm btn-delete" onclick="deleteProgram(\'' + prog.id + '\')">🗑 Уд.</button>';
        
        html += `<tr><td>${prog.name}</td><td>${direction ? direction.name : '—'}</td><td>${prog.version}</td><td>${prog.year}</td><td><span class="status-badge ${statusClass}">${statusText}</span></td><td class="action-buttons">${actions}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('programsTable').innerHTML = html;
}

async function approveProgram(id) {
    const program = (appData.educationalPrograms || []).find(p => p.id === id);
    if (program) {
        await updateDocument('educationalPrograms', id, { ...program, status: 'approved' });
        await loadPrograms();
        alert('Программа "' + program.name + '" утверждена');
    }
}

function openAddProgramModal() {
    currentModalType = 'program';
    currentEditId = null;
    let directionsOptions = '';
    for (const d of (appData.directions || [])) {
        directionsOptions += '<option value="' + d.id + '">' + d.name + '</option>';
    }
    document.getElementById('modalTitle').innerText = 'Добавить учебную программу';
    document.getElementById('modalForm').innerHTML = `<input type="text" id="progName" placeholder="Название программы" required><select id="progDirectionId">${directionsOptions}</select><input type="text" id="progVersion" placeholder="Версия" value="1.0"><input type="number" id="progYear" placeholder="Год" value="${new Date().getFullYear()}"><textarea id="progContent" rows="4" placeholder="Содержание программы"></textarea><select id="progStatus"><option value="draft">Черновик</option><option value="pending">На утверждении</option></select>`;
    document.getElementById('modal').style.display = 'flex';
}

async function editProgram(id) {
    const prog = (appData.educationalPrograms || []).find(p => p.id === id);
    if (!prog) return;
    currentModalType = 'program';
    currentEditId = id;
    let directionsOptions = '';
    for (const d of (appData.directions || [])) {
        directionsOptions += '<option value="' + d.id + '" ' + (d.id === prog.directionId ? 'selected' : '') + '>' + d.name + '</option>';
    }
    document.getElementById('modalTitle').innerText = 'Редактировать программу';
    document.getElementById('modalForm').innerHTML = `<input type="text" id="progName" value="${prog.name}" placeholder="Название программы" required><select id="progDirectionId">${directionsOptions}</select><input type="text" id="progVersion" value="${prog.version}" placeholder="Версия"><input type="number" id="progYear" value="${prog.year}" placeholder="Год"><textarea id="progContent" rows="4" placeholder="Содержание программы">${prog.content || ''}</textarea><select id="progStatus"><option value="draft" ${prog.status === 'draft' ? 'selected' : ''}>Черновик</option><option value="pending" ${prog.status === 'pending' ? 'selected' : ''}>На утверждении</option><option value="approved" ${prog.status === 'approved' ? 'selected' : ''}>Утверждена</option></select>`;
    document.getElementById('modal').style.display = 'flex';
}

async function deleteProgram(id) {
    if (confirm('Удалить программу?')) {
        await deleteDocument('educationalPrograms', id);
        await loadPrograms();
        alert('Программа удалена');
    }
}

// ========== ПЛАН РАБОТЫ ==========
async function loadPlan() {
    let html = '<table class="uniform-table"><thead><tr><th>Мероприятие</th><th>Описание</th><th>Дата</th><th>Тип</th><th>Статус</th><th>Ответственный</th><th>Действия</th></tr></thead><tbody>';
    
    for (const plan of (appData.methodPlans || [])) {
        const responsible = (appData.employees || []).find(e => e.id === plan.responsibleId);
        const statusClass = plan.status === 'completed' ? 'status-approved' : (plan.status === 'planned' ? 'status-pending' : 'status-draft');
        const statusText = plan.status === 'completed' ? '✅ Выполнено' : (plan.status === 'planned' ? '📅 Запланировано' : '📝 Черновик');
        
        html += `<tr><td>${plan.title}</td><td>${plan.description || '—'}</td><td>${plan.date}</td><td>${plan.type}</td><td><span class="status-badge ${statusClass}">${statusText}</span></td><td>${responsible ? responsible.fullName : '—'}</td><td class="action-buttons"><button class="btn-sm" onclick="editPlan('${plan.id}')">✏️ Ред.</button><button class="btn-sm btn-delete" onclick="deletePlan('${plan.id}')">🗑 Уд.</button></td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('planTable').innerHTML = html;
}

function openAddPlanModal() {
    currentModalType = 'plan';
    currentEditId = null;
    let employeesOptions = '';
    for (const e of (appData.employees || [])) {
        employeesOptions += '<option value="' + e.id + '">' + e.fullName + '</option>';
    }
    document.getElementById('modalTitle').innerText = 'Добавить мероприятие в план';
    document.getElementById('modalForm').innerHTML = `<input type="text" id="planTitle" placeholder="Название мероприятия" required><textarea id="planDesc" rows="3" placeholder="Описание"></textarea><input type="date" id="planDate" required><select id="planType"><option value="совет">Педагогический совет</option><option value="мастер-класс">Мастер-класс</option><option value="открытое занятие">Открытое занятие</option><option value="семинар">Семинар</option><option value="вебинар">Вебинар</option></select><select id="planStatus"><option value="planned">Запланировано</option><option value="completed">Выполнено</option></select><select id="planResponsible">${employeesOptions}</select>`;
    document.getElementById('modal').style.display = 'flex';
}

async function editPlan(id) {
    const plan = (appData.methodPlans || []).find(p => p.id === id);
    if (!plan) return;
    currentModalType = 'plan';
    currentEditId = id;
    let employeesOptions = '';
    for (const e of (appData.employees || [])) {
        employeesOptions += '<option value="' + e.id + '" ' + (e.id === plan.responsibleId ? 'selected' : '') + '>' + e.fullName + '</option>';
    }
    document.getElementById('modalTitle').innerText = 'Редактировать мероприятие';
    document.getElementById('modalForm').innerHTML = `<input type="text" id="planTitle" value="${plan.title}" placeholder="Название мероприятия" required><textarea id="planDesc" rows="3" placeholder="Описание">${plan.description || ''}</textarea><input type="date" id="planDate" value="${plan.date}" required><select id="planType"><option value="совет" ${plan.type === 'совет' ? 'selected' : ''}>Педагогический совет</option><option value="мастер-класс" ${plan.type === 'мастер-класс' ? 'selected' : ''}>Мастер-класс</option><option value="открытое занятие" ${plan.type === 'открытое занятие' ? 'selected' : ''}>Открытое занятие</option><option value="семинар" ${plan.type === 'семинар' ? 'selected' : ''}>Семинар</option><option value="вебинар" ${plan.type === 'вебинар' ? 'selected' : ''}>Вебинар</option></select><select id="planStatus"><option value="planned" ${plan.status === 'planned' ? 'selected' : ''}>Запланировано</option><option value="completed" ${plan.status === 'completed' ? 'selected' : ''}>Выполнено</option></select><select id="planResponsible">${employeesOptions}</select>`;
    document.getElementById('modal').style.display = 'flex';
}

async function deletePlan(id) {
    if (confirm('Удалить мероприятие из плана?')) {
        await deleteDocument('methodPlans', id);
        await loadPlan();
        alert('Мероприятие удалено');
    }
}

// ========== КУРСЫ ПК ==========
async function loadCourses() {
    let html = '<table class="uniform-table"><thead><tr><th>Сотрудник</th><th>Курс</th><th>Дата прохождения</th><th>Документ</th><th>Часы</th></tr></thead><tbody>';
    
    for (const comp of (appData.courseCompletions || [])) {
        const employee = (appData.employees || []).find(e => e.id === comp.employeeId);
        const course = (appData.advancedTrainingCourses || []).find(c => c.id === comp.courseId);
        html += `<tr><td>${employee ? employee.fullName : '—'}</td><td>${course ? course.name : '—'}</td><td>${comp.startDate} — ${comp.endDate}</td><td>${comp.docType} ${comp.docNumber}</td><td>${comp.hours}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('coursesMethodistTable').innerHTML = html;
}

// ========== ПУБЛИКАЦИИ ==========
async function loadPublications() {
    let html = '<table class="uniform-table"><thead><tr><th>Название</th><th>Журнал</th><th>Год</th><th>Автор</th></tr></thead><tbody>';
    
    for (const pub of (appData.publications || [])) {
        const author = (appData.employees || []).find(e => e.id === pub.employeeId);
        html += `<tr><td>${pub.title}</td><td>${pub.journal}</td><td>${pub.year}</td><td>${author ? author.fullName : '—'}</td></tr>`;
    }
    html += '</tbody></table>';
    document.getElementById('publicationsMethodistTable').innerHTML = html;
}

// ========== ПЛАН ПОВЫШЕНИЯ КВАЛИФИКАЦИИ ==========
async function loadQualificationPlan() {
    const container = document.getElementById('qualificationPlanTable');
    if (!container) return;
    
    const plans = appData.qualificationPlan || [];
    if (plans.length === 0) {
        container.innerHTML = '<p>Нет запланированных курсов</p>';
        return;
    }
    
    const priorityLabels = { high: '🔴 Высокий', medium: '🟡 Средний', low: '🟢 Низкий' };
    let html = '<table class="uniform-table"><thead><tr><th>Сотрудник</th><th>Курс</th><th>Плановая дата</th><th>Приоритет</th><th>Статус</th><th>Факт. дата</th><th>Результат</th><th>Действия</th></tr></thead><tbody>';
    
    for (const plan of plans) {
        const employee = (appData.employees || []).find(e => e.id === plan.employeeId);
        const course = (appData.advancedTrainingCourses || []).find(c => c.id === plan.courseId);
        const statusClass = plan.status === 'completed' ? 'status-approved' : 'status-pending';
        const statusText = plan.status === 'completed' ? '✅ Выполнено' : '📅 Запланировано';
        
        let actions = '';
        if (plan.status !== 'completed') {
            actions += '<button class="btn-sm" onclick="markQualificationComplete(\'' + plan.id + '\')"><i class="fas fa-check"></i> Выполнено</button>';
        }
        actions += '<button class="btn-sm" onclick="editQualificationPlan(\'' + plan.id + '\')"><i class="fas fa-edit"></i> Ред.</button>';
        actions += '<button class="btn-sm btn-delete" onclick="deleteQualificationPlan(\'' + plan.id + '\')"><i class="fas fa-trash"></i> Уд.</button>';
        
        html += `<tr><td>${employee ? employee.fullName : '—'}</td><td>${course ? course.name : '—'}</td><td>${plan.plannedDate}</td><td>${priorityLabels[plan.priority] || '—'}</td><td><span class="status-badge ${statusClass}">${statusText}</span></td><td>${plan.actualDate || '—'}</td><td>${plan.result || '—'}</td><td class="action-buttons">${actions}</td></tr>`;
    }
    html += '</tbody></table>';
    container.innerHTML = html;
}

function openAddQualificationPlanModal() {
    currentModalType = 'qualificationPlan';
    currentEditId = null;
    let employeesOptions = '';
    for (const e of (appData.employees || [])) {
        employeesOptions += '<option value="' + e.id + '">' + e.fullName + '</option>';
    }
    let coursesOptions = '';
    for (const c of (appData.advancedTrainingCourses || [])) {
        coursesOptions += '<option value="' + c.id + '">' + c.name + '</option>';
    }
    document.getElementById('modalTitle').innerText = 'Добавить в план ПК';
    document.getElementById('modalForm').innerHTML = `<select id="planEmployeeId">${employeesOptions}</select><select id="planCourseId">${coursesOptions}</select><input type="date" id="planDate" required><select id="planPriority"><option value="high">🔴 Высокий приоритет</option><option value="medium">🟡 Средний приоритет</option><option value="low">🟢 Низкий приоритет</option></select><select id="planStatus"><option value="planned">Запланировано</option><option value="completed">Выполнено</option></select>`;
    document.getElementById('modal').style.display = 'flex';
}

async function editQualificationPlan(id) {
    const plan = (appData.qualificationPlan || []).find(p => p.id === id);
    if (plan) {
        currentEditId = id;
        openAddQualificationPlanModal();
    }
}

async function deleteQualificationPlan(id) {
    if (confirm('Удалить запись из плана?')) {
        await deleteDocument('qualificationPlan', id);
        await loadQualificationPlan();
        alert('Запись удалена');
    }
}

async function markQualificationComplete(id) {
    const plan = (appData.qualificationPlan || []).find(p => p.id === id);
    if (plan) {
        const result = prompt("Введите результат прохождения курса:", "Успешно");
        await updateDocument('qualificationPlan', id, {
            ...plan,
            status: 'completed',
            actualDate: new Date().toISOString().slice(0, 10),
            result: result
        });
        await loadQualificationPlan();
        alert('Курс отмечен как выполненный');
    }
}

// ========== ЖУРНАЛ МЕТОДИЧЕСКОЙ РАБОТЫ ==========
async function loadMethodWorkLog() {
    const container = document.getElementById('methodWorkLogTable');
    if (!container) return;
    
    const logs = appData.methodWorkLog || [];
    if (logs.length === 0) {
        container.innerHTML = '<p>Нет записей</p>';
        return;
    }
    
    const typeLabels = {
        'open_lesson': '📖 Открытое занятие',
        'open_lesson_visited': '👀 Посещённое занятие',
        'report': '📊 Доклад',
        'webinar': '💻 Вебинар',
        'publication': '📝 Публикация',
        'method_council': '👥 Методсовет'
    };
    let html = '<table class="uniform-table"><thead><tr><th>Педагог</th><th>Дата</th><th>Тип</th><th>Тема</th><th>Результат</th><th>Статус</th><th>Комментарий</th><th>Действия</th></tr></thead><tbody>';
    
    for (const log of logs) {
        const employee = (appData.employees || []).find(e => e.id === log.employeeId);
        const statusClass = log.status === 'approved' ? 'status-approved' : 'status-pending';
        const statusText = log.status === 'approved' ? '✅ Утверждено' : '⏳ На проверке';
        
        let actions = '';
        if (log.status !== 'approved') {
            actions += '<button class="btn-sm" onclick="approveMethodWork(\'' + log.id + '\')"><i class="fas fa-check"></i> Утвердить</button>';
        }
        actions += '<button class="btn-sm" onclick="editMethodWork(\'' + log.id + '\')"><i class="fas fa-edit"></i> Ред.</button>';
        actions += '<button class="btn-sm btn-delete" onclick="deleteMethodWork(\'' + log.id + '\')"><i class="fas fa-trash"></i> Уд.</button>';
        
        html += `<tr><td>${employee ? employee.fullName : '—'}</td><td>${log.date}</td><td>${typeLabels[log.type] || log.type}</td><td>${log.topic}</td><td>${log.result || '—'}</td><td><span class="status-badge ${statusClass}">${statusText}</span></td><td>${log.methodistComment || '—'}</td><td class="action-buttons">${actions}</td></tr>`;
    }
    html += '</tbody></table>';
    container.innerHTML = html;
}

function openAddMethodWorkModal() {
    currentModalType = 'methodWork';
    currentEditId = null;
    let employeesOptions = '';
    for (const e of (appData.employees || [])) {
        employeesOptions += '<option value="' + e.id + '">' + e.fullName + '</option>';
    }
    document.getElementById('modalTitle').innerText = 'Добавить запись в журнал';
    document.getElementById('modalForm').innerHTML = `<select id="methodEmployeeId">${employeesOptions}</select><input type="date" id="methodDate" required><select id="methodType"><option value="open_lesson">📖 Открытое занятие</option><option value="open_lesson_visited">👀 Посещённое занятие</option><option value="report">📊 Доклад</option><option value="webinar">💻 Вебинар</option><option value="publication">📝 Публикация</option><option value="method_council">👥 Методсовет</option></select><input type="text" id="methodTopic" placeholder="Тема" required><textarea id="methodResult" rows="3" placeholder="Результат"></textarea><select id="methodStatus"><option value="pending">На проверке</option><option value="approved">Утверждено</option></select>`;
    document.getElementById('modal').style.display = 'flex';
}

async function editMethodWork(id) {
    const log = (appData.methodWorkLog || []).find(l => l.id === id);
    if (log) {
        currentEditId = id;
        openAddMethodWorkModal();
    }
}

async function deleteMethodWork(id) {
    if (confirm('Удалить запись?')) {
        await deleteDocument('methodWorkLog', id);
        await loadMethodWorkLog();
        alert('Запись удалена');
    }
}

async function approveMethodWork(id) {
    const log = (appData.methodWorkLog || []).find(l => l.id === id);
    if (log) {
        const comment = prompt("Введите комментарий (необязательно):", log.methodistComment || "");
        await updateDocument('methodWorkLog', id, {
            ...log,
            status: 'approved',
            methodistComment: comment
        });
        await loadMethodWorkLog();
        alert('Запись утверждена');
    }
}

// ========== МЕТОДИЧЕСКИЕ РАЗРАБОТКИ ==========
async function loadMethodDevelopments() {
    const container = document.getElementById('methodDevelopmentsTable');
    if (!container) return;
    
    const developments = appData.methodDevelopments || [];
    if (developments.length === 0) {
        container.innerHTML = '<p>Нет методических разработок</p>';
        return;
    }
    
    const typeLabels = {
        'lesson_plan': '📋 Конспект занятия',
        'presentation': '📊 Презентация',
        'test': '✏️ Тест',
        'handout': '📄 Раздаточный материал',
        'other': '📁 Другое'
    };
    let html = '<table class="uniform-table"><thead><tr><th>Название</th><th>Тип</th><th>Автор</th><th>Статус</th><th>Действия</th></tr></thead><tbody>';
    
    for (const dev of developments) {
        const author = (appData.employees || []).find(e => e.id === dev.authorId);
        const statusClass = dev.status === 'approved' ? 'status-approved' : (dev.status === 'review' ? 'status-pending' : 'status-draft');
        const statusText = dev.status === 'approved' ? '✅ Утверждено' : (dev.status === 'review' ? '⏳ На рецензии' : '📝 Черновик');
        
        let actions = '';
        if (dev.status !== 'approved') {
            actions += '<button class="btn-sm" onclick="approveDevelopment(\'' + dev.id + '\')"><i class="fas fa-check"></i> Утвердить</button>';
        }
        actions += '<button class="btn-sm" onclick="editDevelopment(\'' + dev.id + '\')"><i class="fas fa-edit"></i> Ред.</button>';
        actions += '<button class="btn-sm btn-delete" onclick="deleteDevelopment(\'' + dev.id + '\')"><i class="fas fa-trash"></i> Уд.</button>';
        
        html += `<tr><td>${dev.title}</td>能否${typeLabels[dev.type] || dev.type}</td>能否${author ? author.fullName : '—'}</td>}<span class="status-badge ${statusClass}">${statusText}</span></td><td class="action-buttons">${actions}</td></tr>`;
    }
    html += '</tbody></table>';
    container.innerHTML = html;
}

async function approveDevelopment(id) {
    const dev = (appData.methodDevelopments || []).find(d => d.id === id);
    if (dev) {
        await updateDocument('methodDevelopments', id, {
            ...dev,
            status: 'approved',
            approvedBy: AuthManager.getEmployeeId()
        });
        await loadMethodDevelopments();
        alert('Разработка утверждена');
    }
}

function openAddDevelopmentModal() {
    alert("Добавление методической разработки будет в следующей версии");
}

function editDevelopment(id) {
    alert("Редактирование разработки будет в следующей версии");
}

async function deleteDevelopment(id) {
    if (confirm('Удалить разработку?')) {
        await deleteDocument('methodDevelopments', id);
        await loadMethodDevelopments();
        alert('Разработка удалена');
    }
}

// ========== СОХРАНЕНИЕ МОДАЛЬНЫХ ДАННЫХ ==========
async function saveModalData() {
    if (currentModalType === 'program') {
        const name = document.getElementById('progName')?.value;
        const directionId = parseInt(document.getElementById('progDirectionId')?.value);
        const version = document.getElementById('progVersion')?.value || '1.0';
        const year = parseInt(document.getElementById('progYear')?.value);
        const content = document.getElementById('progContent')?.value || '';
        const status = document.getElementById('progStatus')?.value;
        
        if (!name || !directionId) { alert('Заполните все поля'); return; }
        
        if (currentEditId) {
            await updateDocument('educationalPrograms', currentEditId, { name, directionId, version, year, content, status });
            alert('Программа обновлена');
        } else {
            await addDocument('educationalPrograms', { name, directionId, version, year, content, status, mentorId: null });
            alert('Программа добавлена');
        }
        await loadPrograms();
    }
    
    else if (currentModalType === 'plan') {
        const title = document.getElementById('planTitle')?.value;
        const description = document.getElementById('planDesc')?.value || '';
        const date = document.getElementById('planDate')?.value;
        const type = document.getElementById('planType')?.value;
        const status = document.getElementById('planStatus')?.value;
        const responsibleId = parseInt(document.getElementById('planResponsible')?.value);
        
        if (!title || !date || !responsibleId) { alert('Заполните все поля'); return; }
        
        if (currentEditId) {
            await updateDocument('methodPlans', currentEditId, { title, description, date, type, status, responsibleId });
            alert('Мероприятие обновлено');
        } else {
            await addDocument('methodPlans', { title, description, date, type, status, responsibleId });
            alert('Мероприятие добавлено');
        }
        await loadPlan();
    }
    
    else if (currentModalType === 'qualificationPlan') {
        const employeeId = parseInt(document.getElementById('planEmployeeId')?.value);
        const courseId = parseInt(document.getElementById('planCourseId')?.value);
        const plannedDate = document.getElementById('planDate')?.value;
        const priority = document.getElementById('planPriority')?.value;
        const planStatus = document.getElementById('planStatus')?.value;
        
        if (!employeeId || !courseId || !plannedDate) { alert('Заполните все поля'); return; }
        
        if (currentEditId) {
            await updateDocument('qualificationPlan', currentEditId, { employeeId, courseId, plannedDate, priority, status: planStatus });
            alert('Запись обновлена');
        } else {
            await addDocument('qualificationPlan', { employeeId, courseId, plannedDate, priority, status: planStatus, actualDate: null, result: null });
            alert('Запись добавлена');
        }
        await loadQualificationPlan();
    }
    
    else if (currentModalType === 'methodWork') {
        const employeeId = parseInt(document.getElementById('methodEmployeeId')?.value);
        const date = document.getElementById('methodDate')?.value;
        const type = document.getElementById('methodType')?.value;
        const topic = document.getElementById('methodTopic')?.value;
        const result = document.getElementById('methodResult')?.value || '';
        const methodStatus = document.getElementById('methodStatus')?.value;
        
        if (!employeeId || !date || !topic) { alert('Заполните все поля'); return; }
        
        if (currentEditId) {
            await updateDocument('methodWorkLog', currentEditId, { employeeId, date, type, topic, result, status: methodStatus });
            alert('Запись обновлена');
        } else {
            await addDocument('methodWorkLog', { employeeId, date, type, topic, result, status: methodStatus, methodistComment: null });
            alert('Запись добавлена');
        }
        await loadMethodWorkLog();
    }
    
    closeModal();
}

function closeModal() {
    document.getElementById('modal').style.display = 'none';
    currentModalType = null;
    currentEditId = null;
}

function showNotification(msg, type) {
    alert(msg);
}