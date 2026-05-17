// reports.js - модуль для работы с отчётами

const ReportManager = {
    // Получение статистики для дашборда
    getDashboardStats: function() {
        if (USE_REAL_API && typeof API !== 'undefined') {
            return API.getDashboardStats();
        }
        
        // Локальные данные
        const students = appData.students || [];
        const teachers = appData.employees.filter(e => e.position.includes("Педагог"));
        const contests = appData.contestParticipations || [];
        
        return {
            totalStudents: students.length,
            totalTeachers: teachers.length,
            totalDirections: appData.directions.length,
            totalGroups: appData.groups.length,
            totalContests: appData.contests.length,
            totalEvents: appData.events.length,
            totalArticles: appData.articles?.length || 0,
            totalParticipations: contests.length,
            upcomingEvents: appData.events.filter(e => new Date(e.date) >= new Date()).length
        };
    },
    
    // Отчёт по сотрудникам
    getEmployeesReport: function() {
        if (USE_REAL_API && typeof API !== 'undefined') {
            return API.getEmployeesReport();
        }
        
        return appData.employees.map(emp => ({
            ФИО: emp.fullName,
            Должность: emp.position,
            Возраст: new Date().getFullYear() - emp.birthYear,
            Стаж: this._calculateExperience(emp.id),
            Группы: this._getTeacherGroups(emp.id).map(g => g.name).join(", "),
            Категория: "Высшая" // В реальной системе из истории категорий
        }));
    },
    
    // Отчёт по учащимся
    getStudentsReport: function() {
        if (USE_REAL_API && typeof API !== 'undefined') {
            return API.getStudentsReport();
        }
        
        const students = appData.students || [];
        return students.map(student => ({
            ФИО: student.fullName,
            Возраст: this._calculateAge(student.birthDate),
            Школа: student.school,
            Телефон: student.phone,
            Группа: this._getStudentGroup(student.id)?.name || "—",
            Достижений: this._getStudentAchievements(student.id).length
        }));
    },
    
    // Отчёт по конкурсам
    getContestsReport: function() {
        if (USE_REAL_API && typeof API !== 'undefined') {
            return API.getContestsReport();
        }
        
        return appData.contests.map(contest => ({
            Название: contest.name,
            Дата: contest.date,
            Статус: contest.status === "finished" ? "Завершён" : "Планируется",
            Участников: this._getContestParticipants(contest.id).length,
            Победителей: this._getContestWinners(contest.id).length
        }));
    },
    
    // Отчёт по мероприятиям
    getEventsReport: function() {
        const events = appData.events || [];
        const typeMap = {
            'prof_test': 'Профпроба',
            'master_class_school': 'МК для школ',
            'master_class_teacher': 'МК для педагогов'
        };
        
        return events.map(event => ({
            Название: event.name,
            Тип: typeMap[event.type] || event.type,
            Дата: event.date,
            Место: event.location,
            Организатор: event.organizer || "IT-Куб",
            Участников: event.participantsCount
        }));
    },
    
    // Отчёт по научной деятельности
    getScienceReport: function() {
        const conferences = appData.conferences || [];
        const articles = appData.articles || [];
        
        return {
            conferences: conferences.map(c => ({
                Название: c.name,
                Дата: c.date,
                Уровень: c.level
            })),
            articles: articles.map(a => ({
                Название: a.name,
                Издание: a.journalName,
                Год: a.year
            }))
        };
    },
    
    // Экспорт в CSV
    exportToCSV: function(data, filename) {
        if (!data || !data.length) {
            showNotification("Нет данных для экспорта", "warning");
            return;
        }
        
        const headers = Object.keys(data[0]);
        const csvRows = [
            headers.join(","),
            ...data.map(row => headers.map(h => {
                let value = row[h] || "";
                value = String(value).replace(/"/g, '""');
                if (value.includes(",") || value.includes("\n") || value.includes('"')) {
                    value = `"${value}"`;
                }
                return value;
            }).join(","))
        ];
        
        const blob = new Blob(["\uFEFF" + csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.setAttribute("download", `${filename}_${new Date().toISOString().slice(0,19)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        showNotification(`Отчёт "${filename}" экспортирован`, "success");
    },
    
    // Вспомогательные методы
    _calculateExperience: function(employeeId) {
        return Math.floor(Math.random() * 15) + 3;
    },
    
    _calculateAge: function(birthDate) {
        if (!birthDate) return "—";
        const age = new Date().getFullYear() - new Date(birthDate).getFullYear();
        return age;
    },
    
    _getTeacherGroups: function(teacherId) {
        return appData.groups.filter(g => g.teacherId === teacherId);
    },
    
    _getStudentGroup: function(studentId) {
        const enrollment = appData.groupEnrollments?.find(e => e.studentId === studentId && !e.endDate);
        if (enrollment) {
            return appData.groups.find(g => g.id === enrollment.groupId);
        }
        return null;
    },
    
    _getStudentAchievements: function(studentId) {
        return appData.contestParticipations?.filter(p => p.studentId === studentId) || [];
    },
    
    _getContestParticipants: function(contestId) {
        return appData.contestParticipations?.filter(p => p.contestId === contestId) || [];
    },
    
    _getContestWinners: function(contestId) {
        return appData.contestParticipations?.filter(p => 
            p.contestId === contestId && 
            (p.result?.includes("Диплом") || p.result?.includes("Победитель"))
        ) || [];
    }
};