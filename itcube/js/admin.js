// admin.js - полная админ-панель

let currentModalType = null;
let currentEditId = null;

function initAdminPage() {
    console.log("Инициализация админ-панели");
    loadAdminStats();
    loadDashboardContent();
    loadEmployeesList();
    loadCoursesList();
    loadGroupsList();
    loadStudentsList();
    loadContestsList();
    loadContestParticipationsList();
    loadEventsList();
    loadEventConductingsList();
    loadPublicationsList();
    setupAdminTabs();
}

function loadAdminStats() {
    const container = document.getElementById('adminStats');
    if (!container) return;
    
    const teachers = appData.employees.filter(e => e.position.includes("Педагог")).length;
    
    container.innerHTML = `
        <div class="admin-stat-card"><i class="fas fa-users"></i><div class="admin-stat-value">${appData.employees.length}</div><div>Сотрудников</div></div>
        <div class="admin-stat-card"><i class="fas fa-chalkboard-user"></i><div class="admin-stat-value">${teachers}</div><div>Педагогов</div></div>
        <div class="admin-stat-card"><i class="fas fa-layer-group"></i><div class="admin-stat-value">${appData.groups.length}</div><div>Групп</div></div>
        <div class="admin-stat-card"><i class="fas fa-user-graduate"></i><div class="admin-stat-value">${appData.students?.length || 0}</div><div>Учеников</div></div>
        <div class="admin-stat-card"><i class="fas fa-trophy"></i><div class="admin-stat-value">${appData.contests.length}</div><div>Конкурсов</div></div>
        <div class="admin-stat-card"><i class="fas fa-book"></i><div class="admin-stat-value">${appData.advancedTrainingCourses.length}</div><div>Курсов ПК</div></div>
        <div class="admin-stat-card"><i class="fas fa-file-alt"></i><div class="admin-stat-value">${appData.publications.length}</div><div>Публикаций</div></div>
    `;
}

function loadDashboardContent() {
    const container = document.getElementById('dashboardContent');
    if (!container) return;
    container.innerHTML = `
        <div class="dashboard-grid">
            <div class="dashboard-card"><h4>📊 Общие показатели</h4>
                <p>Направлений: ${appData.directions.length}</p>
                <p>Групп: ${appData.groups.length}</p>
                <p>Учеников: ${appData.students?.length || 0}</p>
                <p>Публикаций: ${appData.publications.length}</p>
            </div>
            <div class="dashboard-card"><h4>🏆 Конкурсы</h4>
                <p>Всего конкурсов: ${appData.contests.length}</p>
                <p>Завершённых: ${appData.contests.filter(c => c.status === 'finished').length}</p>
                <p>Планируется: ${appData.contests.filter(c => c.status === 'planned').length}</p>
                <p>Участий: ${appData.contestParticipations.length}</p>
            </div>
            <div class="dashboard-card"><h4>📅 Мероприятия</h4>
                <p>Всего мероприятий: ${appData.events.length}</p>
                <p>Проведений: ${appData.eventConductings.length}</p>
            </div>
            <div class="dashboard-card"><h4>📚 Образование</h4>
                <p>Курсов ПК: ${appData.advancedTrainingCourses.length}</p>
                <p>Прохождений курсов: ${appData.courseCompletions.length}</p>
                <p>Учебных программ: ${appData.educationalPrograms?.length || 0}</p>
            </div>
        </div>
    `;
}

// ========== СОТРУДНИКИ ==========
function loadEmployeesList() {
    const container = document.getElementById('employeesList');
    if (!container) return;
    let html = '';
    appData.employees.forEach(emp => {
        const isWorking = !emp.endDate;
        html += `<tr>
            <td>${emp.fullName}</td>
            <td>${emp.position}</td>
            <td>${emp.birthYear}</td>
            <td>${emp.startDate || '—'}</td>
            <td>${isWorking ? '✅ Работает' : '❌ Уволен'}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editEmployee(${emp.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteEmployee(${emp.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </table>`;
    });
    container.innerHTML = html;
}

