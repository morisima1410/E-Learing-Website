
// =====================================
// EDUSPHERE STUDENT DASHBOARD
// =====================================

// Get logged-in student
const currentUser = JSON.parse(
    localStorage.getItem("edusphere_current_user")
);

// Protect dashboard page
if (!currentUser || currentUser.role !== "student") {
    window.location.replace("login.html");
} else {

    // Display student information
    const name = currentUser.name || "Student";
    const email = currentUser.email || "";

    document.getElementById("welcomeName").textContent = name;
    document.getElementById("sidebarName").textContent = name;
    document.getElementById("profileName").textContent = name;
    document.getElementById("profileFullName").textContent = name;
    document.getElementById("profileEmail").textContent = email;

    const firstLetter = name.charAt(0).toUpperCase();

    document.getElementById("sidebarAvatar").textContent = firstLetter;
    document.getElementById("topAvatar").textContent = firstLetter;
    document.getElementById("profileAvatar").textContent = firstLetter;

    // Member since
    const users = JSON.parse(
        localStorage.getItem("edusphere_users")
    ) || [];

    const registeredUser = users.find(
        user => user.id === currentUser.id
    );

    if (registeredUser && registeredUser.createdAt) {
        const date = new Date(registeredUser.createdAt);

        document.getElementById("memberSince").textContent =
            date.toLocaleDateString("en-IN", {
                month: "short",
                year: "numeric"
            });
    }

    // Get enrolled courses
    function getEnrollments() {
        const allEnrollments = JSON.parse(
            localStorage.getItem("edusphere_enrollments")
        ) || [];

        return allEnrollments.filter(
            item => String(item.studentId) === String(currentUser.id)
        );
    }

    // Get certificates
    function getCertificates() {
        const allCertificates = JSON.parse(
            localStorage.getItem("edusphere_certificates")
        ) || [];

        return allCertificates.filter(
            item => String(item.studentId) === String(currentUser.id)
        );
    }

    // Display dashboard statistics
    function updateStatistics() {

        const enrollments = getEnrollments();

        const completed = enrollments.filter(
            course => Number(course.progress) >= 100
        ).length;

        const totalProgress = enrollments.length
            ? Math.round(
                enrollments.reduce(
                    (total, course) =>
                        total + Math.min(100, Math.max(0, Number(course.progress) || 0)),
                    0
                ) / enrollments.length
            )
            : 0;

        document.getElementById("totalCourses").textContent =
            enrollments.length;

        document.getElementById("completedCourses").textContent =
            completed;

        document.getElementById("overallProgress").textContent =
            totalProgress + "%";

        document.getElementById("totalCertificates").textContent =
            getCertificates().length;
    }

    // Display enrolled courses
    function displayMyCourses() {

        const container = document.getElementById(
            "myCoursesContainer"
        );

        const enrollments = getEnrollments();

        if (enrollments.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div>📖</div>
                    <h3>No courses enrolled yet</h3>
                    <p>Explore our courses and start learning.</p>
                    <a href="courses.html" class="dashboard-primary-btn">
                        Explore Courses
                    </a>
                </div>
            `;
            return;
        }

        container.innerHTML = enrollments.map(course => {

            const progress = Math.min(
                100,
                Math.max(0, Number(course.progress) || 0)
            );

            const title = escapeHTML(course.title || "Untitled Course");

            return `
                <div class="enrolled-course">
                    <div class="enrolled-course-info">
                        <h3>${title}</h3>
                        <p>${progress}% completed</p>
                    </div>

                    <div class="progress-track">
                        <div class="progress-fill"
                             style="width: ${progress}%">
                        </div>
                    </div>

                    <a href="my-learning.html" class="continue-link">
                        Continue Learning →
                    </a>
                </div>
            `;
        }).join("");
    }

    // Safe HTML display
    function escapeHTML(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[character]);
    }

    // Initialize dashboard
    updateStatistics();
    displayMyCourses();

}


// =====================================
// LOGOUT
// =====================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            localStorage.removeItem("edusphere_current_user");

            window.location.href = "login.html";

        }

    });

}


// =====================================
// MOBILE SIDEBAR
// =====================================

const sidebarToggle = document.getElementById("sidebarToggle");
const sidebar = document.getElementById("sidebar");

if (sidebarToggle && sidebar) {

    sidebarToggle.addEventListener("click", function () {

        sidebar.classList.toggle("open");

    });

}
