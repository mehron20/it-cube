<?php
$db = new SQLite3(__DIR__ . '/itcube.db');

echo "<h1>Добавление учеников в группу Кулакова</h1><pre>";

// Находим группу MobileDev-2024-1 (id=3)
$group = $db->query("SELECT id FROM groups WHERE name LIKE '%MobileDev%'")->fetchArray(SQLITE3_ASSOC);
$groupId = $group['id'] ?? 3;

// Добавляем учеников в группу
$students = [
    [1, 'Иванов Сергей Алексеевич'],
    [2, 'Петрова Мария Ивановна']
];

foreach ($students as $student) {
    $stmt = $db->prepare("INSERT OR IGNORE INTO group_enrollments (group_id, student_id, start_date) VALUES (?, ?, date('now'))");
    $stmt->bindValue(1, $groupId, SQLITE3_INTEGER);
    $stmt->bindValue(2, $student[0], SQLITE3_INTEGER);
    $stmt->execute();
    echo "✅ Добавлен ученик: {$student[1]} (ID: {$student[0]}) в группу $groupId\n";
}

echo "\n📊 Проверка:";
$result = $db->query("SELECT COUNT(*) as cnt FROM group_enrollments WHERE group_id = $groupId");
$row = $result->fetchArray(SQLITE3_ASSOC);
echo "В группе теперь {$row['cnt']} учеников\n";

echo "\n✅ Готово! Обновите кабинет педагога.\n";
echo "</pre>";
?>