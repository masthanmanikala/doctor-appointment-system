/* ======================================
    Doctor Appointment Booking System
    Professional Frontend JavaScript
====================================== */

document.addEventListener("DOMContentLoaded", () => {
    initializeSmoothScrolling();
    initializeCounters();
    initializeFormValidation();
    initializeScrollAnimations();
    initializeBackToTop();
});

/* ======================================
    Smooth Scrolling
====================================== */
function initializeSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
}

/* ======================================
    Animated Statistics Counters
====================================== */
function initializeCounters() {
    const counters = document.querySelectorAll(".stat-card h2");
    counters.forEach(counter => {
        const targetText = counter.innerText;
        const target = parseInt(targetText.replace(/\D/g, ""));
        if (!target) return;

        let current = 0;
        const increment = Math.ceil(target / 80);

        const updateCounter = () => {
            current += increment;
            if (current >= target) {
                counter.innerText = targetText;
                return;
            }
            if (targetText.includes("+")) {
                counter.innerText = current + "+";
            } else {
                counter.innerText = current;
            }
            requestAnimationFrame(updateCounter);
        };
        updateCounter();
    });
}

/* ======================================
    Form Validation (Visual Styles Only)
====================================== */
function initializeFormValidation() {
    const forms = document.querySelectorAll("form");
    forms.forEach(form => {
        form.addEventListener("submit", function (e) {
            const inputs = form.querySelectorAll("input[required], textarea[required], select[required]");
            let valid = true;

            inputs.forEach(input => {
                if (input.value.trim() === "") {
                    valid = false;
                    input.style.border = "2px solid #dc3545";
                } else {
                    input.style.border = "1px solid #ced4da";
                }
            });

            if (!valid) {
                e.preventDefault();
                alert("Please fill all required fields.");
            }
        });
    });
}

/* ======================================
    Loading Button Effect
====================================== */
function showLoadingButton(form) {
    const button = form.querySelector("button");
    if (!button) return null;

    const originalText = button.innerHTML;
    button.disabled = true;
    button.innerHTML = '<i class="fa ifa-spinner fa-spin"></i> Processing...';

    // Returns a restore helper instead of using a blind setTimeout
    return () => {
        button.disabled = false;
        button.innerHTML = originalText;
    };
}

/* ======================================
    Appointment Booking Success Dynamic Toast
====================================== */
function showBookingSuccess() {
    const message = document.createElement("div");
    message.className = "success-message";
    message.innerHTML = `<strong>Appointment Booked Successfully! 🎉</strong>`;
    document.body.appendChild(message);
    setTimeout(() => { message.remove(); }, 3000);
}

/* ======================================
    Scroll Animations
====================================== */
function initializeScrollAnimations() {
    const elements = document.querySelectorAll(".service-card, .doctor-card, .stat-card");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, { threshold: 0.2 });

    elements.forEach(element => {
        element.classList.add("hidden");
        observer.observe(element);
    });
}

/* ======================================
    Back To Top Button
====================================== */
function initializeBackToTop() {
    const button = document.createElement("button");
    button.id = "backToTop";
    button.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(button);

    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            button.style.display = "block";
        } else {
            button.style.display = "none";
        }
    });

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

/* ======================================
    Doctor Search Filter
====================================== */
function filterDoctors() {
    const searchInput = document.getElementById("doctorSearch");
    if (!searchInput) return;

    const filter = searchInput.value.toLowerCase();
    const doctors = document.querySelectorAll(".doctor-card");

    doctors.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (text.includes(filter)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

/* ======================================
    Live Database Appointment Connection
====================================== */
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", async function (e) {
        e.preventDefault(); 

        // Safely pull values matching clean standard attributes
        const patientNameEl = document.getElementById("patientName");
        const emailEl = document.getElementById("email");
        const phoneEl = document.getElementById("phone");
        const doctorNameEl = document.getElementById("doctorName");
        const dateEl = document.getElementById("date");
        const timeEl = document.getElementById("time");
        const reasonEl = document.getElementById("reason");

        // Fail-safe protection check
        if (!patientNameEl || !emailEl || !phoneEl || !doctorNameEl || !dateEl || !timeEl) {
            console.error("Error: One or more matching input IDs are completely missing in your book.html markup structure!");
            alert("Frontend Setup Error: Missing required form structural components.");
            return;
        }

        const payload = {
            patientName: patientNameEl.value,
            email: emailEl.value,
            phone: phoneEl.value,
            doctorName: doctorNameEl.value,
            date: dateEl.value,
            time: timeEl.value,
            reason: reasonEl ? reasonEl.value : ""
        };

        const resetLoadingButton = showLoadingButton(appointmentForm);

        try {
            const response = await fetch('http://localhost:5000/api/appointments/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok) {
                showBookingSuccess();
                appointmentForm.reset();
            } else {
                alert(data.message || "Something went wrong processing your request.");
            }
        } catch (error) {
            console.error("Network Error:", error);
            alert("Could not reach the server on port 5000. Ensure your node backend process is actively running!");
        } finally {
            if (resetLoadingButton) resetLoadingButton();
        }
    });
}

/* ======================================
    Live Database User Registration Connection
====================================== */
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const nameEl = document.getElementById("regName");
        const emailEl = document.getElementById("regEmail");
        const passwordEl = document.getElementById("regPassword");

        if (!nameEl || !emailEl || !passwordEl) {
            console.error("Error: One or more matching input IDs are completely missing in your register.html markup structure!");
            return;
        }

        const payload = {
            name: nameEl.value,
            email: emailEl.value,
            password: passwordEl.value
        };

        const resetLoadingButton = showLoadingButton(registerForm);

        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.ok) {
                alert("Registration Successful! Redirecting to login...");
                window.location.href = "login.html";
            } else {
                alert(data.message || "Registration failed.");
            }
        } catch (error) {
            console.error("Network Error:", error);
            alert("Could not connect to the backend server.");
        } finally {
            if (resetLoadingButton) resetLoadingButton();
        }
    });
}