function openAddEmployeeModal() {
    currentModalType = 'employee';
    currentEditId = null;
    document.getElementById('modalTitle').innerText = 'Добавить сотрудника';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="empFullName" placeholder="ФИО" required>
        <input type="number" id="empBirthYear" placeholder="Год рождения" required>
        <input type="text" id="empPosition" placeholder="Должность" required>
        <input type="date" id="empStartDate" required>
        <input type="text" id="empHireOrder" placeholder="Приказ о приёме">
    `;
    document.getElementById('modal').style.display = 'flex';
}

function editEmployee(id) {
    const emp = appData.employees.find(e => e.id === id);
    if (!emp) return;
    currentModalType = 'employee';
    currentEditId = id;
    document.getElementById('modalTitle').innerText = 'Редактировать сотрудника';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="empFullName" value="${emp.fullName}" placeholder="ФИО" required>
        <input type="number" id="empBirthYear" value="${emp.birthYear}" placeholder="Год рождения" required>
        <input type="text" id="empPosition" value="${emp.position}" placeholder="Должность" required>
        <input type="date" id="empStartDate" value="${emp.startDate}" required>
        <input type="date" id="empEndDate" value="${emp.endDate || ''}" placeholder="Дата увольнения">
        <input type="text" id="empHireOrder" value="${emp.hireOrder || ''}" placeholder="Приказ о приёме">
        <input type="text" id="empFireOrder" value="${emp.fireOrder || ''}" placeholder="Приказ об увольнении">
    `;
    document.getElementById('modal').style.display = 'flex';
}

function deleteEmployee(id) {
    if (confirm('Удалить сотрудника?')) {
        const index = appData.employees.findIndex(e => e.id === id);
        if (index !== -1) {
            appData.employees.splice(index, 1);
            loadEmployeesList();
            loadAdminStats();
            showNotification('Сотрудник удалён', 'success');
            saveAppData();
            refreshTeachersPage();
        }
    }
}

