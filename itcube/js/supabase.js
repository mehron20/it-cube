// js/supabase.js - Подключение к Supabase для IT-Куб (ПОЛНАЯ ВЕРСИЯ)

const SUPABASE_URL = 'https://bmcdrrklxenzawmlzwcm.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtY2RycmtseGVuemF3bWx6d2NtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc1ODQ0NzMsImV4cCI6MjA5MzE2MDQ3M30.7jvBLjY9SvL_YAWswZBAmPF9yiWmY-kURzfoHfNQXRI';

const headers = {
    'apikey': SUPABASE_ANON_KEY,
    'Authorization': 'Bearer ' + SUPABASE_ANON_KEY,
    'Content-Type': 'application/json'
};

// ============================================
// ЗАГРУЗКА НАПРАВЛЕНИЙ
// ============================================
async function loadDirections() {
    try {
        const url = SUPABASE_URL + '/rest/v1/directions?select=*&order=sort_order.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено направлений:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки направлений:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА СОТРУДНИКОВ
// ============================================
async function loadEmployees() {
    try {
        const url = SUPABASE_URL + '/rest/v1/employees?select=*&order=full_name.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено сотрудников:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки сотрудников:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА УЧАЩИХСЯ
// ============================================
async function loadStudents() {
    try {
        const url = SUPABASE_URL + '/rest/v1/students?select=*&order=full_name.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено учащихся:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки учащихся:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА ГРУПП
// ============================================
async function loadGroups() {
    try {
        const url = SUPABASE_URL + '/rest/v1/groups?select=*&order=name.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено групп:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки групп:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА РАСПИСАНИЯ (для schedule.html) - ВАЖНО!
// ============================================
async function loadSchedule() {
    try {
        const url = SUPABASE_URL + '/rest/v1/lessons?select=*';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено расписание (lessons):', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки расписания:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА ЗАНЯТИЙ (алиас)
// ============================================
async function loadLessons() {
    return loadSchedule();
}

// ============================================
// ЗАГРУЗКА КОНКУРСОВ
// ============================================
async function loadContests() {
    try {
        const url = SUPABASE_URL + '/rest/v1/contests?select=*&order=id.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено конкурсов:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки конкурсов:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА УЧАСТИЯ В КОНКУРСАХ
// ============================================
async function loadContestParticipations() {
    try {
        const url = SUPABASE_URL + '/rest/v1/contest_participations?select=*&order=id.desc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено участий:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки участий:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА МЕРОПРИЯТИЙ
// ============================================
async function loadEvents() {
    try {
        const url = SUPABASE_URL + '/rest/v1/events?select=*&order=id.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено мероприятий:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки мероприятий:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА ПРОВЕДЕНИЯ МЕРОПРИЯТИЙ
// ============================================
async function loadEventConductings() {
    try {
        const url = SUPABASE_URL + '/rest/v1/event_conductings?select=*&order=id.desc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено проведений:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки проведений:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА ПУБЛИКАЦИЙ
// ============================================
async function loadPublications() {
    try {
        const url = SUPABASE_URL + '/rest/v1/publications?select=*&order=publication_year.desc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено публикаций:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки публикаций:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА КУРСОВ ПК
// ============================================
async function loadCourses() {
    try {
        const url = SUPABASE_URL + '/rest/v1/advanced_training_courses?select=*&order=id.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено курсов ПК:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки курсов:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА ПРОХОЖДЕНИЯ КУРСОВ
// ============================================
async function loadCourseCompletions() {
    try {
        const url = SUPABASE_URL + '/rest/v1/course_completions?select=*&order=id.desc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено прохождений:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки прохождений:', error);
        return [];
    }
}

// ============================================
// ЗАГРУЗКА АУДИТОРИЙ
// ============================================
async function loadClassrooms() {
    try {
        const url = SUPABASE_URL + '/rest/v1/classrooms?select=*&order=id.asc';
        const response = await fetch(url, { headers: headers });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();
        console.log('✅ Загружено аудиторий:', data.length);
        return data;
    } catch (error) {
        console.error('Ошибка загрузки аудиторий:', error);
        return [];
    }
}

// ============================================
// ГЛОБАЛЬНЫЙ ОБЪЕКТ
// ============================================

window.supabase = {
    loadDirections: loadDirections,
    loadEmployees: loadEmployees,
    loadStudents: loadStudents,
    loadGroups: loadGroups,
    loadLessons: loadLessons,
    loadSchedule: loadSchedule,     // <-- ДЛЯ schedule.html
    loadContests: loadContests,
    loadContestParticipations: loadContestParticipations,
    loadEvents: loadEvents,
    loadEventConductings: loadEventConductings,
    loadPublications: loadPublications,
    loadCourses: loadCourses,
    loadCourseCompletions: loadCourseCompletions,
    loadClassrooms: loadClassrooms
};

console.log('✅ Supabase модуль загружен. Функции: loadDirections, loadEmployees, loadStudents, loadGroups, loadSchedule, loadContests, loadEvents, loadPublications');