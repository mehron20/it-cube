<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

$db = new SQLite3(__DIR__ . '/itcube.db');
$action = $_GET['action'] ?? '';
$method = $_SERVER['REQUEST_METHOD'];

// ======================== GET ЗАПРОСЫ ========================
if ($method === 'GET') {
    switch($action) {
        // Основные таблицы
        case 'getDirections':
            $result = $db->query('SELECT * FROM directions ORDER BY sort_order');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
       case 'getEmployees':
    $result = $db->query('SELECT * FROM employees ORDER BY full_name');
    $data = [];
    while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
        $data[] = $row;
    }
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    break;
            
        case 'getStudents':
            $result = $db->query('SELECT * FROM students ORDER BY full_name');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getGroups':
            $result = $db->query('SELECT * FROM groups ORDER BY name');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getSchedule':
            $result = $db->query('SELECT * FROM schedule');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getClassrooms':
            $result = $db->query('SELECT * FROM classrooms');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getGroupEnrollments':
            $result = $db->query('SELECT * FROM group_enrollments');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
		        case 'getMethodPlans':
            $result = $db->query('SELECT * FROM method_plans ORDER BY date DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getGroupEnrollments':
            $result = $db->query('SELECT * FROM group_enrollments');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        // Конкурсы
        case 'getContests':
            $result = $db->query('SELECT * FROM contests ORDER BY id');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getContestParticipations':
            $result = $db->query('SELECT * FROM contest_participations ORDER BY id DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getContestDocuments':
            $result = $db->query('SELECT * FROM contest_documents');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getJury':
            $result = $db->query('SELECT * FROM jury');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        // Мероприятия
        case 'getEvents':
            $result = $db->query('SELECT * FROM events');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getEventConductings':
            $result = $db->query('SELECT * FROM event_conductings ORDER BY date DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getEventRegistrations':
            $result = $db->query('SELECT * FROM event_registrations ORDER BY created_at DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        // Публикации
        case 'getPublications':
            $result = $db->query('SELECT * FROM publications ORDER BY publication_year DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        // Курсы ПК
        case 'getAdvancedTrainingCourses':
            $result = $db->query('SELECT * FROM advanced_training_courses');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getCourseCompletions':
            $result = $db->query('SELECT * FROM course_completions');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        // Педагогические достижения
        case 'getTeacherAchievements':
            $result = $db->query('SELECT * FROM teacher_achievements');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        // Методическая работа
        case 'getEducationalPrograms':
            $result = $db->query('SELECT * FROM educational_programs');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getProgramAuthors':
            $result = $db->query('SELECT * FROM program_authors');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getMethodPlans':
            $result = $db->query('SELECT * FROM method_plans ORDER BY date DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getMethodWorkLog':
            $result = $db->query('SELECT * FROM method_work_log ORDER BY date DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getMethodDevelopments':
            $result = $db->query('SELECT * FROM method_developments ORDER BY created_at DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getQualificationPlan':
            $result = $db->query('SELECT * FROM qualification_plan ORDER BY planned_date ASC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'getConferences':
            $result = $db->query('SELECT * FROM conferences ORDER BY date DESC');
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        // Статистика
        case 'getStats':
            $stats = [];
            $stats['directions'] = $db->query("SELECT COUNT(*) FROM directions")->fetchArray(SQLITE3_NUM)[0];
            $stats['employees'] = $db->query("SELECT COUNT(*) FROM employees")->fetchArray(SQLITE3_NUM)[0];
            $stats['students'] = $db->query("SELECT COUNT(*) FROM students")->fetchArray(SQLITE3_NUM)[0];
            $stats['groups'] = $db->query("SELECT COUNT(*) FROM groups")->fetchArray(SQLITE3_NUM)[0];
            $stats['schedule'] = $db->query("SELECT COUNT(*) FROM schedule")->fetchArray(SQLITE3_NUM)[0];
            $stats['contests'] = $db->query("SELECT COUNT(*) FROM contests")->fetchArray(SQLITE3_NUM)[0];
            $stats['participations'] = $db->query("SELECT COUNT(*) FROM contest_participations")->fetchArray(SQLITE3_NUM)[0];
            $stats['publications'] = $db->query("SELECT COUNT(*) FROM publications")->fetchArray(SQLITE3_NUM)[0];
            $stats['courses'] = $db->query("SELECT COUNT(*) FROM advanced_training_courses")->fetchArray(SQLITE3_NUM)[0];
            $stats['programs'] = $db->query("SELECT COUNT(*) FROM educational_programs")->fetchArray(SQLITE3_NUM)[0];
            $stats['classrooms'] = $db->query("SELECT COUNT(*) FROM classrooms")->fetchArray(SQLITE3_NUM)[0];
            echo json_encode($stats);
            break;
            
        // Получение одной записи (для редактирования)
        case 'getDirection':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM directions WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
            
        case 'getEmployee':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM employees WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
            
        case 'getStudent':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM students WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
            
        case 'getGroup':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM groups WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
            
        case 'getScheduleItem':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM schedule WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
            
        case 'getClassroom':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM classrooms WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
            
        case 'getCourse':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM advanced_training_courses WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
            
        case 'getPublication':
            $id = $_GET['id'];
            $stmt = $db->prepare("SELECT * FROM publications WHERE id = ?");
            $stmt->bindValue(1, $id, SQLITE3_INTEGER);
            $result = $stmt->execute();
            echo json_encode($result->fetchArray(SQLITE3_ASSOC));
            break;
	case 'getParentNotifications':
    $student_id = $_GET['student_id'] ?? 0;
    $stmt = $db->prepare("SELECT * FROM parent_notifications WHERE student_id = ? OR student_id IS NULL ORDER BY created_at DESC LIMIT 50");
    $stmt->bindValue(1, $student_id, SQLITE3_INTEGER);
    $result = $stmt->execute();
    $data = [];
    while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    break;
	// Уведомления педагога
case 'getTeacherNotifications':
    $teacher_id = $_GET['teacher_id'] ?? 0;
    $stmt = $db->prepare("SELECT * FROM teacher_notifications WHERE teacher_id = ? ORDER BY created_at DESC LIMIT 50");
    $stmt->bindValue(1, $teacher_id, SQLITE3_INTEGER);
    $result = $stmt->execute();
    $data = [];
    while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    break;

// Сообщения от педагогов (для методиста)
case 'getTeacherMessages':
    $stmt = $db->prepare("SELECT tm.*, e.full_name as teacher_name FROM teacher_messages tm 
                          LEFT JOIN employees e ON tm.teacher_id = e.id 
                          ORDER BY tm.created_at DESC");
    $result = $stmt->execute();
    $data = [];
    while ($row = $result->fetchArray(SQLITE3_ASSOC)) $data[] = $row;
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    break;
	case 'loginStudent':
    $login = $_GET['login'] ?? '';
    $password = $_GET['password'] ?? '';
    $stmt = $db->prepare("SELECT * FROM students WHERE login = ? AND password = ?");
    $stmt->bindValue(1, $login, SQLITE3_TEXT);
    $stmt->bindValue(2, $password, SQLITE3_TEXT);
    $result = $stmt->execute();
    $student = $result->fetchArray(SQLITE3_ASSOC);
    echo json_encode($student ?: null);
    break;

	case 'getTeacherPortfolio':
    $teacher_id = $_GET['teacher_id'] ?? 0;
    $result = [];

    // Курсы ПК
    $courses = $db->query("SELECT cc.*, c.name as course_name, c.organizer 
                           FROM course_completions cc 
                           LEFT JOIN advanced_training_courses c ON cc.course_id = c.id 
                           WHERE cc.employee_id = $teacher_id");
    while ($row = $courses->fetchArray(SQLITE3_ASSOC)) $result['courses'][] = $row;

    // Публикации
    $pubs = $db->query("SELECT * FROM publications WHERE employee_id = $teacher_id");
    while ($row = $pubs->fetchArray(SQLITE3_ASSOC)) $result['publications'][] = $row;

    // Методические разработки
    $devs = $db->query("SELECT * FROM method_developments WHERE author_id = $teacher_id");
    while ($row = $devs->fetchArray(SQLITE3_ASSOC)) $result['developments'][] = $row;

    // Участие в конкурсах (как сотрудник)
    $contests = $db->query("SELECT cp.*, c.name as contest_name 
                            FROM contest_participations cp 
                            LEFT JOIN contests c ON cp.contest_id = c.id 
                            WHERE cp.employee_id = $teacher_id AND cp.participant_type = 'employee'");
    while ($row = $contests->fetchArray(SQLITE3_ASSOC)) $result['contestParticipations'][] = $row;

    // Достижения педагога
    $ach = $db->query("SELECT * FROM teacher_achievements WHERE teacher_id = $teacher_id");
    while ($row = $ach->fetchArray(SQLITE3_ASSOC)) $result['achievements'][] = $row;

    echo json_encode($result, JSON_UNESCAPED_UNICODE);
    break;

        // ========== НОВЫЕ CASE ДЛЯ ВОССТАНОВЛЕНИЯ ПАРОЛЯ (ПРАВИЛЬНОЕ МЕСТО) ==========
        case 'getPasswordResetRequests':
            $db->exec("CREATE TABLE IF NOT EXISTS password_reset_requests (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                login TEXT,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP,
                status TEXT DEFAULT 'new'
            )");
            $result = $db->query("SELECT * FROM password_reset_requests ORDER BY created_at DESC");
            $data = [];
            while ($row = $result->fetchArray(SQLITE3_ASSOC)) {
                $data[] = $row;
            }
            echo json_encode($data, JSON_UNESCAPED_UNICODE);
            break;
            
        case 'requestPasswordReset':
    $login = $_GET['login'] ?? '';
    if (empty($login)) {
        echo json_encode(['success' => false, 'error' => 'Логин не указан']);
        break;
    }
    
    $db->exec("CREATE TABLE IF NOT EXISTS password_reset_requests (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        login TEXT,
        created_at TEXT DEFAULT CURRENT_TIMESTAMP,
        status TEXT DEFAULT 'new'
    )");
    
    $stmt = $db->prepare("INSERT INTO password_reset_requests (login) VALUES (?)");
    $stmt->bindValue(1, $login, SQLITE3_TEXT);
    $stmt->execute();
    
    // ========== ОТПРАВКА В TELEGRAM (БЕЗ CURL) ==========
    $TELEGRAM_BOT_TOKEN = '8935323723:AAEoKt1H6q1wCrRcWBYUKV2b0hmCfWH3IWU';
    $TELEGRAM_CHAT_ID = 5753173122;
    
    $message = "🔐 НОВАЯ ЗАЯВКА НА ВОССТАНОВЛЕНИЕ ПАРОЛЯ\n";
    $message .= "👤 Логин: " . $login . "\n";
    $message .= "📅 Дата: " . date('Y-m-d H:i:s') . "\n";
    
    $url = "https://api.telegram.org/bot{$TELEGRAM_BOT_TOKEN}/sendMessage";
    $postData = http_build_query([
        'chat_id' => $TELEGRAM_CHAT_ID,
        'text' => $message
    ]);
    
    $options = [
        'http' => [
            'method' => 'POST',
            'header' => 'Content-Type: application/x-www-form-urlencoded',
            'content' => $postData,
            'timeout' => 5
        ],
        'ssl' => [
            'verify_peer' => false,
            'verify_peer_name' => false
        ]
    ];
    $context = stream_context_create($options);
    @file_get_contents($url, false, $context);
    // ===================================================
    
    echo json_encode(['success' => true]);
    break;

    }
}

// ======================== POST ЗАПРОСЫ (ДОБАВЛЕНИЕ) ========================
elseif ($method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $id = null;
    
    switch($action) {
        // Направления
        case 'addDirection':
            $stmt = $db->prepare('INSERT INTO directions (name, description, icon, sort_order, status) VALUES (:name, :desc, :icon, :order, :status)');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':desc', $input['description'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':icon', $input['icon'] ?? 'fa-code', SQLITE3_TEXT);
            $stmt->bindValue(':order', $input['sort_order'] ?? 0, SQLITE3_INTEGER);
            $stmt->bindValue(':status', $input['status'] ?? 'active', SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Сотрудники
        case 'addEmployee':
            $stmt = $db->prepare('INSERT INTO employees (full_name, birth_year, position, start_date, hire_order, email, phone, photo_url) VALUES (:name, :birth, :pos, :start, :hire, :email, :phone, :photo)');
            $stmt->bindValue(':name', $input['full_name'], SQLITE3_TEXT);
            $stmt->bindValue(':birth', $input['birth_year'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':pos', $input['position'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':start', $input['start_date'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':hire', $input['hire_order'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':email', $input['email'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':phone', $input['phone'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':photo', $input['photo_url'] ?? '', SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Ученики
        case 'addStudent':
    // Генерация логина из ФИО
    $full_name = $input['full_name'];
    $login = strtolower(str_replace(' ', '_', $full_name));  // Иванов_Сергей_Алексеевич
    // Если логин уже существует, добавим случайное число
    $check = $db->query("SELECT id FROM students WHERE login = '$login'")->fetchArray();
    if ($check) $login .= '_' . rand(100, 999);
    $password = '321';

    $stmt = $db->prepare('INSERT INTO students (full_name, birth_date, school, phone, snils, parent_name, relation, login, password) VALUES (:name, :birth, :school, :phone, :snils, :parent, :relation, :login, :password)');
    $stmt->bindValue(':name', $input['full_name'], SQLITE3_TEXT);
    $stmt->bindValue(':birth', $input['birth_date'] ?? null, SQLITE3_TEXT);
    $stmt->bindValue(':school', $input['school'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':phone', $input['phone'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':snils', $input['snils'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':parent', $input['parent_name'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':relation', $input['relation'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':login', $login, SQLITE3_TEXT);
    $stmt->bindValue(':password', $password, SQLITE3_TEXT);
    $stmt->execute();
    $id = $db->lastInsertRowID();
    echo json_encode(['success' => true, 'id' => $id]);
    break;
            
        // Группы
        case 'addGroup':
            $stmt = $db->prepare('INSERT INTO groups (name, direction_id, enrollment_year) VALUES (:name, :dir_id, :year)');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':dir_id', $input['direction_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':year', $input['enrollment_year'] ?? date('Y'), SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Расписание
        case 'addSchedule':
            $stmt = $db->prepare('INSERT INTO schedule (group_id, employee_id, weekday, start_time, end_time, classroom_id, topic) VALUES (:group, :emp, :weekday, :start, :end, :class, :topic)');
            $stmt->bindValue(':group', $input['group_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':emp', $input['employee_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':weekday', $input['weekday'], SQLITE3_TEXT);
            $stmt->bindValue(':start', $input['start_time'], SQLITE3_TEXT);
            $stmt->bindValue(':end', $input['end_time'], SQLITE3_TEXT);
            $stmt->bindValue(':class', $input['classroom_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':topic', $input['topic'] ?? '', SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Конкурсы
        case 'addContest':
            $stmt = $db->prepare('INSERT INTO contests (name, status) VALUES (:name, :status)');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'] ?? 'planned', SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addContestParticipation':
            $stmt = $db->prepare('INSERT INTO contest_participations (contest_id, participant_type, student_id, employee_id, date, result, award, mentor_id) VALUES (:contest, :type, :student, :employee, :date, :result, :award, :mentor)');
            $stmt->bindValue(':contest', $input['contest_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':type', $input['participant_type'], SQLITE3_TEXT);
            $stmt->bindValue(':student', $input['student_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':employee', $input['employee_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':result', $input['result'], SQLITE3_TEXT);
            $stmt->bindValue(':award', $input['award'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':mentor', $input['mentor_id'] ?? null, SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Мероприятия
        case 'addEvent':
            $stmt = $db->prepare('INSERT INTO events (type, name) VALUES (:type, :name)');
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addEventConducting':
            $stmt = $db->prepare('INSERT INTO event_conductings (event_id, date, location, organizer, participants_count, employee_id) VALUES (:event, :date, :loc, :org, :count, :emp)');
            $stmt->bindValue(':event', $input['event_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':loc', $input['location'], SQLITE3_TEXT);
            $stmt->bindValue(':org', $input['organizer'], SQLITE3_TEXT);
            $stmt->bindValue(':count', $input['participants_count'] ?? 0, SQLITE3_INTEGER);
            $stmt->bindValue(':emp', $input['employee_id'], SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addEventRegistration':
            $stmt = $db->prepare("INSERT INTO event_registrations (event_conducting_id, name, email, phone, created_at) VALUES (?, ?, ?, ?, ?)");
            $stmt->bindValue(1, $input['event_conducting_id'], SQLITE3_INTEGER);
            $stmt->bindValue(2, $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(3, $input['email'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(4, $input['phone'], SQLITE3_TEXT);
            $stmt->bindValue(5, $input['created_at'] ?? date('Y-m-d'), SQLITE3_TEXT);
            $stmt->execute();
            echo json_encode(['success' => true, 'id' => $db->lastInsertRowID()]);
            break;
            
        // Публикации
        case 'addPublication':
            $stmt = $db->prepare('INSERT INTO publications (title, content, journal, publication_year, employee_id) VALUES (:title, :content, :journal, :year, :emp)');
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':content', $input['content'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':journal', $input['journal'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':year', $input['publication_year'] ?? date('Y'), SQLITE3_INTEGER);
            $stmt->bindValue(':emp', $input['employee_id'] ?? null, SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Курсы ПК
        case 'addCourse':
            $stmt = $db->prepare('INSERT INTO advanced_training_courses (name, organizer, hours, is_retraining) VALUES (:name, :org, :hours, :retrain)');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':org', $input['organizer'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':hours', $input['hours'] ?? 0, SQLITE3_INTEGER);
            $stmt->bindValue(':retrain', $input['is_retraining'] ?? 0, SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addCourseCompletion':
            $stmt = $db->prepare('INSERT INTO course_completions (employee_id, course_id, start_date, end_date, doc_type, doc_number, hours) VALUES (:emp, :course, :start, :end, :doc_type, :doc_num, :hours)');
            $stmt->bindValue(':emp', $input['employee_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':course', $input['course_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':start', $input['start_date'], SQLITE3_TEXT);
            $stmt->bindValue(':end', $input['end_date'], SQLITE3_TEXT);
            $stmt->bindValue(':doc_type', $input['doc_type'], SQLITE3_TEXT);
            $stmt->bindValue(':doc_num', $input['doc_number'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':hours', $input['hours'], SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Педагогические достижения
        case 'addTeacherAchievement':
            $stmt = $db->prepare('INSERT INTO teacher_achievements (teacher_id, title, date, type, description, source) VALUES (:teacher, :title, :date, :type, :desc, :source)');
            $stmt->bindValue(':teacher', $input['teacher_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':desc', $input['description'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':source', $input['source'] ?? '', SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        // Методическая работа
        case 'addEducationalProgram':
            $stmt = $db->prepare('INSERT INTO educational_programs (name, direction_id, version, year, content, status) VALUES (:name, :dir, :ver, :year, :content, :status)');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':dir', $input['direction_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':ver', $input['version'] ?? '1.0', SQLITE3_TEXT);
            $stmt->bindValue(':year', $input['year'] ?? date('Y'), SQLITE3_INTEGER);
            $stmt->bindValue(':content', $input['content'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'] ?? 'draft', SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addGroupEnrollment':
            $stmt = $db->prepare("INSERT INTO group_enrollments (group_id, student_id, start_date, end_date) VALUES (?, ?, ?, ?)");
            $stmt->bindValue(1, $input['group_id'], SQLITE3_INTEGER);
            $stmt->bindValue(2, $input['student_id'], SQLITE3_INTEGER);
            $stmt->bindValue(3, $input['start_date'] ?? date('Y-m-d'), SQLITE3_TEXT);
            $stmt->bindValue(4, $input['end_date'] ?? null, SQLITE3_TEXT);
            $stmt->execute();
            echo json_encode(['success' => true, 'id' => $db->lastInsertRowID()]);
            break;
            
        case 'addMethodPlan':
            $stmt = $db->prepare('INSERT INTO method_plans (title, description, date, type, status, responsible_id) VALUES (:title, :desc, :date, :type, :status, :resp)');
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':desc', $input['description'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'] ?? 'planned', SQLITE3_TEXT);
            $stmt->bindValue(':resp', $input['responsible_id'], SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addMethodWorkLog':
            $stmt = $db->prepare('INSERT INTO method_work_log (employee_id, date, type, topic, result, status, methodist_comment) VALUES (:emp, :date, :type, :topic, :result, :status, :comment)');
            $stmt->bindValue(':emp', $input['employee_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':topic', $input['topic'], SQLITE3_TEXT);
            $stmt->bindValue(':result', $input['result'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'] ?? 'pending', SQLITE3_TEXT);
            $stmt->bindValue(':comment', $input['methodist_comment'] ?? null, SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addMethodDevelopment':
            $stmt = $db->prepare('INSERT INTO method_developments (title, type, content, file_url, status, author_id) VALUES (:title, :type, :content, :url, :status, :author)');
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':content', $input['content'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':url', $input['file_url'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'] ?? 'draft', SQLITE3_TEXT);
            $stmt->bindValue(':author', $input['author_id'], SQLITE3_INTEGER);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
            
        case 'addQualificationPlan':
            $stmt = $db->prepare('INSERT INTO qualification_plan (employee_id, course_id, planned_date, priority, status, actual_date, result) VALUES (:emp, :course, :date, :priority, :status, :actual, :result)');
            $stmt->bindValue(':emp', $input['employee_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':course', $input['course_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['planned_date'], SQLITE3_TEXT);
            $stmt->bindValue(':priority', $input['priority'] ?? 'medium', SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'] ?? 'planned', SQLITE3_TEXT);
            $stmt->bindValue(':actual', $input['actual_date'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':result', $input['result'] ?? null, SQLITE3_TEXT);
            $stmt->execute();
            $id = $db->lastInsertRowID();
            echo json_encode(['success' => true, 'id' => $id]);
            break;
	// Добавление уведомления для педагога
case 'addTeacherNotification':
    $stmt = $db->prepare("INSERT INTO teacher_notifications (teacher_id, title, message) VALUES (?, ?, ?)");
    $stmt->bindValue(1, $input['teacher_id'], SQLITE3_INTEGER);
    $stmt->bindValue(2, $input['title'], SQLITE3_TEXT);
    $stmt->bindValue(3, $input['message'], SQLITE3_TEXT);
    $stmt->execute();
    echo json_encode(['success' => true, 'id' => $db->lastInsertRowID()]);
    break;

// Отметить уведомление как прочитанное
case 'markTeacherNotificationRead':
    $id = $_GET['id'] ?? 0;
    $stmt = $db->prepare("UPDATE teacher_notifications SET is_read = 1 WHERE id = ?");
    $stmt->bindValue(1, $id, SQLITE3_INTEGER);
    $stmt->execute();
    echo json_encode(['success' => true]);
    break;

// Отправить сообщение от педагога методисту
case 'sendTeacherMessage':
    $stmt = $db->prepare("INSERT INTO teacher_messages (teacher_id, message) VALUES (?, ?)");
    $stmt->bindValue(1, $input['teacher_id'], SQLITE3_INTEGER);
    $stmt->bindValue(2, $input['message'], SQLITE3_TEXT);
    $stmt->execute();
    echo json_encode(['success' => true, 'id' => $db->lastInsertRowID()]);
    break;

// Ответ методиста на сообщение (обновление)
case 'replyTeacherMessage':
    $id = $_GET['id'] ?? 0;
    $stmt = $db->prepare("UPDATE teacher_messages SET reply = ?, status = 'replied' WHERE id = ?");
    $stmt->bindValue(1, $input['reply'], SQLITE3_TEXT);
    $stmt->bindValue(2, $id, SQLITE3_INTEGER);
    $stmt->execute();
    echo json_encode(['success' => true]);
    break;
	            
        default:
            echo json_encode(['error' => 'Неизвестное действие POST: ' . $action]);
            break;
    }
}

// ======================== PUT ЗАПРОСЫ (ОБНОВЛЕНИЕ) ========================
elseif ($method === 'PUT') {
    $input = json_decode(file_get_contents('php://input'), true);
    $id = $_GET['id'] ?? 0;
    
    switch($action) {
        case 'updateDirection':
            $stmt = $db->prepare('UPDATE directions SET name = :name, description = :desc, icon = :icon, sort_order = :order, status = :status WHERE id = :id');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':desc', $input['description'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':icon', $input['icon'] ?? 'fa-code', SQLITE3_TEXT);
            $stmt->bindValue(':order', $input['sort_order'] ?? 0, SQLITE3_INTEGER);
            $stmt->bindValue(':status', $input['status'] ?? 'active', SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateEmployee':
            $stmt = $db->prepare('UPDATE employees SET full_name = :name, birth_year = :birth, position = :pos, start_date = :start, end_date = :end, hire_order = :hire, fire_order = :fire, email = :email, phone = :phone WHERE id = :id');
            $stmt->bindValue(':name', $input['full_name'], SQLITE3_TEXT);
            $stmt->bindValue(':birth', $input['birth_year'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':pos', $input['position'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':start', $input['start_date'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':end', $input['end_date'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':hire', $input['hire_order'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':fire', $input['fire_order'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':email', $input['email'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':phone', $input['phone'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
       case 'updateStudent':
    $stmt = $db->prepare('UPDATE students SET full_name = :name, birth_date = :birth, school = :school, phone = :phone, snils = :snils, parent_name = :parent, relation = :relation, login = :login, password = :password WHERE id = :id');
    $stmt->bindValue(':name', $input['full_name'], SQLITE3_TEXT);
    $stmt->bindValue(':birth', $input['birth_date'] ?? null, SQLITE3_TEXT);
    $stmt->bindValue(':school', $input['school'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':phone', $input['phone'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':snils', $input['snils'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':parent', $input['parent_name'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':relation', $input['relation'] ?? '', SQLITE3_TEXT);
    $stmt->bindValue(':login', $input['login'] ?? null, SQLITE3_TEXT);
    $stmt->bindValue(':password', $input['password'] ?? null, SQLITE3_TEXT);
    $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
    $stmt->execute();
    echo json_encode(['success' => true]);
    break;
            
        case 'updateGroup':
            $stmt = $db->prepare('UPDATE groups SET name = :name, direction_id = :dir, enrollment_year = :year WHERE id = :id');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':dir', $input['direction_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':year', $input['enrollment_year'], SQLITE3_INTEGER);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateSchedule':
            $stmt = $db->prepare('UPDATE schedule SET group_id = :group, employee_id = :emp, weekday = :weekday, start_time = :start, end_time = :end, classroom_id = :class, topic = :topic WHERE id = :id');
            $stmt->bindValue(':group', $input['group_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':emp', $input['employee_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':weekday', $input['weekday'], SQLITE3_TEXT);
            $stmt->bindValue(':start', $input['start_time'], SQLITE3_TEXT);
            $stmt->bindValue(':end', $input['end_time'], SQLITE3_TEXT);
            $stmt->bindValue(':class', $input['classroom_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':topic', $input['topic'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateContest':
            $stmt = $db->prepare('UPDATE contests SET name = :name, status = :status WHERE id = :id');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'], SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateContestParticipation':
            $stmt = $db->prepare('UPDATE contest_participations SET contest_id = :contest, participant_type = :type, student_id = :student, employee_id = :employee, date = :date, result = :result, award = :award, mentor_id = :mentor WHERE id = :id');
            $stmt->bindValue(':contest', $input['contest_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':type', $input['participant_type'], SQLITE3_TEXT);
            $stmt->bindValue(':student', $input['student_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':employee', $input['employee_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':result', $input['result'], SQLITE3_TEXT);
            $stmt->bindValue(':award', $input['award'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':mentor', $input['mentor_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateEvent':
            $stmt = $db->prepare('UPDATE events SET type = :type, name = :name WHERE id = :id');
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateEventConducting':
            $stmt = $db->prepare('UPDATE event_conductings SET event_id = :event, date = :date, location = :loc, organizer = :org, participants_count = :count, employee_id = :emp WHERE id = :id');
            $stmt->bindValue(':event', $input['event_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':loc', $input['location'], SQLITE3_TEXT);
            $stmt->bindValue(':org', $input['organizer'], SQLITE3_TEXT);
            $stmt->bindValue(':count', $input['participants_count'] ?? 0, SQLITE3_INTEGER);
            $stmt->bindValue(':emp', $input['employee_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updatePublication':
            $stmt = $db->prepare('UPDATE publications SET title = :title, content = :content, journal = :journal, publication_year = :year, employee_id = :emp WHERE id = :id');
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':content', $input['content'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':journal', $input['journal'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':year', $input['publication_year'], SQLITE3_INTEGER);
            $stmt->bindValue(':emp', $input['employee_id'] ?? null, SQLITE3_INTEGER);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateTeacherAchievement':
            $stmt = $db->prepare('UPDATE teacher_achievements SET title = :title, date = :date, type = :type, description = :desc, source = :source WHERE id = :id');
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':desc', $input['description'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':source', $input['source'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateEducationalProgram':
            $stmt = $db->prepare('UPDATE educational_programs SET name = :name, direction_id = :dir, version = :ver, year = :year, content = :content, status = :status WHERE id = :id');
            $stmt->bindValue(':name', $input['name'], SQLITE3_TEXT);
            $stmt->bindValue(':dir', $input['direction_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':ver', $input['version'] ?? '1.0', SQLITE3_TEXT);
            $stmt->bindValue(':year', $input['year'], SQLITE3_INTEGER);
            $stmt->bindValue(':content', $input['content'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'], SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateMethodPlan':
            $stmt = $db->prepare('UPDATE method_plans SET title = :title, description = :desc, date = :date, type = :type, status = :status, responsible_id = :resp WHERE id = :id');
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':desc', $input['description'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'], SQLITE3_TEXT);
            $stmt->bindValue(':resp', $input['responsible_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateMethodWorkLog':
            $stmt = $db->prepare('UPDATE method_work_log SET employee_id = :emp, date = :date, type = :type, topic = :topic, result = :result, status = :status, methodist_comment = :comment WHERE id = :id');
            $stmt->bindValue(':emp', $input['employee_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['date'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':topic', $input['topic'], SQLITE3_TEXT);
            $stmt->bindValue(':result', $input['result'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'], SQLITE3_TEXT);
            $stmt->bindValue(':comment', $input['methodist_comment'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateMethodDevelopment':
            $stmt = $db->prepare('UPDATE method_developments SET title = :title, type = :type, content = :content, file_url = :url, status = :status, author_id = :author WHERE id = :id');
            $stmt->bindValue(':title', $input['title'], SQLITE3_TEXT);
            $stmt->bindValue(':type', $input['type'], SQLITE3_TEXT);
            $stmt->bindValue(':content', $input['content'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':url', $input['file_url'] ?? '', SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'], SQLITE3_TEXT);
            $stmt->bindValue(':author', $input['author_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
            
        case 'updateQualificationPlan':
            $stmt = $db->prepare('UPDATE qualification_plan SET employee_id = :emp, course_id = :course, planned_date = :date, priority = :priority, status = :status, actual_date = :actual, result = :result WHERE id = :id');
            $stmt->bindValue(':emp', $input['employee_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':course', $input['course_id'], SQLITE3_INTEGER);
            $stmt->bindValue(':date', $input['planned_date'], SQLITE3_TEXT);
            $stmt->bindValue(':priority', $input['priority'], SQLITE3_TEXT);
            $stmt->bindValue(':status', $input['status'], SQLITE3_TEXT);
            $stmt->bindValue(':actual', $input['actual_date'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':result', $input['result'] ?? null, SQLITE3_TEXT);
            $stmt->bindValue(':id', $id, SQLITE3_INTEGER);
            $stmt->execute();
            echo json_encode(['success' => true]);
            break;
		
	case 'updateResetRequestStatus':
    $id = $_GET['id'] ?? 0;
    $status = $_GET['status'] ?? 'done';
    $db->exec("UPDATE password_reset_requests SET status = '$status' WHERE id = $id");
    echo json_encode(['success' => true]);
    break;

	case 'resetUserPassword':
    $login = $_GET['login'] ?? '';
    $newPassword = $_GET['new_password'] ?? '321';
    if (empty($login)) {
        echo json_encode(['success' => false, 'error' => 'Логин не указан']);
        break;
    }
    // Сначала пробуем найти сотрудника
    $stmt = $db->prepare("UPDATE employees SET password = ? WHERE login = ?");
    $stmt->bindValue(1, $newPassword, SQLITE3_TEXT);
    $stmt->bindValue(2, $login, SQLITE3_TEXT);
    $stmt->execute();
    $changes = $db->changes();
    // Если не нашли в employees, ищем в students
    if ($changes == 0) {
        $stmt = $db->prepare("UPDATE students SET password = ? WHERE login = ?");
        $stmt->bindValue(1, $newPassword, SQLITE3_TEXT);
        $stmt->bindValue(2, $login, SQLITE3_TEXT);
        $stmt->execute();
        $changes = $db->changes();
    }
    if ($changes > 0) {
        echo json_encode(['success' => true, 'new_password' => $newPassword]);
    } else {
        echo json_encode(['success' => false, 'error' => 'Пользователь с таким логином не найден']);
    }
    break;
            
        default:
            echo json_encode(['error' => 'Неизвестное действие PUT: ' . $action]);
            break;
    }
}

// ======================== DELETE ЗАПРОСЫ (УДАЛЕНИЕ) ========================
elseif ($method === 'DELETE') {
    $id = $_GET['id'] ?? 0;
    $table = null;
    
    switch($action) {
        case 'deleteDirection': $table = 'directions'; break;
        case 'deleteEmployee': $table = 'employees'; break;
        case 'deleteStudent': $table = 'students'; break;
        case 'deleteGroup': $table = 'groups'; break;
        case 'deleteSchedule': $table = 'schedule'; break;
        case 'deleteContest': $table = 'contests'; break;
        case 'deleteContestParticipation': $table = 'contest_participations'; break;
        case 'deleteEvent': $table = 'events'; break;
        case 'deleteEventConducting': $table = 'event_conductings'; break;
        case 'deleteEventRegistration': $table = 'event_registrations'; break;
        case 'deletePublication': $table = 'publications'; break;
        case 'deleteCourse': $table = 'advanced_training_courses'; break;
        case 'deleteCourseCompletion': $table = 'course_completions'; break;
        case 'deleteTeacherAchievement': $table = 'teacher_achievements'; break;
        case 'deleteEducationalProgram': $table = 'educational_programs'; break;
        case 'deleteMethodPlan': $table = 'method_plans'; break;
        case 'deleteMethodWorkLog': $table = 'method_work_log'; break;
        case 'deleteMethodDevelopment': $table = 'method_developments'; break;
        case 'deleteQualificationPlan': $table = 'qualification_plan'; break;
        case 'deleteGroupEnrollment': $table = 'group_enrollments'; break;
	case 'deleteTeacherNotification':
    $id = $_GET['id'] ?? 0;
    $db->exec("DELETE FROM teacher_notifications WHERE id = $id");
    echo json_encode(['success' => true]);
    break;
        default:
            echo json_encode(['error' => 'Неизвестное действие DELETE: ' . $action]);
            exit;
    }
    
    if ($table) {
        $db->exec("DELETE FROM $table WHERE id = $id");
        echo json_encode(['success' => true]);
    }
}
?>