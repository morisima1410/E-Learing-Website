
// ==========================================
// EDUSPHERE - YOUTUBE VIDEO LEARNING
// ==========================================

const params = new URLSearchParams(window.location.search);

const courseId = Number(params.get("id"));

const currentUser = JSON.parse(
    localStorage.getItem("edusphere_current_user") || "null"
);

let enrollments = JSON.parse(
    localStorage.getItem("edusphere_enrollments") || "[]"
);

const enrollment = enrollments.find(item =>
    Number(item.courseId) === courseId &&
    currentUser &&
    item.studentId === currentUser.id
);

// ==========================================
// COURSE VIDEO LIBRARY
// ==========================================

// Replace demo YouTube IDs with your preferred video IDs.
// These are sample IDs; verify video availability before use.

const videoLibrary = {

    1: [
        {
            title: "HTML Full Course Introduction",
            description: "Understand HTML and build the structure of websites.",
            videoId: "qz0aGYrrlhU"
        },
        {
            title: "CSS Complete Tutorial",
            description: "Learn styling, colors, layouts and responsive design.",
            videoId: "yfoY53QXEnI"
        },
        {
            title: "JavaScript Fundamentals",
            description: "Understand JavaScript basics and programming concepts.",
            videoId: "W6NZfCO5SIk"
        }
    ],

    2: [
        {
            title: "Python Introduction",
            description: "Learn Python programming from the beginning.",
            videoId: "rfscVS0vtbw"
        },
        {
            title: "Python Variables and Data Types",
            description: "Understand variables and Python data types.",
            videoId: "_uQrJ0TkZlc"
        },
        {
            title: "Python Functions",
            description: "Learn how to create and use Python functions.",
            videoId: "9Os0o3wzS_I"
        }
    ],

    3: [
        {
            title: "UI UX Design Introduction",
            description: "Learn the difference between UI and UX.",
            videoId: "c9Wg6Cb_YlU"
        },
        {
            title: "Figma Beginner Tutorial",
            description: "Understand the fundamentals of interface design.",
            videoId: "FTFaQWZBqQ8"
        }
    ],

    4: [
        {
            title: "Data Science Introduction",
            description: "Discover the fundamentals of data science.",
            videoId: "ua-CiDNNj30"
        },
        {
            title: "Pandas Tutorial",
            description: "Learn data analysis with Pandas.",
            videoId: "vmEHCJofslg"
        }
    ],

    5: [
        {
            title: "Digital Marketing Introduction",
            description: "Understand digital marketing fundamentals.",
            videoId: "bixR-KIJKYM"
        },
        {
            title: "SEO Basics",
            description: "Learn search engine optimization fundamentals.",
            videoId: "xsVTqzratPs"
        }
    ],

    6: [
        {
            title: "Advanced JavaScript",
            description: "Explore advanced JavaScript concepts.",
            videoId: "PkZNo7MFNFg"
        },
        {
            title: "JavaScript DOM Tutorial",
            description: "Learn how to interact with HTML using JavaScript.",
            videoId: "5fb2aPlgoys"
        }
    ],

    7: [
        {
            title: "Graphic Design Fundamentals",
            description: "Understand design principles and creativity.",
            videoId: "YqQx75OPRa0"
        },
        {
            title: "Color Theory",
            description: "Learn how to use colors in professional designs.",
            videoId: "AvgCkHrcj90"
        }
    ],

    8: [
        {
            title: "Machine Learning Introduction",
            description: "Understand machine learning fundamentals.",
            videoId: "ukzFI9rgwfU"
        },
        {
            title: "Machine Learning Basics",
            description: "Explore the basic concepts of machine learning.",
            videoId: "Gv9_4yMHFhI"
        }
    ],

    9: [
        {
            title: "Startup Fundamentals",
            description: "Learn how to develop a startup idea.",
            videoId: "aozlw7q3XwY"
        },
        {
            title: "Business Planning",
            description: "Understand business planning and strategy.",
            videoId: "Fqch5OrUPvA"
        }
    ]
};

// ==========================================
// CHECK LOGIN AND ENROLLMENT
// ==========================================

if (!currentUser) {

    alert("Please login to access your learning videos.");
    window.location.href = "login.html";

} else if (!enrollment) {

    document.querySelector(".video-layout").innerHTML = `
        <div class="video-error">
            <h2>Course Not Enrolled</h2>
            <p>Please enroll in this course before watching lessons.</p>
            <br>
            <a href="courses.html">Explore Courses</a>
        </div>
    `;

} else {

    initializeVideoLearning();

}

// ==========================================
// INITIALIZE VIDEO LEARNING
// ==========================================

