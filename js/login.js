// =====================================================
// MEDICARE HOSPITAL - LOGIN SYSTEM (WITH REMEMBER ME)
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.getElementById("loginForm");
    const usernameInput = document.getElementById("username");
    const passwordInput = document.getElementById("password");
    const rememberMeCheckbox = document.getElementById("rememberMe");

    // 1. Load remembered user on page load
    const savedUser = localStorage.getItem("rememberedUser");
    if (savedUser && usernameInput) {
        usernameInput.value = savedUser;
        if (rememberMeCheckbox) {
            rememberMeCheckbox.checked = true;
        }
    }

    if (loginForm) {
        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const username = usernameInput ? usernameInput.value.trim() : "";
            const password = passwordInput ? passwordInput.value : "";

            if (!username || !password) {
                showMessage("Please fill in both username and password.", "error");
                return;
            }

            let users = [];
            try {
                users = JSON.parse(localStorage.getItem("users")) || [];
            } catch (error) {
                console.error("Error loading users:", error);
                users = [];
            }

            // Find user matching username or email
            const user = users.find(function (account) {
                if (!account) return false;
                const accUsername = account.username || account.fullName || "";
                const accEmail = account.email || "";
                return (accUsername.toLowerCase() === username.toLowerCase() || accEmail.toLowerCase() === username.toLowerCase()) 
                    && account.password === password;
            });

            if (!user) {
                showMessage("Invalid username or password.", "error");
                return;
            }

            // 2. Process Remember Me state
            if (rememberMeCheckbox && rememberMeCheckbox.checked) {
                localStorage.setItem("rememberedUser", username);
            } else {
                localStorage.removeItem("rememberedUser");
            }

            // 3. Set active session
            localStorage.setItem("loggedInUser", JSON.stringify(user));

            showMessage("Login successful! Redirecting...", "success");

            setTimeout(function () {
                window.location.href = "patient.html"; // or dashboard.html
            }, 800);
        });
    }

    function showMessage(text, type) {
        const msgElem = document.getElementById("loginMessage") || document.getElementById("message");
        if (msgElem) {
            msgElem.textContent = text;
            msgElem.style.color = type === "success" ? "#22c55e" : "#ef4444";
        } else {
            alert(text);
        }
    }
});