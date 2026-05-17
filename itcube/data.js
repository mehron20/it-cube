// data.js – полные демо-данные IT-Куб (соответствует логической модели)
// Все названия полей – как в таблицах БД (snake_case)
const appData = {
    // ========== СОТРУДНИКИ ==========

    employees: [
    {
        id: 1,
        full_name: "Антонова Елена Николаевна",
        birth_year: 1985,
        position: "Методист",
        start_date: "2015-09-01",
        end_date: null,
        hire_order: "Приказ №45 от 01.09.2015",
        fire_order: null,
        email: "antonova@itcube.ru",
        phone: "+7(999)123-45-67",
        photo_url: "https://itcube-38.ru/wp-content/uploads/2025/11/photo_2025-11-25_13-29-55-682x1024.jpg"
    },
    {
        id: 2,
        full_name: "Вантеева Анастасия Леонидовна",
        birth_year: 1990,
        position: "Педагог дополнительного образования",
        start_date: "2018-09-01",
        end_date: null,
        hire_order: "Приказ №12 от 01.09.2018",
        fire_order: null,
        email: "vanteeva@itcube.ru",
        phone: "+7(999)123-45-68",
        photo_url: "https://itcube-38.ru/wp-content/uploads/2025/11/photo_2025-11-25_12-58-48-682x1024.jpg"
    },
    {
        id: 3,
        full_name: "Озорнин Илья Николаевич",
        birth_year: 1988,
        position: "Педагог дополнительного образования",
        start_date: "2020-09-01",
        end_date: null,
        hire_order: "Приказ №23 от 01.09.2020",
        fire_order: null,
        email: "ozornin@itcube.ru",
        phone: "+7(999)123-45-69",
        photo_url: "https://itcube-38.ru/wp-content/uploads/2025/11/photo_2025-11-25_14-17-52-683x1024.jpg"
    },
    {
        id: 4,
        full_name: "Кулаков Денис Павлович",
        birth_year: 1992,
        position: "Педагог дополнительного образования",
        start_date: "2021-09-01",
        end_date: null,
        hire_order: "Приказ №34 от 01.09.2021",
        fire_order: null,
        email: "kulakov@itcube.ru",
        phone: "+7(999)123-45-70",
        photo_url: "https://itcube-38.ru/wp-content/uploads/2025/11/photo_2025-11-25_16-18-55-683x1024.jpg"
    },
    {
        id: 5,
        full_name: "Петрова Наталья Владимировна",
        birth_year: 1987,
        position: "Заместитель директора по дополнительному образованию",
        start_date: "2019-09-01",
        end_date: null,
        hire_order: "Приказ №56 от 01.09.2019",
        fire_order: null,
        email: "petrova@itcube.ru",
        phone: "+7(999)123-45-71",
        photo_url: "https://itcube-38.ru/wp-content/uploads/2025/11/photo_2025-11-25_12-45-28-682x1024.jpg"
    },
    {
        id: 6,
        full_name: "Савин Иван Викторович",
        birth_year: 1995,
        position: "Педагог дополнительного образования",
        start_date: "2022-09-01",
        end_date: null,
        hire_order: "Приказ №78 от 01.09.2022",
        fire_order: null,
        email: "savin@itcube.ru",
        phone: "+7(999)123-45-72",
        photo_url: "https://itcube-38.ru/wp-content/uploads/2025/11/photo_2025-11-25_14-38-54-683x1024.jpg"
    },
    {
        id: 7,
        full_name: "Почивалова Ольга Викторовна",
        birth_year: 1991,
        position: "Администратор",
        start_date: "2020-02-01",
        end_date: null,
        hire_order: "Приказ №89 от 01.02.2020",
        fire_order: null,
        email: "pochivalova@itcube.ru",
        phone: "+7(999)123-45-73",
        photo_url: "https://itcube-38.ru/wp-content/uploads/2025/11/dsc01395-683x1024.jpg"
    }
],

    // ========== КУРСЫ ПК ==========
    advanced_training_courses: [
        { id: 1, name: "Современные методы обучения программированию", organizer: "Университет Иннополис" },
        { id: 2, name: "Искусственный интеллект в образовании", organizer: "Нетология" },
        { id: 3, name: "Цифровые технологии в образовании", organizer: "Иркутский государственный университет" },
        { id: 4, name: "Первая помощь", organizer: "ООО «Центр инновационного образования»" },
        { id: 5, name: "Информационные технологии на уроках", organizer: "Сколково" },
        { id: 6, name: "Педагог дополнительного образования", organizer: "Столичный центр образовательных технологий" }
    ],

    // ========== ПРОХОЖДЕНИЕ КУРСОВ ==========
    course_completions: [
        { id: 1, employee_id: 1, course_id: 1, start_date: "2024-04-04", end_date: "2024-04-08", doc_type: "Удостоверение", doc_number: "№1234", hours: 16 },
        { id: 2, employee_id: 1, course_id: 3, start_date: "2024-03-11", end_date: "2024-03-22", doc_type: "Удостоверение", doc_number: "№5678", hours: 72 },
        { id: 3, employee_id: 2, course_id: 6, start_date: "2023-06-21", end_date: "2023-08-29", doc_type: "Диплом о переподготовке", doc_number: "№9012", hours: 300 },
        { id: 4, employee_id: 2, course_id: 4, start_date: "2023-08-07", end_date: "2023-08-21", doc_type: "Удостоверение", doc_number: "№3456", hours: 36 },
        { id: 5, employee_id: 3, course_id: 6, start_date: "2023-06-21", end_date: "2023-08-29", doc_type: "Диплом о переподготовке", doc_number: "№7890", hours: 300 },
        { id: 6, employee_id: 4, course_id: 6, start_date: "2023-06-21", end_date: "2023-08-29", doc_type: "Диплом о переподготовке", doc_number: "№1112", hours: 300 },
        { id: 7, employee_id: 5, course_id: 3, start_date: "2024-03-11", end_date: "2024-03-22", doc_type: "Удостоверение", doc_number: "№1314", hours: 72 },
        { id: 8, employee_id: 6, course_id: 6, start_date: "2023-09-02", end_date: "2023-09-27", doc_type: "Диплом о переподготовке", doc_number: "№1516", hours: 300 },
        { id: 9, employee_id: 1, course_id: 2, start_date: "2024-10-01", end_date: "2024-10-05", doc_type: "Удостоверение", doc_number: "№1718", hours: 36 }
    ],

    // ========== НАПРАВЛЕНИЯ ==========
    directions: [
        { id: 1, name: "Мобильная разработка", icon: "fa-mobile-alt", description: "Создание приложений для iOS и Android", status: "active", sort_order: 1 },
        { id: 2, name: "Робототехника", icon: "fa-robot", description: "Программирование и сборка роботов", status: "active", sort_order: 2 },
        { id: 3, name: "VR/AR разработка", icon: "fa-vr-cardboard", description: "Виртуальная и дополненная реальность", status: "active", sort_order: 3 },
        { id: 4, name: "Программирование на Python", icon: "fa-python", description: "Основы и продвинутый Python", status: "active", sort_order: 4 },
        { id: 5, name: "Искусственный интеллект", icon: "fa-brain", description: "Машинное обучение и нейросети", status: "active", sort_order: 5 },
        { id: 6, name: "Основы алгоритмики", icon: "fa-code-branch", description: "Логика и алгоритмы", status: "active", sort_order: 6 },
        { id: 7, name: "Java разработка", icon: "fa-coffee", description: "Программирование на Java", status: "active", sort_order: 7 },
        { id: 8, name: "Видеомонтаж", icon: "fa-video", description: "Создание и обработка видео", status: "active", sort_order: 8 }
    ],

    // ========== УЧЕБНЫЕ ПРОГРАММЫ ==========
    educational_programs: [
        { id: 1, name: "Python для начинающих", direction_id: 4, version: "1.0", year: 2024, content: "Программа обучения Python с нуля до создания приложений.", status: "approved" },
        { id: 2, name: "Робототехника: от простого к сложному", direction_id: 2, version: "2.0", year: 2024, content: "Программа робототехники на базе Arduino.", status: "draft" },
        { id: 3, name: "Мобильная разработка на Swift", direction_id: 1, version: "1.0", year: 2024, content: "Программа мобильной разработки под iOS.", status: "pending" }
    ],

    // ========== АВТОРЫ ПРОГРАММ (связь многие-ко-многим) ==========
    program_authors: [
        { program_id: 1, employee_id: 1 },
        { program_id: 2, employee_id: 2 },
        { program_id: 3, employee_id: 3 }
    ],

    // ========== УЧЕБНЫЕ ГРУППЫ (без ID_сотрудника) ==========
    groups: [
        { id: 1, name: "Python-2024-1", direction_id: 4, enrollment_year: 2024 },
        { id: 2, name: "Robotics-2024-1", direction_id: 2, enrollment_year: 2024 },
        { id: 3, name: "MobileDev-2024-1", direction_id: 1, enrollment_year: 2024 },
        { id: 4, name: "Python-2023-2", direction_id: 4, enrollment_year: 2023 },
        { id: 5, name: "AI-2024-1", direction_id: 5, enrollment_year: 2024 },
        { id: 6, name: "Java-2024-1", direction_id: 7, enrollment_year: 2024 }
    ],

    // ========== УЧАЩИЕСЯ ==========
    students: [
        { id: 1, full_name: "Иванов Сергей Алексеевич", birth_date: "2012-05-17", school: "МБОУ СОШ №10", phone: "89031234567", snils: "123-456-789 01", parent_name: "Иванова Ольга Петровна", relation: "Мать" },
        { id: 2, full_name: "Петрова Мария Ивановна", birth_date: "2013-03-22", school: "МБОУ СОШ №10", phone: "89031234568", snils: "234-567-890 02", parent_name: "Петров Иван Сергеевич", relation: "Отец" },
        { id: 3, full_name: "Сидоров Алексей Петрович", birth_date: "2012-11-10", school: "МБОУ СОШ №15", phone: "89031234569", snils: "345-678-901 03", parent_name: "Сидорова Мария Алексеевна", relation: "Мать" }
    ],

    // ========== ЗАПИСЬ В ГРУППЫ ==========
    group_enrollments: [
        { group_id: 1, student_id: 1, start_date: "2024-09-01", end_date: null },
        { group_id: 1, student_id: 2, start_date: "2024-09-01", end_date: null },
        { group_id: 2, student_id: 3, start_date: "2024-09-01", end_date: null }
    ],

    // ========== АУДИТОРИИ ==========
    classrooms: [
        { id: 1, number: "301", name: "Компьютерный класс", capacity: 15 },
        { id: 2, number: "302", name: "Лаборатория мобильной разработки", capacity: 12 },
        { id: 3, number: "303", name: "Лаборатория ИИ", capacity: 10 },
        { id: 4, number: "304", name: "Java-лаборатория", capacity: 12 },
        { id: 5, number: "Лаборатория робототехники", name: "Робототехническая", capacity: 10 }
    ],

    // ========== ЗАНЯТИЯ (расписание) – добавлено поле employee_id ==========
    schedule: [
        { id: 1, group_id: 1, employee_id: 1, weekday: "Понедельник", start_time: "15:00", end_time: "16:30", classroom_id: 1, topic: "Введение в Python", lesson_date: null },
        { id: 2, group_id: 1, employee_id: 1, weekday: "Среда", start_time: "15:00", end_time: "16:30", classroom_id: 1, topic: "Переменные и типы данных", lesson_date: null },
        { id: 3, group_id: 1, employee_id: 1, weekday: "Пятница", start_time: "15:00", end_time: "16:30", classroom_id: 1, topic: "Условные операторы", lesson_date: null },
        { id: 4, group_id: 2, employee_id: 2, weekday: "Вторник", start_time: "16:00", end_time: "17:30", classroom_id: 5, topic: "Сборка базового робота", lesson_date: null },
        { id: 5, group_id: 2, employee_id: 2, weekday: "Четверг", start_time: "16:00", end_time: "17:30", classroom_id: 5, topic: "Программирование двигателей", lesson_date: null },
        { id: 6, group_id: 2, employee_id: 2, weekday: "Суббота", start_time: "11:00", end_time: "12:30", classroom_id: 5, topic: "Датчики и автономное движение", lesson_date: null },
        { id: 7, group_id: 3, employee_id: 3, weekday: "Понедельник", start_time: "17:00", end_time: "18:30", classroom_id: 2, topic: "Основы Swift", lesson_date: null },
        { id: 8, group_id: 3, employee_id: 3, weekday: "Среда", start_time: "17:00", end_time: "18:30", classroom_id: 2, topic: "UI компоненты", lesson_date: null },
        { id: 9, group_id: 3, employee_id: 3, weekday: "Пятница", start_time: "17:00", end_time: "18:30", classroom_id: 2, topic: "Работа с сетью", lesson_date: null },
        { id: 10, group_id: 5, employee_id: 4, weekday: "Вторник", start_time: "15:00", end_time: "16:30", classroom_id: 3, topic: "Введение в ИИ", lesson_date: null },
        { id: 11, group_id: 5, employee_id: 4, weekday: "Четверг", start_time: "15:00", end_time: "16:30", classroom_id: 3, topic: "Машинное обучение", lesson_date: null },
        { id: 12, group_id: 5, employee_id: 4, weekday: "Пятница", start_time: "14:00", end_time: "15:30", classroom_id: 3, topic: "Нейронные сети", lesson_date: null },
        { id: 13, group_id: 4, employee_id: 5, weekday: "Вторник", start_time: "14:00", end_time: "15:30", classroom_id: 1, topic: "Работа с файлами", lesson_date: null },
        { id: 14, group_id: 4, employee_id: 5, weekday: "Четверг", start_time: "14:00", end_time: "15:30", classroom_id: 1, topic: "Библиотеки os и shutil", lesson_date: null },
        { id: 15, group_id: 4, employee_id: 5, weekday: "Суббота", start_time: "10:00", end_time: "11:30", classroom_id: 1, topic: "Итоговый проект", lesson_date: null },
        { id: 16, group_id: 6, employee_id: 6, weekday: "Понедельник", start_time: "16:00", end_time: "17:30", classroom_id: 4, topic: "Введение в Java", lesson_date: null },
        { id: 17, group_id: 6, employee_id: 6, weekday: "Среда", start_time: "16:00", end_time: "17:30", classroom_id: 4, topic: "ООП в Java", lesson_date: null },
        { id: 18, group_id: 6, employee_id: 6, weekday: "Пятница", start_time: "16:00", end_time: "17:30", classroom_id: 4, topic: "Коллекции", lesson_date: null }
    ],

    // ========== КОНКУРСЫ ==========
    contests: [
        { id: 1, name: "Хакатон IT-куб 2024", status: "finished" },
        { id: 2, name: "Робофест-2025", status: "finished" },
        { id: 3, name: "Цифровой прорыв", status: "planned" },
        { id: 4, name: "Всероссийская олимпиада по программированию", status: "finished" }
    ],

    // ========== ДОКУМЕНТЫ КОНКУРСА ==========
    contest_documents: [
        { id: 1, contest_id: 1, type: "Положение", name: "Положение о хакатоне", file_url: "/uploads/contest1_regulations.pdf", approval_date: "2024-11-01" },
        { id: 2, contest_id: 2, type: "Регламент", name: "Регламент Робофест", file_url: "/uploads/robo_reglament.pdf", approval_date: "2025-01-10" }
    ],

    // ========== ЖЮРИ ==========
    jury: [
        { contest_id: 1, employee_id: 1, role: "Председатель" },
        { contest_id: 1, employee_id: 2, role: "Член жюри" },
        { contest_id: 2, employee_id: 3, role: "Председатель" }
    ],

    // ========== УЧАСТИЕ В КОНКУРСАХ ==========
    contest_participations: [
        { id: 1, contest_id: 1, date: "2024-12-15", description: "Хакатон по программированию", participant_type: "student", student_id: 1, employee_id: null, mentor_id: 1, result: "Диплом 1 степени", award: "Золотая медаль" },
        { id: 2, contest_id: 1, date: "2024-12-15", description: "Хакатон по программированию", participant_type: "student", student_id: 2, employee_id: null, mentor_id: 1, result: "Диплом 2 степени", award: "Серебряная медаль" },
        { id: 3, contest_id: 4, date: "2024-11-01", description: "Всероссийская олимпиада", participant_type: "employee", student_id: null, employee_id: 3, mentor_id: null, result: "Диплом участника", award: "Сертификат" },
        { id: 4, contest_id: 2, date: "2025-03-20", description: "Робофест", participant_type: "student", student_id: 3, employee_id: null, mentor_id: 2, result: "Победитель", award: "Кубок" }
    ],

    // ========== МЕРОПРИЯТИЯ ==========
    events: [
        { id: 1, type: "prof_test", name: "Профпроба 'Программист'" },
        { id: 2, type: "master_class_school", name: "Мастер-класс 'Основы Python'" },
        { id: 3, type: "master_class_teacher", name: "МК для педагогов 'ИИ в образовании'" }
    ],

    // ========== ПРОВЕДЕНИЕ МЕРОПРИЯТИЙ ==========
    event_conductings: [
        { id: 1, event_id: 1, date: "2024-10-15", location: "МБОУ СОШ №10", organizer: "IT-Куб", participants_count: 45, employee_id: 1 },
        { id: 2, event_id: 2, date: "2024-11-20", location: "IT-куб", organizer: "IT-Куб", participants_count: 30, employee_id: 2 },
        { id: 3, event_id: 3, date: "2025-02-10", location: "IT-куб", organizer: "IT-Куб", participants_count: 25, employee_id: 3 }
    ],

    // ========== ЗАПИСЬ НА МЕРОПРИЯТИЯ ==========
    event_registrations: [
        { id: 1, event_conducting_id: 1, name: "Иванов Иван", email: "ivanov@mail.ru", phone: "+7(999)111-22-33", created_at: "2024-12-01" },
        { id: 2, event_conducting_id: 2, name: "Петрова Мария", email: "petrova@mail.ru", phone: "+7(999)222-33-44", created_at: "2024-12-05" }
    ],

    // ========== ПУБЛИКАЦИИ ==========
    publications: [
        { id: 1, title: "Применение ИИ в дополнительном образовании", content: "Полный текст статьи...", journal: "Вестник образования", publication_year: 2024, employee_id: 1 },
        { id: 2, title: "Методика обучения робототехнике", content: "Полный текст статьи...", journal: "Педагогика и технологии", publication_year: 2025, employee_id: 2 },
        { id: 3, title: "Цифровые инструменты в образовании", content: "Полный текст статьи...", journal: "Современное образование", publication_year: 2024, employee_id: 3 }
    ],

    // ========== ДОСТИЖЕНИЯ ПЕДАГОГОВ (teacher_achievements) ==========
    teacher_achievements: [
        { id: 1, teacher_id: 1, title: "Диплом 1 степени", date: "2024-12-15", type: "diploma", description: "Победа в хакатоне IT-куб 2024", source: "Хакатон IT-куб 2024" },
        { id: 2, teacher_id: 2, title: "Сертификат участника", date: "2024-11-01", type: "certificate", description: "Участие во всероссийской олимпиаде", source: "Всероссийская олимпиада" },
        { id: 3, teacher_id: 1, title: "Благодарственное письмо", date: "2024-09-15", type: "gratitude", description: "За организацию профпробы", source: "МБОУ СОШ №10" }
    ],

    // ========== МЕТОДИЧЕСКИЕ ПЛАНЫ (для methodist) ==========
    method_plans: [
        { id: 1, title: "Провести педсовет", description: "Обсуждение планов на год", date: "2024-09-05", type: "совет", status: "completed", responsible_id: 5 },
        { id: 2, title: "Открытое занятие по Python", description: "Демонстрация методики", date: "2024-10-15", type: "открытое занятие", status: "planned", responsible_id: 1 }
    ],

    // ========== ЖУРНАЛ МЕТОДИЧЕСКОЙ РАБОТЫ (method_work_log) ==========
    method_work_log: [
        { id: 1, employee_id: 1, date: "2024-10-15", type: "open_lesson", topic: "Открытое занятие по Python", result: "Методическая разработка утверждена", status: "approved", methodist_comment: "Отличное занятие!" },
        { id: 2, employee_id: 2, date: "2024-11-20", type: "report", topic: "Доклад на педсовете: ИИ в образовании", result: "Презентация в методическую копилку", status: "approved", methodist_comment: "Актуальная тема" }
    ],

    // ========== МЕТОДИЧЕСКИЕ РАЗРАБОТКИ ==========
    method_developments: [
        { id: 1, title: "Конспект занятия: Введение в Python", type: "lesson_plan", content: "Подробный конспект занятия...", file_url: "/uploads/developments/python_lesson.pdf", status: "approved", author_id: 1, approved_by: 5, created_at: "2024-09-10" },
        { id: 2, title: "Презентация: Основы робототехники", type: "presentation", content: "Презентация в формате PDF...", file_url: "/uploads/developments/robotics_presentation.pdf", status: "review", author_id: 2, approved_by: null, created_at: "2024-10-05" }
    ],

    // ========== ПЛАН ПОВЫШЕНИЯ КВАЛИФИКАЦИИ ==========
    qualification_plan: [
        { id: 1, employee_id: 1, course_id: 2, planned_date: "2025-03-01", priority: "high", status: "planned", actual_date: null, result: null },
        { id: 2, employee_id: 2, course_id: 5, planned_date: "2025-04-15", priority: "medium", status: "planned", actual_date: null, result: null },
        { id: 3, employee_id: 3, course_id: 1, planned_date: "2025-02-01", priority: "high", status: "completed", actual_date: "2025-02-10", result: "Успешно" }
    ]
};

// Сохранение данных в localStorage (для эмуляции БД)
function saveAppData() {
    localStorage.setItem('itcube_appData', JSON.stringify(appData));
}

function loadAppDataFromStorage() {
    const saved = localStorage.getItem('itcube_appData');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            Object.assign(appData, data);
        } catch(e) { console.error("Ошибка загрузки", e); }
    }
}

loadAppDataFromStorage();