function initializeVideoLearning() {

    const lessons = videoLibrary[courseId] || [];

    if (lessons.length === 0) {
        document.querySelector(".video-layout").innerHTML = `
            <div class="video-error">
                <h2>Videos Coming Soon</h2>
                <p>Video lessons are not available for this course yet.</p>
            </div>
        `;
        return;
    }

    let currentLesson = 0;

    let completedLessons = Array.isArray(enrollment.completedLessons)
        ? enrollment.completedLessons
        : [];

    const player = document.getElementById("youtubePlayer");
    const playlist = document.getElementById("lessonPlaylist");

    const courseTitle = document.getElementById("videoCourseTitle");
    const courseDescription = document.getElementById("videoCourseDescription");

    const lessonTitle = document.getElementById("lessonTitle");
    const lessonDescription = document.getElementById("lessonDescription");
    const lessonNumber = document.getElementById("lessonNumber");
    const lessonStatus = document.getElementById("lessonStatus");

    const previousBtn = document.getElementById("previousLesson");
    const nextBtn = document.getElementById("nextLesson");
    const completeBtn = document.getElementById("completeLesson");

    courseTitle.textContent = enrollment.title;
    courseDescription.textContent =
        `${enrollment.instructor} • ${enrollment.duration} • ${enrollment.level}`;

    document.getElementById("playlistCount").textContent =
        `${lessons.length} Lessons`;

    // ======================================
    // SAVE PROGRESS
    // ======================================

    function saveProgress() {

        const progress = Math.round(
            (completedLessons.length / lessons.length) * 100
        );

        enrollment.completedLessons = completedLessons;
        enrollment.progress = progress;
        enrollment.completed = progress === 100;

        const index = enrollments.findIndex(item =>
            item.id === enrollment.id
        );

        if (index !== -1) {
            enrollments[index] = enrollment;
        }

        localStorage.setItem(
            "edusphere_enrollments",
            JSON.stringify(enrollments)
        );

        document.getElementById("courseProgressText").textContent =
            `${progress}%`;

        document.getElementById("courseProgressBar").style.width =
            `${progress}%`;

    }

    // ======================================
    // RENDER LESSON PLAYLIST
    // ======================================

    function renderPlaylist() {

        playlist.innerHTML = "";

        lessons.forEach((lesson, index) => {

            const completed = completedLessons.includes(index);

            const button = document.createElement("button");

            button.type = "button";

            button.className =
                `lesson-item ${currentLesson === index ? "active" : ""}`;

            button.innerHTML = `
                <span class="lesson-number">${index + 1}</span>

                <span class="lesson-text">
                    <strong>${lesson.title}</strong>
                    <small>${completed ? "Completed" : "Video Lesson"}</small>
                </span>

                <span class="lesson-check">
                    ${completed ? "✓" : "▶"}
                </span>
            `;

            button.addEventListener("click", () => {
                currentLesson = index;
                showLesson();
            });

            playlist.appendChild(button);

        });
    }

    // ======================================
    // DISPLAY SELECTED LESSON
    // ======================================

    function showLesson() {

        const lesson = lessons[currentLesson];

        player.src =
            `https://www.youtube.com/embed/${encodeURIComponent(lesson.videoId)}?rel=0`;

        lessonTitle.textContent = lesson.title;

        lessonDescription.textContent = lesson.description;

        lessonNumber.textContent =
            `LESSON ${String(currentLesson + 1).padStart(2, "0")}`;

        const completed = completedLessons.includes(currentLesson);

        lessonStatus.textContent =
            completed ? "✓ Completed" : "Not Completed";

        lessonStatus.classList.toggle("completed", completed);

        completeBtn.textContent =
            completed ? "✓ Completed" : "✓ Mark Completed";

        completeBtn.disabled = completed;

        previousBtn.disabled = currentLesson === 0;

        nextBtn.disabled = currentLesson === lessons.length - 1;

        renderPlaylist();

    }

    // ======================================
    // PREVIOUS LESSON
    // ======================================

    previousBtn.addEventListener("click", () => {

        if (currentLesson > 0) {
            currentLesson--;
            showLesson();
        }

    });

    // ======================================
    // NEXT LESSON
    // ======================================

    nextBtn.addEventListener("click", () => {

        if (currentLesson < lessons.length - 1) {
            currentLesson++;
            showLesson();
        }

    });

    // ======================================
    // MARK LESSON COMPLETED
    // ======================================

    completeBtn.addEventListener("click", () => {

        if (!completedLessons.includes(currentLesson)) {

            completedLessons.push(currentLesson);

            saveProgress();

            showLesson();

            alert("Lesson marked as completed!");

        }

    });

    // Initial Load
    saveProgress();
    showLesson();

}
