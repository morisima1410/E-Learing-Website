
document.addEventListener("DOMContentLoaded", () => {

    const currentUser = JSON.parse(
        localStorage.getItem("edusphere_current_user")
    );

    if (!currentUser) {
        window.location.href = "login.html";
        return;
    }

    const grid = document.getElementById("certificatesGrid");
    const emptyState = document.getElementById("certificateEmpty");

    const certificateCount = document.getElementById("certificateCount");
    const completedCourses = document.getElementById("completedCourses");

    const modal = document.getElementById("certificateModal");
    const closeButton = document.getElementById("closeCertificate");
    const printButton = document.getElementById("downloadCertificate");

    const enrollments = JSON.parse(
        localStorage.getItem("edusphere_enrollments")
    ) || [];

    let certificates = JSON.parse(
        localStorage.getItem("edusphere_certificates")
    ) || [];

    const studentCourses = enrollments.filter(course =>
        String(course.studentId) === String(currentUser.id)
    );

    // Find completed courses and create missing certificates
    studentCourses.forEach(course => {

        const isCompleted = Number(course.progress || 0) >= 100;

        if (isCompleted) {
            const alreadyExists = certificates.some(certificate =>
                String(certificate.studentId) === String(currentUser.id) &&
                String(certificate.courseId) === String(course.courseId)
            );

            if (!alreadyExists) {
                certificates.push({
                    id: "EDU-" + Date.now() + "-" + course.courseId,
                    studentId: currentUser.id,
                    courseId: course.courseId,
                    courseTitle: course.title,
                    issuedAt: new Date().toISOString()
                });
            }
        }
    });

    localStorage.setItem(
        "edusphere_certificates",
        JSON.stringify(certificates)
    );

    // Only current student's certificates
    const myCertificates = certificates.filter(certificate =>
        String(certificate.studentId) === String(currentUser.id)
    );

    certificateCount.textContent = myCertificates.length;

    const completed = studentCourses.filter(course =>
        Number(course.progress || 0) >= 100
    ).length;

    completedCourses.textContent = completed;

    if (myCertificates.length === 0) {
        emptyState.style.display = "block";
        grid.style.display = "none";
    } else {
        emptyState.style.display = "none";
        grid.style.display = "grid";
    }

    // Display certificates
    myCertificates.forEach(certificate => {

        const date = new Date(certificate.issuedAt);

        const card = document.createElement("div");
        card.className = "certificate-card";

        card.innerHTML = `
            <div class="certificate-card-top">
                <div class="certificate-card-icon">🎓</div>
                <span class="certificate-status">COMPLETED</span>
            </div>

            <h3>${certificate.courseTitle}</h3>

            <p>Student: ${currentUser.name}</p>

            <p>Issued: ${date.toLocaleDateString()}</p>

            <div class="certificate-card-footer">
                <small>${certificate.id}</small>

                <button class="view-certificate-btn">
                    View Certificate
                </button>
            </div>
        `;

        card.querySelector(".view-certificate-btn").addEventListener(
            "click",
            () => openCertificate(certificate)
        );

        grid.appendChild(card);
    });

    // Open certificate preview
    function openCertificate(certificate) {

        document.getElementById("previewStudentName").textContent =
            currentUser.name || "Student";

        document.getElementById("previewCourseName").textContent =
            certificate.courseTitle;

        document.getElementById("previewDate").textContent =
            new Date(certificate.issuedAt).toLocaleDateString();

        document.getElementById("previewCertificateId").textContent =
            certificate.id;

        modal.classList.add("show");
    }

    // Close modal
    closeButton.addEventListener("click", () => {
        modal.classList.remove("show");
    });

    modal.addEventListener("click", event => {
        if (event.target === modal) {
            modal.classList.remove("show");
        }
    });

  
printButton.addEventListener("click", () => {
    const certificate = document.getElementById("printableCertificate");

    if (!certificate) {
        alert("Certificate not found!");
        return;
    }

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
        alert("Please allow pop-ups to print your certificate.");
        return;
    }

    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>EduSphere Certificate</title>

            <style>
                @page {
                    size: A4 landscape;
                    margin: 10mm;
                }

                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    padding: 0;
                    font-family: Arial, sans-serif;
                    color: #102a43;
                }

                .printable-certificate {
                    width: 100%;
                    padding: 10px;
                    background: white;
                }

                .certificate-border {
                    min-height: 180mm;
                    padding: 35px 25px;
                    border: 8px double #0284c7;
                    outline: 2px solid #f59e0b;
                    outline-offset: -17px;
                    text-align: center;
                    position: relative;
                }

                .certificate-logo {
                    font-size: 25px;
                    font-weight: bold;
                    color: #102a43;
                }

                .certificate-logo span {
                    color: #0284c7;
                }

                .certificate-decoration {
                    color: #d69e2e;
                    font-size: 22px;
                    margin: 22px 0;
                }

                h1 {
                    font-size: 44px;
                    letter-spacing: 5px;
                    color: #075985;
                    margin-bottom: 10px;
                }

                h2 {
                    font-size: 18px;
                    letter-spacing: 4px;
                }

                .cert-intro {
                    color: #64748b;
                    margin: 25px 0 15px;
                }

                .certificate-border > h3 {
                    color: #0284c7;
                    font-family: Georgia, serif;
                    font-size: 35px;
                    margin: 15px 0;
                }

                .certificate-line {
                    width: 65%;
                    margin: auto;
                    border-bottom: 1px solid #94a3b8;
                }

                .cert-description {
                    margin-top: 25px;
                    color: #64748b;
                }

                .cert-course {
                    color: #102a43;
                    font-size: 23px;
                    margin: 15px 0;
                }

                .cert-date {
                    color: #64748b;
                    margin-top: 20px;
                }

                .certificate-signatures {
                    display: flex;
                    justify-content: space-around;
                    margin-top: 45px;
                }

                .certificate-signatures div {
                    display: flex;
                    flex-direction: column;
                    gap: 7px;
                }

                .certificate-signatures strong {
                    color: #075985;
                    font-family: Georgia, serif;
                    font-size: 17px;
                }

                .certificate-signatures span {
                    color: #64748b;
                    font-size: 11px;
                }

                .certificate-bottom {
                    color: #0284c7;
                    margin-top: 25px;
                    font-size: 12px;
                    font-weight: bold;
                }
            </style>
        </head>

        <body>
            ${certificate.outerHTML}
        </body>
        </html>
    `);

    printWindow.document.close();

    printWindow.onload = () => {
        printWindow.focus();
        printWindow.print();
    };
});


});
