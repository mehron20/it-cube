<?php
$db = new SQLite3(__DIR__ . '/itcube.db');

$queries = [
    "CREATE TABLE IF NOT EXISTS contest_documents (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        contest_id INTEGER,
        type TEXT,
        name TEXT,
        file_url TEXT,
        approval_date TEXT
    )",
    
    "CREATE TABLE IF NOT EXISTS jury (
        contest_id INTEGER,
        employee_id INTEGER,
        role TEXT
    )",
    
    "CREATE TABLE IF NOT EXISTS conferences (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        date TEXT,
        level TEXT,
        location TEXT,
        participants INTEGER
    )",
    
    "CREATE TABLE IF NOT EXISTS event_registrations (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        event_conducting_id INTEGER,
        name TEXT,
        email TEXT,
        phone TEXT,
        created_at TEXT
    )"
];

echo "<h1>Создание недостающих таблиц</h1><pre>";

foreach ($queries as $sql) {
    try {
        $db->exec($sql);
        echo "✅ Выполнено: " . substr($sql, 0, 60) . "...\n";
    } catch (Exception $e) {
        echo "❌ Ошибка: " . $e->getMessage() . "\n";
    }
}

echo "\n✅ Все таблицы созданы!\n";
echo "</pre>";
?>