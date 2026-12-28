
document.addEventListener("DOMContentLoaded", () => {
    const currentUser = JSON.parse(
        localStorage.getItem("edusphere_current_user")
    );

    // Check login
    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    const learningGrid = document.getElementById("myLearningGrid");
    const emptyState = document.getElementById("learningEmpty");

    const totalEnrolled = document.getElementById("totalEnrolled");
    const totalCompleted = document.getElementById("totalCompleted");
    const averageProgress = document.getElementById("averageProgress");

    let enrollments = JSON.parse(
        localStorage.getItem("edusphere_enrollments")
    ) || [];

    // Get current student's courses
    const myCourses = enrollments.filter(course =>
        String(course.studentId) === String(currentUser.id)
    );

    // Update statistics
    function updateStatistics() {
        const total = myCourses.length;

        const completed = myCourses.filter(course =>
            Number(course.progress || 0) >= 100
        ).length;

        const progressTotal = myCourses.reduce((sum, course) => {
            return sum + Number(course.progress || 0);
        }, 0);

        const average = total > 0
            ? Math.round(progressTotal / total)
            : 0;

        totalEnrolled.textContent = total;
        totalCompleted.textContent = completed;
        averageProgress.textContent = average + "%";
    }

    // Render course cards
    function renderCourses() {
        learningGrid.innerHTML = "";

        if (myCourses.length === 0) {
            emptyState.style.display = "block";
            learningGrid.style.display = "none";
            return;
        }

        emptyState.style.display = "none";
        learningGrid.style.display = "grid";

        myCourses.forEach(course => {
            const progress = Math.min(
                100,
                Math.max(0, Number(course.progress || 0))
            );

            const isCompleted = progress >= 100;

            const courseCard = document.createElement("div");
            courseCard.className = "learning-card";

            courseCard.innerHTML = `
                <div class="learning-card-icon">
                    ${course.icon || "📚"}
                </div>

                <div class="learning-card-content">
                    <span class="learning-category">
                        ${course.category || "General"}
                    </span>

                    <h3>${course.title || "Untitled Course"}</h3>

                    <p class="learning-instructor">
                        Instructor: ${course.instructor || "EduSphere"}
                    </p>

                    <div class="learning-progress-info">
                        <span>Course Progress</span>
                        <strong>${progress}%</strong>
                    </div>

                    <div class="learning-progress-track">
                        <div
                            class="learning-progress-fill"
                            style="width: ${progress}%">
                        </div>
                    </div>

                    <div class="learning-card-footer">
                        <span>
                            ${isCompleted ? "Completed" : "In Progress"}
                        </span>

                        <a
                            href="video-learning.html?id=${encodeURIComponent(course.courseId)}"
                            class="learning-continue-btn">
                            ${isCompleted ? "Review Course" : "Continue Learning"}
                        </a>
                    </div>
                </div>
            `;

            learningGrid.appendChild(courseCard);
        });
    }

    updateStatistics();
    renderCourses();
});
