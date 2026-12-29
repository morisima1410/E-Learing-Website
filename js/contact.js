
document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const status = document.getElementById("contactStatus");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value;
        const message = document.getElementById("contactMessage").value.trim();

        if (!name || !email || !subject || !message) {
            status.textContent = "Please fill in all required fields.";
            status.className = "contact-status error";
            return;
        }

        const newMessage = {
            id: Date.now(),
            name: name,
            email: email,
            subject: subject,
            message: message,
            date: new Date().toLocaleString()
        };

        const savedMessages = JSON.parse(
            localStorage.getItem("edusphere_messages")
        ) || [];

        savedMessages.push(newMessage);

        localStorage.setItem(
            "edusphere_messages",
            JSON.stringify(savedMessages)
        );

        status.textContent = "Thank you! Your message has been submitted successfully.";
        status.className = "contact-status success";

        contactForm.reset();
    });
});
