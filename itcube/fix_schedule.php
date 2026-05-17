<?php
$db = new SQLite3(__DIR__ . '/itcube.db');

echo "<h1>Исправление дубликатов расписания</h1><pre>";

// Проверяем текущие записи
$result = $db->query("SELECT id, group_id, weekday, start_time, end_time, topic FROM schedule ORDER BY id");
echo "Текущие записи в расписании:\n";
while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
    echo "ID: {$row['id']}, Группа: {$row['group_id']}, {$row['weekday']} {$row['start_time']}-{$row['end_time']}, Тема: {$row['topic']}\n";
}

// Удаляем дубликаты (оставляем только по одному на каждую уникальную комбинацию)
$db->exec("DELETE FROM schedule WHERE id NOT IN (
    SELECT MIN(id) FROM schedule 
    GROUP BY group_id, weekday, start_time, end_time
)");

echo "\n✅ Дубликаты удалены!\n";

// Проверяем результат
$result = $db->query("SELECT COUNT(*) as cnt FROM schedule");
$row = $result->fetchArray(SQLITE3_ASSOC);
echo "Осталось записей: " . $row['cnt'] . "\n";

echo "</pre>";
?>