// ========== КУРСЫ ПК ==========
function loadCoursesList() {
    const container = document.getElementById('coursesList');
    if (!container) return;
    let html = '';
    appData.advancedTrainingCourses.forEach(course => {
        html += `<tr>
            <td>${course.name}</td>
            <td>${course.organizer}</td>
            <td>${course.hours}</td>
            <td>${course.isRetraining ? 'Переподготовка' : 'ПК'}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editCourse(${course.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteCourse(${course.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
    loadCourseCompletions();
}

function loadCourseCompletions() {
    const container = document.getElementById('courseCompletionsList');
    if (!container) return;
    let html = '';
    appData.courseCompletions.forEach(comp => {
        const employee = appData.employees.find(e => e.id === comp.employeeId);
        const course = appData.advancedTrainingCourses.find(c => c.id === comp.courseId);
        html += `<tr>
            <td>${employee ? employee.fullName : '—'}</td>
            <td>${course ? course.name : '—'}</td>
            <td>${comp.startDate} — ${comp.endDate}</td>
            <td>${comp.docType} ${comp.docNumber}</td>
            <td>${comp.hours}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editCourseCompletion(${comp.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteCourseCompletion(${comp.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
}

function openAddCourseModal() {
    currentModalType = 'course';
    currentEditId = null;
    document.getElementById('modalTitle').innerText = 'Добавить курс ПК';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="courseName" placeholder="Название курса" required>
        <input type="text" id="courseOrganizer" placeholder="Организатор" required>
        <input type="number" id="courseHours" placeholder="Количество часов" required>
        <select id="courseIsRetraining"><option value="false">Повышение квалификации</option><option value="true">Профессиональная переподготовка</option></select>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function openAddCourseCompletionModal() {
    currentModalType = 'courseCompletion';
    currentEditId = null;
    const employeesOptions = appData.employees.map(e => `<option value="${e.id}">${e.fullName}</option>`).join('');
    const coursesOptions = appData.advancedTrainingCourses.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    document.getElementById('modalTitle').innerText = 'Добавить прохождение курса';
    document.getElementById('modalForm').innerHTML = `
        <select id="completionEmployeeId">${employeesOptions}</select>
        <select id="completionCourseId">${coursesOptions}</select>
        <input type="date" id="completionStartDate" required>
        <input type="date" id="completionEndDate" required>
        <select id="completionDocType"><option value="Удостоверение">Удостоверение</option><option value="Диплом о переподготовке">Диплом о переподготовке</option><option value="Сертификат">Сертификат</option></select>
        <input type="text" id="completionDocNumber" placeholder="Номер документа">
        <input type="number" id="completionHours" placeholder="Часы" required>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function editCourse(id) { const course = appData.advancedTrainingCourses.find(c => c.id === id); if (course) { currentEditId = id; openAddCourseModal(); } }
function deleteCourse(id) { if (confirm('Удалить курс?')) { const idx = appData.advancedTrainingCourses.findIndex(c => c.id === id); if (idx !== -1) { appData.advancedTrainingCourses.splice(idx, 1); loadCoursesList(); showNotification('Курс удалён', 'success'); saveAppData(); } } }
function editCourseCompletion(id) { const comp = appData.courseCompletions.find(c => c.id === id); if (comp) { currentEditId = id; openAddCourseCompletionModal(); } }
function deleteCourseCompletion(id) { if (confirm('Удалить прохождение?')) { const idx = appData.courseCompletions.findIndex(c => c.id === id); if (idx !== -1) { appData.courseCompletions.splice(idx, 1); loadCoursesList(); showNotification('Прохождение удалено', 'success'); saveAppData(); } } }

// ========== ГРУППЫ ==========
function loadGroupsList() {
    const container = document.getElementById('groupsList');
    if (!container) return;
    let html = '';
    appData.groups.forEach(group => {
        const direction = appData.directions.find(d => d.id === group.directionId);
        const studentsCount = (appData.groupEnrollments || []).filter(e => e.groupId === group.id && !e.endDate).length;
        html += `<tr>
            <td>${group.name}</td>
            <td>${direction ? direction.name : '—'}</td>
            <td>${group.enrollmentYear}</td>
            <td>${studentsCount}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editGroup(${group.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteGroup(${group.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
}

function openAddGroupModal() {
    currentModalType = 'group';
    currentEditId = null;
    const directionsOptions = appData.directions.map(d => `<option value="${d.id}">${d.name}</option>`).join('');
    document.getElementById('modalTitle').innerText = 'Добавить группу';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="groupName" placeholder="Название группы" required>
        <select id="groupDirectionId">${directionsOptions}</select>
        <input type="number" id="groupYear" placeholder="Год набора" value="${new Date().getFullYear()}">
    `;
    document.getElementById('modal').style.display = 'flex';
}

function editGroup(id) {
    const group = appData.groups.find(g => g.id === id);
    if (!group) return;
    currentModalType = 'group';
    currentEditId = id;
    const directionsOptions = appData.directions.map(d => `<option value="${d.id}" ${d.id === group.directionId ? 'selected' : ''}>${d.name}</option>`).join('');
    document.getElementById('modalTitle').innerText = 'Редактировать группу';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="groupName" value="${group.name}" placeholder="Название группы" required>
        <select id="groupDirectionId">${directionsOptions}</select>
        <input type="number" id="groupYear" value="${group.enrollmentYear}" placeholder="Год набора">
    `;
    document.getElementById('modal').style.display = 'flex';
}

function deleteGroup(id) { if (confirm('Удалить группу?')) { const idx = appData.groups.findIndex(g => g.id === id); if (idx !== -1) { appData.groups.splice(idx, 1); loadGroupsList(); loadAdminStats(); showNotification('Группа удалена', 'success'); saveAppData(); refreshTeachersPage(); } } }

// ========== УЧЕНИКИ ==========
function loadStudentsList() {
    const container = document.getElementById('studentsList');
    if (!container) return;
    if (!appData.students || appData.students.length === 0) { container.innerHTML = '<table><td colspan="8">Нет учеников</td></tr>'; return; }
    let html = '';
    appData.students.forEach(student => {
        const enrollment = (appData.groupEnrollments || []).find(e => e.studentId === student.id && !e.endDate);
        const group = enrollment ? appData.groups.find(g => g.id === enrollment.groupId) : null;
        html += `<tr>
            <td>${student.fullName}</td>
            <td>${student.birthDate}</td>
            <td>${student.school}</td>
            <td>${student.phone}</td>
            <td>${student.snils || '—'}</td>
            <td>${student.parent || '—'} (${student.relation || '—'})</td>
            <td>${group ? group.name : '—'}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editStudent(${student.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteStudent(${student.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
}

function openAddStudentModal() {
    currentModalType = 'student';
    currentEditId = null;
    const groupsOptions = appData.groups.map(g => `<option value="${g.id}">${g.name}</option>`).join('');
    document.getElementById('modalTitle').innerText = 'Добавить ученика';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="studentFullName" placeholder="ФИО ученика" required>
        <input type="date" id="studentBirthDate" required>
        <input type="text" id="studentSchool" placeholder="Школа" required>
        <input type="tel" id="studentPhone" placeholder="Телефон" required>
        <input type="text" id="studentSnils" placeholder="СНИЛС">
        <input type="text" id="studentParent" placeholder="ФИО родителя">
        <input type="text" id="studentRelation" placeholder="Родство">
        <select id="studentGroupId"><option value="">— Без группы —</option>${groupsOptions}</select>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function editStudent(id) {
    const student = appData.students.find(s => s.id === id);
    if (!student) return;
    const enrollment = (appData.groupEnrollments || []).find(e => e.studentId === id && !e.endDate);
    const currentGroupId = enrollment ? enrollment.groupId : '';
    const groupsOptions = appData.groups.map(g => `<option value="${g.id}" ${g.id === currentGroupId ? 'selected' : ''}>${g.name}</option>`).join('');
    currentModalType = 'student';
    currentEditId = id;
    document.getElementById('modalTitle').innerText = 'Редактировать ученика';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="studentFullName" value="${student.fullName}" placeholder="ФИО ученика" required>
        <input type="date" id="studentBirthDate" value="${student.birthDate}" required>
        <input type="text" id="studentSchool" value="${student.school}" placeholder="Школа" required>
        <input type="tel" id="studentPhone" value="${student.phone}" placeholder="Телефон" required>
        <input type="text" id="studentSnils" value="${student.snils || ''}" placeholder="СНИЛС">
        <input type="text" id="studentParent" value="${student.parent || ''}" placeholder="ФИО родителя">
        <input type="text" id="studentRelation" value="${student.relation || ''}" placeholder="Родство">
        <select id="studentGroupId"><option value="">— Без группы —</option>${groupsOptions}</select>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function deleteStudent(id) {
    if (confirm('Удалить ученика?')) {
        const enrollmentIdx = (appData.groupEnrollments || []).findIndex(e => e.studentId === id);
        if (enrollmentIdx !== -1) appData.groupEnrollments.splice(enrollmentIdx, 1);
        const studentIdx = appData.students.findIndex(s => s.id === id);
        if (studentIdx !== -1) {
            appData.students.splice(studentIdx, 1);
            loadStudentsList();
            loadGroupsList();
            loadAdminStats();
            showNotification('Ученик удалён', 'success');
            saveAppData();
            refreshTeachersPage();
        }
    }
}

// ========== КОНКУРСЫ ==========
function loadContestsList() {
    const container = document.getElementById('contestsList');
    if (!container) return;
    let html = '';
    appData.contests.forEach(contest => {
        html += `<tr>
            <td>${contest.name}</td>
            <td><span class="status-badge ${contest.status === 'finished' ? 'status-finished' : 'status-planned'}">${contest.status === 'finished' ? 'Завершён' : 'Планируется'}</span></td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editContest(${contest.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteContest(${contest.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
}

function openAddContestModal() {
    currentModalType = 'contest';
    currentEditId = null;
    document.getElementById('modalTitle').innerText = 'Добавить конкурс';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="contestName" placeholder="Название конкурса" required>
        <select id="contestStatus"><option value="planned">Планируется</option><option value="finished">Завершён</option></select>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function editContest(id) { const contest = appData.contests.find(c => c.id === id); if (contest) { currentEditId = id; openAddContestModal(); } }
function deleteContest(id) { if (confirm('Удалить конкурс?')) { const idx = appData.contests.findIndex(c => c.id === id); if (idx !== -1) { appData.contests.splice(idx, 1); loadContestsList(); loadAdminStats(); showNotification('Конкурс удалён', 'success'); saveAppData(); } } }

// ========== УЧАСТИЕ В КОНКУРСАХ ==========
function loadContestParticipationsList() {
    const container = document.getElementById('contestParticipationsList');
    if (!container) return;
    let html = '';
    appData.contestParticipations.forEach(part => {
        const contest = appData.contests.find(c => c.id === part.contestId);
        let participantName = '';
        if (part.participantType === 'student') { const student = appData.students.find(s => s.id === part.studentId); participantName = student ? student.fullName : '—'; }
        else { const employee = appData.employees.find(e => e.id === part.employeeId); participantName = employee ? employee.fullName : '—'; }
        const mentor = part.mentorId ? appData.employees.find(e => e.id === part.mentorId) : null;
        html += `</table>
            <td>${contest ? contest.name : '—'}</td>
            <td>${participantName}</td>
            <td>${part.date}</td>
            <td>${part.result}</td>
            <td>${part.award || '—'}</td>
            <td>${mentor ? mentor.fullName : '—'}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editContestParticipation(${part.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteContestParticipation(${part.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
}

function openAddContestParticipationModal() {
    currentModalType = 'contestParticipation';
    currentEditId = null;
    const contestsOptions = appData.contests.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    const studentsOptions = appData.students.map(s => `<option value="${s.id}">${s.fullName}</option>`).join('');
    const employeesOptions = appData.employees.map(e => `<option value="${e.id}">${e.fullName}</option>`).join('');
    document.getElementById('modalTitle').innerText = 'Добавить участие в конкурсе';
    document.getElementById('modalForm').innerHTML = `
        <select id="participationContestId">${contestsOptions}</select>
        <select id="participationType" onchange="toggleParticipationType()"><option value="student">Ученик</option><option value="employee">Сотрудник</option></select>
        <select id="participationStudentId">${studentsOptions}</select>
        <select id="participationEmployeeId" style="display:none;">${employeesOptions}</select>
        <input type="date" id="participationDate" required>
        <input type="text" id="participationResult" placeholder="Результат" required>
        <input type="text" id="participationAward" placeholder="Награда">
        <select id="participationMentorId"><option value="">— Без наставника —</option>${employeesOptions}</select>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function toggleParticipationType() {
    const type = document.getElementById('participationType').value;
    document.getElementById('participationStudentId').style.display = type === 'student' ? 'block' : 'none';
    document.getElementById('participationEmployeeId').style.display = type === 'employee' ? 'block' : 'none';
}

function editContestParticipation(id) { const part = appData.contestParticipations.find(p => p.id === id); if (part) { currentEditId = id; openAddContestParticipationModal(); } }
function deleteContestParticipation(id) { if (confirm('Удалить участие?')) { const idx = appData.contestParticipations.findIndex(p => p.id === id); if (idx !== -1) { appData.contestParticipations.splice(idx, 1); loadContestParticipationsList(); showNotification('Участие удалено', 'success'); saveAppData(); } } }

// ========== МЕРОПРИЯТИЯ ==========
function loadEventsList() {
    const container = document.getElementById('eventsList');
    if (!container) return;
    const typeLabels = { 'prof_test': 'Профпроба', 'master_class_school': 'МК для школ', 'master_class_teacher': 'МК для педагогов' };
    let html = '';
    appData.events.forEach(event => {
        html += `<tr>
            <td>${event.name}</td>
            <td>${typeLabels[event.type] || event.type}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editEvent(${event.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteEvent(${event.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
    loadEventConductingsList();
}

function loadEventConductingsList() {
    const container = document.getElementById('eventConductingsList');
    if (!container) return;
    let html = '';
    appData.eventConductings.forEach(cond => {
        const event = appData.events.find(e => e.id === cond.eventId);
        const employee = appData.employees.find(e => e.id === cond.employeeId);
        html += `<tr>
            <td>${event ? event.name : '—'}</td>
            <td>${cond.date}</td>
            <td>${cond.location}</td>
            <td>${cond.organizer}</td>
            <td>${cond.participantsCount}</td>
            <td>${employee ? employee.fullName : '—'}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editEventConducting(${cond.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deleteEventConducting(${cond.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
}

function openAddEventModal() {
    currentModalType = 'event';
    currentEditId = null;
    document.getElementById('modalTitle').innerText = 'Добавить мероприятие';
    document.getElementById('modalForm').innerHTML = `
        <select id="eventType"><option value="prof_test">Профпроба</option><option value="master_class_school">МК для школ</option><option value="master_class_teacher">МК для педагогов</option></select>
        <input type="text" id="eventName" placeholder="Название мероприятия" required>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function openAddEventConductingModal() {
    currentModalType = 'eventConducting';
    currentEditId = null;
    const eventsOptions = appData.events.map(e => `<option value="${e.id}">${e.name}</option>`).join('');
    const employeesOptions = appData.employees.map(e => `<option value="${e.id}">${e.fullName}</option>`).join('');
    document.getElementById('modalTitle').innerText = 'Добавить проведение мероприятия';
    document.getElementById('modalForm').innerHTML = `
        <select id="conductingEventId">${eventsOptions}</select>
        <input type="date" id="conductingDate" required>
        <input type="text" id="conductingLocation" placeholder="Место проведения" required>
        <input type="text" id="conductingOrganizer" placeholder="Организатор" required>
        <input type="number" id="conductingParticipantsCount" placeholder="Количество участников" value="0">
        <select id="conductingEmployeeId">${employeesOptions}</select>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function editEvent(id) { const event = appData.events.find(e => e.id === id); if (event) { currentEditId = id; openAddEventModal(); } }
function deleteEvent(id) { if (confirm('Удалить мероприятие?')) { const idx = appData.events.findIndex(e => e.id === id); if (idx !== -1) { appData.events.splice(idx, 1); loadEventsList(); showNotification('Мероприятие удалено', 'success'); saveAppData(); } } }
function editEventConducting(id) { const cond = appData.eventConductings.find(c => c.id === id); if (cond) { currentEditId = id; openAddEventConductingModal(); } }
function deleteEventConducting(id) { if (confirm('Удалить проведение?')) { const idx = appData.eventConductings.findIndex(c => c.id === id); if (idx !== -1) { appData.eventConductings.splice(idx, 1); loadEventConductingsList(); showNotification('Проведение удалено', 'success'); saveAppData(); } } }

// ========== ПУБЛИКАЦИИ ==========
function loadPublicationsList() {
    const container = document.getElementById('publicationsList');
    if (!container) return;
    let html = '';
    appData.publications.forEach(pub => {
        const author = appData.employees.find(e => e.id === pub.employeeId);
        html += `<tr>
            <td>${pub.title}</td>
            <td>${pub.content.substring(0, 50)}${pub.content.length > 50 ? '...' : ''}</td>
            <td>${pub.journal}</td>
            <td>${pub.year}</td>
            <td>${author ? author.fullName : '—'}</td>
            <td class="action-buttons">
                <button class="btn-edit" onclick="editPublication(${pub.id})"><i class="fas fa-edit"></i> Ред.</button>
                <button class="btn-delete" onclick="deletePublication(${pub.id})"><i class="fas fa-trash"></i> Уд.</button>
            </td>
        </tr>`;
    });
    container.innerHTML = html;
}

function openAddPublicationModal() {
    currentModalType = 'publication';
    currentEditId = null;
    const employeesOptions = appData.employees.map(e => `<option value="${e.id}">${e.fullName}</option>`).join('');
    document.getElementById('modalTitle').innerText = 'Добавить публикацию';
    document.getElementById('modalForm').innerHTML = `
        <input type="text" id="pubTitle" placeholder="Название публикации" required>
        <textarea id="pubContent" rows="5" placeholder="Содержание статьи"></textarea>
        <input type="text" id="pubJournal" placeholder="Журнал или сборник" required>
        <input type="number" id="pubYear" placeholder="Год публикации" required>
        <select id="pubEmployeeId">${employeesOptions}</select>
    `;
    document.getElementById('modal').style.display = 'flex';
}

function editPublication(id) { const pub = appData.publications.find(p => p.id === id); if (pub) { currentEditId = id; openAddPublicationModal(); } }
function deletePublication(id) { if (confirm('Удалить публикацию?')) { const idx = appData.publications.findIndex(p => p.id === id); if (idx !== -1) { appData.publications.splice(idx, 1); loadPublicationsList(); showNotification('Публикация удалена', 'success'); saveAppData(); } } }

// ========== ОБЩИЕ ФУНКЦИИ ==========
function setupAdminTabs() {
    const tabs = document.querySelectorAll('.admin-tab');
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const target = this.getAttribute('data-tab');
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
            const activeTab = document.getElementById(`tab-${target}`);
            if (activeTab) activeTab.classList.add('active');
        });
    });
}

function saveModal() {
    if (currentModalType === 'employee') {
        const fullName = document.getElementById('empFullName')?.value;
        const birthYear = parseInt(document.getElementById('empBirthYear')?.value);
        const position = document.getElementById('empPosition')?.value;
        const startDate = document.getElementById('empStartDate')?.value;
        const hireOrder = document.getElementById('empHireOrder')?.value;
        if (!fullName || !birthYear || !position || !startDate) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.employees.findIndex(e => e.id === currentEditId);
            if (idx !== -1) {
                const endDate = document.getElementById('empEndDate')?.value || null;
                const fireOrder = document.getElementById('empFireOrder')?.value || null;
                appData.employees[idx] = { ...appData.employees[idx], fullName, birthYear, position, startDate, endDate, hireOrder, fireOrder };
                showNotification('Сотрудник обновлён', 'success');
            }
        } else {
            const newId = Math.max(...appData.employees.map(e => e.id), 0) + 1;
            appData.employees.push({ id: newId, fullName, birthYear, position, startDate, endDate: null, hireOrder, fireOrder: null });
            showNotification('Сотрудник добавлен', 'success');
        }
        loadEmployeesList(); saveAppData(); refreshTeachersPage();
    }
    if (currentModalType === 'group') {
        const name = document.getElementById('groupName')?.value;
        const directionId = parseInt(document.getElementById('groupDirectionId')?.value);
        const year = parseInt(document.getElementById('groupYear')?.value);
        if (!name || !directionId) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.groups.findIndex(g => g.id === currentEditId);
            if (idx !== -1) { appData.groups[idx] = { ...appData.groups[idx], name, directionId, enrollmentYear: year }; showNotification('Группа обновлена', 'success'); }
        } else {
            const newId = Math.max(...appData.groups.map(g => g.id), 0) + 1;
            appData.groups.push({ id: newId, name, directionId, enrollmentYear: year });
            showNotification('Группа добавлена', 'success');
        }
        loadGroupsList(); saveAppData(); refreshTeachersPage();
    }
    if (currentModalType === 'student') {
        const fullName = document.getElementById('studentFullName')?.value;
        const birthDate = document.getElementById('studentBirthDate')?.value;
        const school = document.getElementById('studentSchool')?.value;
        const phone = document.getElementById('studentPhone')?.value;
        const snils = document.getElementById('studentSnils')?.value || '';
        const parent = document.getElementById('studentParent')?.value || '';
        const relation = document.getElementById('studentRelation')?.value || '';
        const groupId = document.getElementById('studentGroupId')?.value;
        if (!fullName || !birthDate || !school || !phone) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.students.findIndex(s => s.id === currentEditId);
            if (idx !== -1) {
                appData.students[idx] = { ...appData.students[idx], fullName, birthDate, school, phone, snils, parent, relation };
                if (!appData.groupEnrollments) appData.groupEnrollments = [];
                const enrollmentIdx = appData.groupEnrollments.findIndex(e => e.studentId === currentEditId && !e.endDate);
                if (groupId) {
                    if (enrollmentIdx !== -1) { appData.groupEnrollments[enrollmentIdx].groupId = parseInt(groupId); }
                    else { appData.groupEnrollments.push({ groupId: parseInt(groupId), studentId: currentEditId, startDate: new Date().toISOString().slice(0,10), endDate: null }); }
                } else {
                    if (enrollmentIdx !== -1) { appData.groupEnrollments[enrollmentIdx].endDate = new Date().toISOString().slice(0,10); }
                }
                showNotification('Ученик обновлён', 'success');
            }
        } else {
            const newId = Math.max(...appData.students.map(s => s.id), 0) + 1;
            appData.students.push({ id: newId, fullName, birthDate, school, phone, snils, parent, relation });
            if (groupId) {
                if (!appData.groupEnrollments) appData.groupEnrollments = [];
                appData.groupEnrollments.push({ groupId: parseInt(groupId), studentId: newId, startDate: new Date().toISOString().slice(0,10), endDate: null });
            }
            showNotification('Ученик добавлен', 'success');
        }
        loadStudentsList(); loadGroupsList(); saveAppData(); refreshTeachersPage();
    }
    if (currentModalType === 'course') {
        const name = document.getElementById('courseName')?.value;
        const organizer = document.getElementById('courseOrganizer')?.value;
        const hours = parseInt(document.getElementById('courseHours')?.value);
        const isRetraining = document.getElementById('courseIsRetraining')?.value === 'true';
        if (!name || !organizer || !hours) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.advancedTrainingCourses.findIndex(c => c.id === currentEditId);
            if (idx !== -1) { appData.advancedTrainingCourses[idx] = { ...appData.advancedTrainingCourses[idx], name, organizer, hours, isRetraining }; showNotification('Курс обновлён', 'success'); }
        } else {
            const newId = Math.max(...appData.advancedTrainingCourses.map(c => c.id), 0) + 1;
            appData.advancedTrainingCourses.push({ id: newId, name, organizer, hours, isRetraining });
            showNotification('Курс добавлен', 'success');
        }
        loadCoursesList(); saveAppData();
    }
    if (currentModalType === 'courseCompletion') {
        const employeeId = parseInt(document.getElementById('completionEmployeeId')?.value);
        const courseId = parseInt(document.getElementById('completionCourseId')?.value);
        const startDate = document.getElementById('completionStartDate')?.value;
        const endDate = document.getElementById('completionEndDate')?.value;
        const docType = document.getElementById('completionDocType')?.value;
        const docNumber = document.getElementById('completionDocNumber')?.value;
        const hours = parseInt(document.getElementById('completionHours')?.value);
        if (!employeeId || !courseId || !startDate || !endDate || !docType || !hours) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.courseCompletions.findIndex(c => c.id === currentEditId);
            if (idx !== -1) { appData.courseCompletions[idx] = { ...appData.courseCompletions[idx], employeeId, courseId, startDate, endDate, docType, docNumber, hours }; showNotification('Прохождение обновлено', 'success'); }
        } else {
            const newId = Math.max(...appData.courseCompletions.map(c => c.id), 0) + 1;
            appData.courseCompletions.push({ id: newId, employeeId, courseId, startDate, endDate, docType, docNumber, hours });
            showNotification('Прохождение добавлено', 'success');
        }
        loadCoursesList(); saveAppData();
    }
    if (currentModalType === 'contest') {
        const name = document.getElementById('contestName')?.value;
        const status = document.getElementById('contestStatus')?.value;
        if (!name) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.contests.findIndex(c => c.id === currentEditId);
            if (idx !== -1) { appData.contests[idx] = { ...appData.contests[idx], name, status }; showNotification('Конкурс обновлён', 'success'); }
        } else {
            const newId = Math.max(...appData.contests.map(c => c.id), 0) + 1;
            appData.contests.push({ id: newId, name, status });
            showNotification('Конкурс добавлен', 'success');
        }
        loadContestsList(); saveAppData();
    }
    if (currentModalType === 'contestParticipation') {
        const contestId = parseInt(document.getElementById('participationContestId')?.value);
        const type = document.getElementById('participationType')?.value;
        const studentId = type === 'student' ? parseInt(document.getElementById('participationStudentId')?.value) : null;
        const employeeId = type === 'employee' ? parseInt(document.getElementById('participationEmployeeId')?.value) : null;
        const date = document.getElementById('participationDate')?.value;
        const result = document.getElementById('participationResult')?.value;
        const award = document.getElementById('participationAward')?.value || '';
        const mentorId = document.getElementById('participationMentorId')?.value ? parseInt(document.getElementById('participationMentorId')?.value) : null;
        if (!contestId || !result || !date) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.contestParticipations.findIndex(p => p.id === currentEditId);
            if (idx !== -1) { appData.contestParticipations[idx] = { ...appData.contestParticipations[idx], contestId, participantType: type, studentId, employeeId, date, result, award, mentorId }; showNotification('Участие обновлено', 'success'); }
        } else {
            const newId = Math.max(...appData.contestParticipations.map(p => p.id), 0) + 1;
            appData.contestParticipations.push({ id: newId, contestId, participantType: type, studentId, employeeId, date, result, award, mentorId });
            showNotification('Участие добавлено', 'success');
        }
        loadContestParticipationsList(); saveAppData();
    }
    if (currentModalType === 'event') {
        const type = document.getElementById('eventType')?.value;
        const name = document.getElementById('eventName')?.value;
        if (!name) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.events.findIndex(e => e.id === currentEditId);
            if (idx !== -1) { appData.events[idx] = { ...appData.events[idx], type, name }; showNotification('Мероприятие обновлено', 'success'); }
        } else {
            const newId = Math.max(...appData.events.map(e => e.id), 0) + 1;
            appData.events.push({ id: newId, type, name });
            showNotification('Мероприятие добавлено', 'success');
        }
        loadEventsList(); saveAppData();
    }
    if (currentModalType === 'eventConducting') {
        const eventId = parseInt(document.getElementById('conductingEventId')?.value);
        const date = document.getElementById('conductingDate')?.value;
        const location = document.getElementById('conductingLocation')?.value;
        const organizer = document.getElementById('conductingOrganizer')?.value;
        const participantsCount = parseInt(document.getElementById('conductingParticipantsCount')?.value) || 0;
        const employeeId = parseInt(document.getElementById('conductingEmployeeId')?.value);
        if (!eventId || !date || !location || !organizer || !employeeId) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.eventConductings.findIndex(c => c.id === currentEditId);
            if (idx !== -1) { appData.eventConductings[idx] = { ...appData.eventConductings[idx], eventId, date, location, organizer, participantsCount, employeeId }; showNotification('Проведение обновлено', 'success'); }
        } else {
            const newId = Math.max(...appData.eventConductings.map(c => c.id), 0) + 1;
            appData.eventConductings.push({ id: newId, eventId, date, location, organizer, participantsCount, employeeId });
            showNotification('Проведение добавлено', 'success');
        }
        loadEventConductingsList(); saveAppData();
    }
    if (currentModalType === 'publication') {
        const title = document.getElementById('pubTitle')?.value;
        const content = document.getElementById('pubContent')?.value || '';
        const journal = document.getElementById('pubJournal')?.value;
        const year = parseInt(document.getElementById('pubYear')?.value);
        const employeeId = parseInt(document.getElementById('pubEmployeeId')?.value);
        if (!title || !journal || !year || !employeeId) { showNotification('Заполните все поля', 'error'); return; }
        if (currentEditId) {
            const idx = appData.publications.findIndex(p => p.id === currentEditId);
            if (idx !== -1) { appData.publications[idx] = { ...appData.publications[idx], title, content, journal, year, employeeId }; showNotification('Публикация обновлена', 'success'); }
        } else {
            const newId = Math.max(...appData.publications.map(p => p.id), 0) + 1;
            appData.publications.push({ id: newId, title, content, journal, year, employeeId });
            showNotification('Публикация добавлена', 'success');
        }
        loadPublicationsList(); saveAppData();
    }
    closeModal(); loadAdminStats(); loadDashboardContent();
}

function closeModal() { document.getElementById('modal').style.display = 'none'; currentModalType = null; currentEditId = null; }
function showNotification(msg, type) { alert(msg); }
function refreshTeachersPage() { if (window.opener && window.opener.refreshTeachersPage) { window.opener.refreshTeachersPage(); } if (window.refreshTeachersPageExternal) { window.refreshTeachersPageExternal(); } }
window.saveAppData = saveAppData;
window.refreshTeachersPageExternal = refreshTeachersPage;