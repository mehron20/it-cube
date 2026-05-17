<?php
header('Content-Type: text/html; charset=utf-8');
echo '<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Установка тестовых данных</title>
    <style>
        body { font-family: monospace; background: #1e1e2e; color: #fff; padding: 20px; }
        .success { color: #10b981; }
        .error { color: #ef4444; }
        .info { color: #3b82f6; }
        pre { background: #2d2d3d; padding: 10px; border-radius: 8px; }
    </style>
</head>
<body>
    <h1>📦 Установка тестовых данных в IT-Куб</h1>
    <pre>';

$db = new SQLite3(__DIR__ . '/itcube.db');

// ========== 1. ПЕДАГОГИЧЕСКИЕ ДОСТИЖЕНИЯ ==========
echo "\n🔹 Заполнение teacher_achievements...\n";
$db->exec("DELETE FROM teacher_achievements");
$queries = [
    "INSERT INTO teacher_achievements (teacher_id, title, date, type, description, source) VALUES (1, 'Диплом 1 степени', '2024-12-15', 'diploma', 'Победа в хакатоне IT-куб 2024 в номинации \"Лучший проект\"', 'Хакатон IT-куб 2024')",
    "INSERT INTO teacher_achievements (teacher_id, title, date, type, description, source) VALUES (2, 'Сертификат участника', '2024-11-01', 'certificate', 'Участие во всероссийской олимпиаде по программированию', 'Всероссийская олимпиада')",
    "INSERT INTO teacher_achievements (teacher_id, title, date, type, description, source) VALUES (2, 'Благодарственное письмо', '2024-09-15', 'gratitude', 'За организацию профпробы для школьников', 'МБОУ СОШ №10')",
    "INSERT INTO teacher_achievements (teacher_id, title, date, type, description, source) VALUES (3, 'Диплом 2 степени', '2024-12-15', 'diploma', 'Участие в хакатоне с проектом по ИИ', 'Хакатон IT-куб 2024')"
];
foreach ($queries as $q) { $db->exec($q); }
echo "   ✅ Добавлено 4 записи\n";

// ========== 2. ПЛАН ПОВЫШЕНИЯ КВАЛИФИКАЦИИ ==========
echo "\n🔹 Заполнение qualification_plan...\n";
$db->exec("DELETE FROM qualification_plan");
$queries = [
    "INSERT INTO qualification_plan (employee_id, course_id, planned_date, priority, status, actual_date, result) VALUES (1, 2, '2025-03-01', 'high', 'planned', NULL, NULL)",
    "INSERT INTO qualification_plan (employee_id, course_id, planned_date, priority, status, actual_date, result) VALUES (2, 5, '2025-04-15', 'medium', 'planned', NULL, NULL)",
    "INSERT INTO qualification_plan (employee_id, course_id, planned_date, priority, status, actual_date, result) VALUES (3, 1, '2025-02-01', 'high', 'completed', '2025-02-10', 'Успешно')",
    "INSERT INTO qualification_plan (employee_id, course_id, planned_date, priority, status, actual_date, result) VALUES (4, 3, '2025-05-10', 'low', 'planned', NULL, NULL)",
    "INSERT INTO qualification_plan (employee_id, course_id, planned_date, priority, status, actual_date, result) VALUES (5, 4, '2025-06-20', 'medium', 'planned', NULL, NULL)",
    "INSERT INTO qualification_plan (employee_id, course_id, planned_date, priority, status, actual_date, result) VALUES (6, 6, '2025-03-15', 'high', 'planned', NULL, NULL)"
];
foreach ($queries as $q) { $db->exec($q); }
echo "   ✅ Добавлено 6 записей\n";

// ========== 3. ЖУРНАЛ МЕТОДИЧЕСКОЙ РАБОТЫ ==========
echo "\n🔹 Заполнение method_work_log...\n";
$db->exec("DELETE FROM method_work_log");
$queries = [
    "INSERT INTO method_work_log (employee_id, date, type, topic, result, status, methodist_comment) VALUES (1, '2024-10-15', 'open_lesson', 'Открытое занятие по Python: \"Введение в программирование\"', 'Методическая разработка утверждена', 'approved', 'Отличное занятие, хорошая подача материала')",
    "INSERT INTO method_work_log (employee_id, date, type, topic, result, status, methodist_comment) VALUES (2, '2024-11-20', 'report', 'Доклад на педсовете: \"Искусственный интеллект в образовании\"', 'Презентация добавлена в методическую копилку', 'approved', 'Актуальная тема, рекомендую к публикации')",
    "INSERT INTO method_work_log (employee_id, date, type, topic, result, status, methodist_comment) VALUES (3, '2025-01-25', 'webinar', 'Вебинар \"Современные подходы к обучению программированию\"', 'Сертификат участника', 'approved', 'Участие в Московском методическом вебинаре')",
    "INSERT INTO method_work_log (employee_id, date, type, topic, result, status, methodist_comment) VALUES (4, '2024-12-05', 'open_lesson_visited', 'Посещение занятия по робототехнике', 'Заполнен лист посещения', 'pending', NULL)",
    "INSERT INTO method_work_log (employee_id, date, type, topic, result, status, methodist_comment) VALUES (5, '2025-02-10', 'method_council', 'Участие в методсовете по обновлению программ', 'Внесены изменения в 3 программы', 'approved', 'Работа принята')"
];
foreach ($queries as $q) { $db->exec($q); }
echo "   ✅ Добавлено 5 записей\n";

// ========== 4. МЕТОДИЧЕСКИЕ РАЗРАБОТКИ ==========
echo "\n🔹 Заполнение method_developments...\n";
$db->exec("DELETE FROM method_developments");
$queries = [
    "INSERT INTO method_developments (title, type, content, file_url, status, author_id, approved_by, created_at) VALUES ('Конспект занятия: Введение в Python', 'lesson_plan', 'Подробный конспект занятия с пошаговыми инструкциями и домашним заданием', '/uploads/developments/python_lesson.pdf', 'approved', 1, 5, '2024-09-10')",
    "INSERT INTO method_developments (title, type, content, file_url, status, author_id, approved_by, created_at) VALUES ('Презентация: Основы робототехники', 'presentation', 'Презентация в формате PDF с визуальными схемами и видео-примерами', '/uploads/developments/robotics_presentation.pdf', 'review', 2, NULL, '2024-10-05')",
    "INSERT INTO method_developments (title, type, content, file_url, status, author_id, approved_by, created_at) VALUES ('Тест: Итоговый тест по Python', 'test', 'Тест из 30 вопросов с ответами для проверки знаний учащихся', '/uploads/developments/python_test.pdf', 'approved', 3, 5, '2024-11-20')",
    "INSERT INTO method_developments (title, type, content, file_url, status, author_id, approved_by, created_at) VALUES ('Раздаточный материал: Алгоритмы и структуры данных', 'handout', 'Раздаточный материал для проведения занятий по алгоритмам', '/uploads/developments/algorithms_handout.pdf', 'draft', 4, NULL, '2025-01-15')"
];
foreach ($queries as $q) { $db->exec($q); }
echo "   ✅ Добавлено 4 записи\n";

// ========== 5. УЧЕБНЫЕ ПРОГРАММЫ ==========
echo "\n🔹 Заполнение educational_programs...\n";
$db->exec("DELETE FROM educational_programs");
$queries = [
    "INSERT INTO educational_programs (name, direction_id, version, year, content, status) VALUES ('Python для начинающих', 4, '1.0', 2024, 'Программа обучения Python с нуля до создания приложений. Включает основы синтаксиса, ООП, работу с файлами и базами данных.', 'approved')",
    "INSERT INTO educational_programs (name, direction_id, version, year, content, status) VALUES ('Робототехника: от простого к сложному', 2, '2.0', 2024, 'Программа робототехники на базе Arduino и LEGO Mindstorms. Изучение датчиков, моторов и программирования.', 'pending')",
    "INSERT INTO educational_programs (name, direction_id, version, year, content, status) VALUES ('Мобильная разработка на Swift', 1, '1.5', 2024, 'Программа мобильной разработки под iOS с нуля до создания полноценного приложения.', 'draft')",
    "INSERT INTO educational_programs (name, direction_id, version, year, content, status) VALUES ('Искусственный интеллект для школьников', 5, '1.0', 2025, 'Введение в машинное обучение и нейронные сети. Практические проекты с использованием Python.', 'approved')"
];
foreach ($queries as $q) { $db->exec($q); }
echo "   ✅ Добавлено 4 записи\n";

// ========== 6. ПЛАН РАБОТЫ ==========
echo "\n🔹 Заполнение method_plans...\n";
$db->exec("DELETE FROM method_plans");
$queries = [
    "INSERT INTO method_plans (title, description, date, type, status, responsible_id) VALUES ('Педагогический совет: Итоги полугодия', 'Обсуждение результатов работы за первое полугодие, планирование на второе', '2024-09-05', 'совет', 'completed', 5)",
    "INSERT INTO method_plans (title, description, date, type, status, responsible_id) VALUES ('Открытое занятие по Python', 'Демонстрация методики преподавания для молодых педагогов', '2024-10-15', 'открытое занятие', 'completed', 1)",
    "INSERT INTO method_plans (title, description, date, type, status, responsible_id) VALUES ('Мастер-класс для педагогов: ИИ в образовании', 'Обучение педагогов использованию нейросетей в учебном процессе', '2025-02-20', 'мастер-класс', 'planned', 3)",
    "INSERT INTO method_plans (title, description, date, type, status, responsible_id) VALUES ('Семинар: Современные подходы к оцениванию', 'Семинар для педагогов по новым методикам оценки знаний', '2025-03-10', 'семинар', 'planned', 5)",
    "INSERT INTO method_plans (title, description, date, type, status, responsible_id) VALUES ('Вебинар: Цифровые инструменты педагога', 'Обзор современных цифровых платформ для обучения', '2025-04-05', 'вебинар', 'planned', 2)"
];
foreach ($queries as $q) { $db->exec($q); }
echo "   ✅ Добавлено 5 записей\n";

// ========== ПРОВЕРКА ==========
echo "\n📊 ПРОВЕРКА ЗАПОЛНЕНИЯ:\n";
$tables = ['teacher_achievements', 'qualification_plan', 'method_work_log', 'method_developments', 'educational_programs', 'method_plans'];
foreach ($tables as $table) {
    $result = $db->query("SELECT COUNT(*) as cnt FROM $table");
    $row = $result->fetchArray(SQLITE3_ASSOC);
    echo "   📌 $table: " . $row['cnt'] . " записей\n";
}

$db->close();
echo "\n" . str_repeat("=", 50) . "\n";
echo "✅ ВСЕ ДАННЫЕ УСПЕШНО ДОБАВЛЕНЫ!\n";
echo "🔗 Теперь можно заходить: http://localhost/itcube/login.html\n";
echo '</pre></body></html>';
?>