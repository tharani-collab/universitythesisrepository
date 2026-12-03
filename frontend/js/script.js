console.log("Welcome to ThesisHub!");

const API_URL = "http://localhost:5000/api/auth";




const togglePassword = document.getElementById("togglePassword");

if (togglePassword) {
    togglePassword.addEventListener("click", function () {
        const password = document.getElementById("password");

        if (password.type === "password") {
            password.type = "text";
            togglePassword.textContent = "Hide";
        } else {
            password.type = "password";
            togglePassword.textContent = "Show";
        }
    });
}



const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;
        const message = document.getElementById("loginMessage");

        if (!email || !password) {
            message.textContent = "Please fill all fields.";
            message.style.color = "#f87171";
            return;
        }

        try {
            message.textContent = "Logging in...";
            message.style.color = "#f59e0b";

            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            // Save JWT token
            localStorage.setItem("token", data.token);

            // Save user information
            localStorage.setItem("user", JSON.stringify(data.user));

            message.textContent = "Login successful!";
            message.style.color = "#4ade80";

            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = "./dashboard.html";
            }, 1000);

        } catch (error) {
            message.textContent = error.message;
            message.style.color = "#f87171";
        }
    });
}




function setupPasswordToggle(buttonId, inputId) {
    const button = document.getElementById(buttonId);

    if (button) {
        button.addEventListener("click", function () {
            const input = document.getElementById(inputId);

            if (input.type === "password") {
                input.type = "text";
                button.textContent = "Hide";
            } else {
                input.type = "password";
                button.textContent = "Show";
            }
        });
    }
}

setupPasswordToggle("showRegisterPassword", "registerPassword");
setupPasswordToggle("showConfirmPassword", "confirmPassword");




const registerPassword = document.getElementById("registerPassword");

if (registerPassword) {
    registerPassword.addEventListener("input", function () {
        const password = registerPassword.value;

        const progress = document.getElementById("strengthProgress");
        const strengthText = document.getElementById("strengthText");

        let score = 0;

        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;

        const levels = [
            { width: "0%", text: "Password strength", color: "#ef4444" },
            { width: "25%", text: "Weak password", color: "#ef4444" },
            { width: "50%", text: "Fair password", color: "#f59e0b" },
            { width: "75%", text: "Good password", color: "#3b82f6" },
            { width: "100%", text: "Strong password", color: "#22c55e" }
        ];

        const level = levels[score];

        progress.style.width = level.width;
        progress.style.background = level.color;

        strengthText.textContent = level.text;
        strengthText.style.color = level.color;
    });
}



const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("registerEmail").value.trim();

        const registerNumber = document.getElementById("registerNumber").value.trim();
        const department = document.getElementById("department").value;
        const role = document.getElementById("userRole").value;

        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        const terms = document.getElementById("terms").checked;
        const message = document.getElementById("registerMessage");

        if (name.length < 3) {
            showMessage("Please enter a valid full name.", "red");
            return;
        }

        if (!email) {
            showMessage("Please enter your email.", "red");
            return;
        }

        if (registerNumber.length < 3) {
            showMessage("Please enter a valid register number.", "red");
            return;
        }

        if (!department || !role) {
            showMessage("Please select department and account type.", "red");
            return;
        }

        if (password.length < 8) {
            showMessage("Password must contain at least 8 characters.", "red");
            return;
        }

        if (password !== confirmPassword) {
            showMessage("Passwords do not match!", "red");
            return;
        }

        if (!terms) {
            showMessage("Please accept the Terms and Conditions.", "red");
            return;
        }

        try {
            showMessage("Creating account...", "green");

            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Registration failed");
            }

            showMessage(
                "Registration successful! Redirecting to login...",
                "green"
            );

            setTimeout(() => {
                window.location.href = "login.html";
            }, 1500);

        } catch (error) {
            showMessage(error.message, "red");
        }
    });
}




function showMessage(text, color) {
    const message = document.getElementById("registerMessage");

    message.textContent = text;
    message.style.color = color === "green" ? "#4ade80" : "#f87171";
}