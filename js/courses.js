
// ======================================
// EDUSPHERE - COURSE MANAGEMENT
// ======================================

const courses = [
    {
        id: 1,
        title: "Complete Web Development",
        category: "Development",
        description: "Learn HTML, CSS, JavaScript and build modern websites.",
        instructor: "Mori Sima",
        duration: "12 Weeks",
        lessons: 45,
        level: "Beginner",
        rating: 4.9,
        price: "₹20,000",
        icon: "💻"
    },
    {
        id: 2,
        title: "Python Programming Masterclass",
        category: "Development",
        description: "Master Python programming from basics to advanced concepts.",
        instructor: "Mori Sima",
        duration: "10 Weeks",
        lessons: 38,
        level: "Beginner",
        rating: 4.8,
        price: "₹15,000",
        icon: "🐍"
    },
    {
        id: 3,
        title: "UI/UX Design Fundamentals",
        category: "Design",
        description: "Learn user interface design and create beautiful experiences.",
        instructor: "Parmar Ramesh",
        duration: "8 Weeks",
        lessons: 32,
        level: "Beginner",
        rating: 4.7,
        price: "₹15,000",
        icon: "🎨"
    },
    {
        id: 4,
        title: "Data Science with Python",
        category: "Data Science",
        description: "Explore data analysis, visualization and machine learning.",
        instructor: "Mori Sima",
        duration: "14 Weeks",
        lessons: 52,
        level: "Intermediate",
        rating: 4.9,
        price: "₹20,000",
        icon: "📊"
    },
    {
        id: 5,
        title: "Digital Marketing Strategy",
        category: "Business",
        description: "Understand SEO, social media and digital marketing.",
        instructor: "Parmar Ramesh",
        duration: "6 Weeks",
        lessons: 25,
        level: "Beginner",
        rating: 4.6,
        price: "₹15,000",
        icon: "📈"
    },
    {
        id: 6,
        title: "Advanced JavaScript",
        category: "Development",
        description: "Learn modern JavaScript, ES6+, DOM and asynchronous coding.",
        instructor: "Mori Sima",
        duration: "9 Weeks",
        lessons: 36,
        level: "Advanced",
        rating: 4.8,
        price: "₹15,000",
        icon: "⚡"
    },
    {
        id: 7,
        title: "Graphic Design Essentials",
        category: "Design",
        description: "Build creative design skills with professional design principles.",
        instructor: "Parmar Ramesh",
        duration: "7 Weeks",
        lessons: 28,
        level: "Beginner",
        rating: 4.7,
        price: "₹20,000",
        icon: "🖌️"
    },
    {
        id: 8,
        title: "Machine Learning Fundamentals",
        category: "Data Science",
        description: "Understand machine learning concepts and practical applications.",
        instructor: "Mori Sima",
        duration: "12 Weeks",
        lessons: 44,
        level: "Intermediate",
        rating: 4.9,
        price: "₹25,000",
        icon: "🤖"
    },
    {
        id: 9,
        title: "Entrepreneurship & Startup",
        category: "Business",
        description: "Learn business planning, startup strategy and management.",
        instructor: "Parmar Ramesh",
        duration: "5 Weeks",
        lessons: 20,
        level: "Beginner",
        rating: 4.5,
        price: "₹10,000",
        icon: "🚀"
    }
];

// HTML Elements
const coursesGrid = document.getElementById("coursesGrid");
const courseSearch = document.getElementById("courseSearch");
const courseCount = document.getElementById("courseCount");
const courseEmpty = document.getElementById("courseEmpty");
const courseSort = document.getElementById("courseSort");

let selectedCategory = "All";

// Render Courses
function renderCourses(courseList) {

    coursesGrid.innerHTML = "";

    courseCount.textContent = courseList.length;

    if (courseList.length === 0) {
        courseEmpty.hidden = false;
        return;
    }

    courseEmpty.hidden = true;

    courseList.forEach(course => {

        const card = document.createElement("article");
        card.className = "course-card";

        card.innerHTML = `
            <div class="course-card-image">
                ${course.icon}
            </div>

            <div class="course-card-body">

                <div class="course-card-top">
                    <span class="course-category">
                        ${course.category}
                    </span>

                    <span class="course-rating">
                        ★ ${course.rating}
                    </span>
                </div>

                <h3>${course.title}</h3>

                <p>${course.description}</p>

                <div class="course-meta">
                    <span>👨‍🏫 ${course.instructor}</span>
                    <span>⏱ ${course.duration}</span>
                    <span>📚 ${course.lessons} Lessons</span>
                </div>

                <div class="course-card-bottom">
                    <span class="course-price">${course.price}</span>

                    <a href="course-details.html?id=${course.id}"
                       class="course-details-btn">
                        View Details →
                    </a>
                </div>

            </div>
        `;

        coursesGrid.appendChild(card);
    });
}

// Search + Category + Sorting
function filterCourses() {

    const searchText = courseSearch.value.toLowerCase().trim();

    let filteredCourses = courses.filter(course => {

        const matchesSearch =
            course.title.toLowerCase().includes(searchText) ||
            course.category.toLowerCase().includes(searchText) ||
            course.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            course.category === selectedCategory;

        return matchesSearch && matchesCategory;
    });

    if (courseSort.value === "rating") {
        filteredCourses.sort((a, b) => b.rating - a.rating);
    }

    if (courseSort.value === "title") {
        filteredCourses.sort((a, b) =>
            a.title.localeCompare(b.title)
        );
    }

    renderCourses(filteredCourses);
}

// Category Buttons
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterCourses();
    });
});

// Search Input
courseSearch.addEventListener("input", filterCourses);

// Search Button
document.getElementById("searchBtn").addEventListener("click", filterCourses);

// Sorting
courseSort.addEventListener("change", filterCourses);

// Reset Filters
document.getElementById("resetFilters").addEventListener("click", () => {

    courseSearch.value = "";
    courseSort.value = "default";
    selectedCategory = "All";

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === "All"
        );
    });

    filterCourses();
});

// Initial Load
renderCourses(courses);
