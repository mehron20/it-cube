// auth.js - модуль авторизации

const AuthManager = {
    currentUser: null,
    
    demoUsers: [
            
        { id: 1, login: "antonova", password: "123", role: "methodist", employeeId: 1, name: "Антонова Елена Николаевна" },
        { id: 2, login: "vanteeva", password: "123", role: "teacher", employeeId: 2, name: "Вантеева Анастасия Леонидовна" },
        { id: 3, login: "ozornin", password: "123", role: "teacher", employeeId: 3, name: "Озорнин Илья Николаевич" },
        { id: 4, login: "kulakov", password: "123", role: "teacher", employeeId: 4, name: "Кулаков Денис Павлович" },
        // petrova удалена
        { id: 6, login: "savin", password: "123", role: "teacher", employeeId: 6, name: "Савин Иван Викторович" },
        { id: 7, login: "admin", password: "123", role: "admin", employeeId: null, name: "Администратор" },
        { id: 8, login: "parent", password: "123", role: "parent", studentId: 1, name: "Родитель" }
    ],
    
    login: function(login, password) {
        console.log("Попытка входа:", login, password);
        
        for (var i = 0; i < this.demoUsers.length; i++) {
            if (this.demoUsers[i].login === login && this.demoUsers[i].password === password) {
                var user = this.demoUsers[i];
                var safeUser = {
                    id: user.id,
                    login: user.login,
                    role: user.role,
                    employeeId: user.employeeId,
                    name: user.name,
                    studentId: user.studentId
                };
                this.currentUser = safeUser;
                localStorage.setItem("currentUser", JSON.stringify(safeUser));
                console.log("Вход успешен, роль:", safeUser.role);
                return { success: true, user: safeUser };
            }
        }
        
        console.log("Вход не удался");
        return { success: false, error: "Неверный логин или пароль" };
    },
    
    logout: function() {
        this.currentUser = null;
        localStorage.removeItem("currentUser");
        return { success: true };
    },
    
    isAuthenticated: function() {
        if (this.currentUser) return true;
        var stored = localStorage.getItem("currentUser");
        if (stored) {
            try {
                this.currentUser = JSON.parse(stored);
                return true;
            } catch(e) {
                return false;
            }
        }
        return false;
    },
    
    getCurrentUser: function() {
        if (!this.currentUser && this.isAuthenticated()) {
            return this.currentUser;
        }
        return this.currentUser;
    },
    
    hasRole: function(role) {
        var user = this.getCurrentUser();
        return user && user.role === role;
    },
    
    isAdmin: function() {
        return this.hasRole('admin');
    },
    
    isTeacher: function() {
        return this.hasRole('teacher');
    },
    
    isMethodist: function() {
        return this.hasRole('methodist');
    },
    
    isParent: function() {
        return this.hasRole('parent');
    },
    
    getEmployeeId: function() {
        var user = this.getCurrentUser();
        return user && user.employeeId;
    },
    
    getStudentId: function() {
        var user = this.getCurrentUser();
        return user && user.studentId;
    }
};

window.AuthManager = AuthManager;