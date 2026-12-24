
// ====================================
// EDUSPHERE AUTHENTICATION SYSTEM
// ====================================

// Get registered students
function getUsers() {
    return JSON.parse(localStorage.getItem("edusphere_users")) || [];
}

// Show message
function showMessage(element, message, type) {
    element.textContent = message;
    element.className = "auth-message " + type;
}

// ====================================
// STUDENT REGISTRATION
// ====================================

const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("regName").value.trim();
        const email = document.getElementById("regEmail").value.trim().toLowerCase();
        const password = document.getElementById("regPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;
        const message = document.getElementById("registerMessage");

        if (name.length < 3) {
            showMessage(message, "Name must contain at least 3 characters.", "error");
            return;
        }

        if (password.length < 8) {
            showMessage(message, "Password must contain at least 8 characters.", "error");
            return;
        }

        if (password !== confirmPassword) {
            showMessage(message, "Passwords do not match.", "error");
            return;
        }

        if (!terms) {
            showMessage(message, "Please accept Terms & Conditions.", "error");
            return;
        }

        const users = getUsers();

        const existingUser = users.find(user => user.email === email);

        if (existingUser) {
            showMessage(message, "Email already registered. Please login.", "error");
            return;
        }

        const newUser = {
            id: Date.now(),
            name: name,
            email: email,
            password: password,
            role: "student",
            createdAt: new Date().toISOString()
        };

        users.push(newUser);

        localStorage.setItem("edusphere_users", JSON.stringify(users));

        showMessage(message, "Registration successful! Redirecting to login...", "success");

        registerForm.reset();

        setTimeout(() => {
            window.location.href = "login.html";
        }, 1500);

    });

}


// ====================================
// STUDENT LOGIN
// ====================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const email = document.getElementById("loginEmail").value.trim().toLowerCase();
        const password = document.getElementById("loginPassword").value;

        const message = document.getElementById("loginMessage");

        const users = getUsers();

        const user = users.find(
            user => user.email === email && user.password === password
        );

        if (!user) {
            showMessage(message, "Invalid email or password.", "error");
            return;
        }

        const session = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        localStorage.setItem("edusphere_current_user", JSON.stringify(session));

        showMessage(message, "Login successful! Welcome to EduSphere.", "success");

        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 1000);

    });

}


// ====================================
// PASSWORD VISIBILITY
// ====================================

document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", function () {

        const input = document.getElementById(this.dataset.target);

        if (input.type === "password") {
            input.type = "text";
            this.textContent = "Hide";
        } else {
            input.type = "password";
            this.textContent = "Show";
        }

    });

});
