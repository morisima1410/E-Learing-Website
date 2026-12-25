
// ==========================================
// EDUSPHERE - COURSE DETAILS & ENROLLMENT
// ==========================================

// Get selected course ID from URL
const urlParams = new URLSearchParams(window.location.search);
const courseId = Number(urlParams.get("id"));

// Find selected course from courses.js
const course = courses.find(item => item.id === courseId);

// HTML Elements
const courseDetails = document.getElementById("courseDetails");
const courseDescription = document.getElementById("courseDescription");
const learningOutcomes = document.getElementById("learningOutcomes");
const courseCurriculum = document.getElementById("courseCurriculum");
const instructorName = document.getElementById("instructorName");
const enrollBtn = document.getElementById("enrollBtn");

// Course learning outcomes
const outcomes = [
    "Understand important concepts step by step.",
    "Build practical knowledge through examples.",
    "Develop real-world problem-solving skills.",
    "Create projects using learned concepts.",
    "Improve your professional skills.",
    "Prepare for future career opportunities."
];

// Course curriculum
const curriculum = [
    {
        title: "Introduction & Fundamentals",
        lessons: 5
    },
    {
        title: "Core Concepts",
        lessons: 8
    },
    {
        title: "Practical Learning",
        lessons: 10
    },
    {
        title: "Advanced Topics",
        lessons: 8
    },
    {
        title: "Final Project & Assessment",
        lessons: 5
    }
];

// Check course
if (!course) {

    courseDetails.innerHTML = `
        <div class="course-empty">
            <div class="empty-icon">⚠️</div>
            <h3>Course Not Found</h3>
            <p>The requested course is not available.</p>
            <a href="courses.html" class="course-details-btn">
                Browse Courses
            </a>
        </div>
    `;

    document.querySelector(".detail-content").style.display = "none";

} else {

    // Display main course information
    courseDetails.innerHTML = `
        <div class="detail-header">

            <div>
                <span class="section-tag">${course.category.toUpperCase()}</span>

                <h1>${course.title}</h1>

                <p>${course.description}</p>

                <div class="detail-badges">
                    <span>⭐ ${course.rating} Rating</span>
                    <span>⏱ ${course.duration}</span>
                    <span>📚 ${course.lessons} Lessons</span>
                    <span>🎯 ${course.level}</span>
                </div>
            </div>

            <div class="detail-visual">
                ${course.icon}
            </div>

        </div>
    `;

    // Course description
    courseDescription.textContent =
        `${course.description} This course is designed to help students build practical skills, understand important concepts and gain confidence through structured learning.`;

    // Learning outcomes
    learningOutcomes.innerHTML = outcomes.map(item => `
        <div class="learning-item">
            <span>✓</span>
            <div>${item}</div>
        </div>
    `).join("");

    // Curriculum
    courseCurriculum.innerHTML = curriculum.map((item, index) => `
        <div class="curriculum-item">
            <strong>${index + 1}. ${item.title}</strong>
            <span>${item.lessons} Lessons</span>
        </div>
    `).join("");

    // Instructor information
    instructorName.textContent = course.instructor;

    // Enrollment card information
    document.getElementById("detailIcon").textContent = course.icon;
    document.getElementById("sideCourseTitle").textContent = course.title;
    document.getElementById("detailPrice").textContent = course.price;
    document.getElementById("detailDuration").textContent = course.duration;
    document.getElementById("detailLessons").textContent =
        `${course.lessons} Lessons`;
    document.getElementById("detailLevel").textContent = course.level;
    document.getElementById("detailRating").textContent =
        `${course.rating} / 5`;

    // Check current enrollment status
    updateEnrollButton();

    // Enroll button click
    enrollBtn.addEventListener("click", enrollInCourse);
}


// ==========================================
// ENROLLMENT MANAGEMENT
// ==========================================

function getCurrentUser() {

    const user = localStorage.getItem("edusphere_current_user");

    return user ? JSON.parse(user) : null;
}

function getEnrollments() {

    return JSON.parse(
        localStorage.getItem("edusphere_enrollments") || "[]"
    );
}

function updateEnrollButton() {

    if (!course) return;

    const user = getCurrentUser();

    if (!user) {
        enrollBtn.textContent = "Login to Enroll →";
        return;
    }

    const enrollments = getEnrollments();

    const alreadyEnrolled = enrollments.some(item =>
        item.studentId === user.id &&
        Number(item.courseId) === course.id
    );

    if (alreadyEnrolled) {
        enrollBtn.textContent = "✓ Go to My Learning";
    } else {
        enrollBtn.textContent = "Enroll Now →";
    }
}

function enrollInCourse() {

    const user = getCurrentUser();

    // Check login
    if (!user) {
        alert("Please login first to enroll in this course.");
        window.location.href = "login.html";
        return;
    }

    // Student role check
    if (user.role !== "student") {
        alert("Only student accounts can enroll in courses.");
        return;
    }

    let enrollments = getEnrollments();

    // Check duplicate enrollment
    const alreadyEnrolled = enrollments.some(item =>
        item.studentId === user.id &&
        Number(item.courseId) === course.id
    );

    if (alreadyEnrolled) {
        window.location.href = "my-learning.html";
        return;
    }

    // Create enrollment
    const newEnrollment = {
        id: Date.now(),
        studentId: user.id,
        courseId: course.id,
        title: course.title,
        category: course.category,
        description: course.description,
        instructor: course.instructor,
        duration: course.duration,
        lessons: course.lessons,
        level: course.level,
        rating: course.rating,
        price: course.price,
        icon: course.icon,
        progress: 0,
        enrolledAt: new Date().toISOString(),
        completed: false
    };

    // Save enrollment
    enrollments.push(newEnrollment);

    localStorage.setItem(
        "edusphere_enrollments",
        JSON.stringify(enrollments)
    );

    alert("Congratulations! You have successfully enrolled.");

    window.location.href = "my-learning.html";
}
