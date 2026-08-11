// =====================================================
// MEDICARE HOSPITAL - REGISTER SYSTEM (COMPLETE FIXED)
// =====================================================

document.addEventListener("DOMContentLoaded", function () {
    const registerForm = document.getElementById("registerForm");

    const fullname = document.getElementById("fullname") || document.getElementById("fullName") || document.getElementById("name");
    const email = document.getElementById("email");
    const username = document.getElementById("username");
    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");
    const profileImage = document.getElementById("profileImage");

    const registerBtn = document.getElementById("registerBtn");
    const message = document.getElementById("message");

    const togglePassword = document.getElementById("togglePassword");
    const toggleConfirmPassword = document.getElementById("toggleConfirmPassword");

    const strengthFill = document.getElementById("strengthFill") || document.getElementById("strengthBar");
    const strengthText = document.getElementById("strengthText");
    const matchText = document.getElementById("matchText");

    // Checklist elements
    const reqLength = document.getElementById("reqLength");
    const reqCapital = document.getElementById("reqCapital");
    const reqNumber = document.getElementById("reqNumber");
    const reqSymbol = document.getElementById("reqSymbol");

    // Toggle Password Visibility
    if (togglePassword && password) {
        togglePassword.addEventListener("click", function () {
            if (password.type === "password") {
                password.type = "text";
                togglePassword.textContent = "🙈";
            } else {
                password.type = "password";
                togglePassword.textContent = "👁";
            }
        });
    }

    if (toggleConfirmPassword && confirmPassword) {
        toggleConfirmPassword.addEventListener("click", function () {
            if (confirmPassword.type === "password") {
                confirmPassword.type = "text";
                toggleConfirmPassword.textContent = "🙈";
            } else {
                confirmPassword.type = "password";
                toggleConfirmPassword.textContent = "👁";
            }
        });
    }

    // Helper function to toggle requirement UI badges
    function toggleReq(element, isValid) {
        if (element) {
            if (isValid) {
                element.classList.add("valid");
            } else {
                element.classList.remove("valid");
            }
        }
    }

    // Live Password Strength & Rule Checker
    function evaluatePassword() {
        if (!password) return false;
        const val = password.value;

        // Strict Criteria Rules
        const hasLength = val.length >= 8;
        const hasCapital = /[A-Z]/.test(val);
        const hasNumber = /[0-9]/.test(val);
        const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(val);

        // Update Checklist UI elements
        toggleReq(reqLength, hasLength);
        toggleReq(reqCapital, hasCapital);
        toggleReq(reqNumber, hasNumber);
        toggleReq(reqSymbol, hasSymbol);

        const score = [hasLength, hasCapital, hasNumber, hasSymbol].filter(Boolean).length;

        // Visual Strength Indicator Update
        if (strengthFill && strengthText) {
            switch (score) {
                case 0:
                    strengthFill.className = "strength-fill strength-bar";
                    strengthFill.style.width = "0%";
                    strengthFill.style.backgroundColor = "transparent";
                    strengthFill.style.boxShadow = "none";
                    strengthText.textContent = "Password strength";
                    strengthText.style.color = "#7f8da5";
                    break;
                case 1:
                    strengthFill.className = "strength-fill strength-bar weak";
                    strengthFill.style.width = "25%";
                    strengthFill.style.backgroundColor = "#ef4444";
                    strengthFill.style.boxShadow = "0 0 8px #ef4444";
                    strengthText.textContent = "Weak";
                    strengthText.style.color = "#ef4444";
                    break;
                case 2:
                    strengthFill.className = "strength-fill strength-bar medium";
                    strengthFill.style.width = "50%";
                    strengthFill.style.backgroundColor = "#f59e0b";
                    strengthFill.style.boxShadow = "0 0 8px #f59e0b";
                    strengthText.textContent = "Medium";
                    strengthText.style.color = "#f59e0b";
                    break;
                case 3:
                    strengthFill.className = "strength-fill strength-bar good";
                    strengthFill.style.width = "75%";
                    strengthFill.style.backgroundColor = "#168cff";
                    strengthFill.style.boxShadow = "0 0 8px #168cff";
                    strengthText.textContent = "Good";
                    strengthText.style.color = "#168cff";
                    break;
                case 4:
                    strengthFill.className = "strength-fill strength-bar strong";
                    strengthFill.style.width = "100%";
                    strengthFill.style.backgroundColor = "#22c55e";
                    strengthFill.style.boxShadow = "0 0 10px #22c55e";
                    strengthText.textContent = "Strong";
                    strengthText.style.color = "#22c55e";
                    break;
            }
        }

        checkMatch();
        return score === 4;
    }

    // Check if Confirm Password matches
    function checkMatch() {
        if (!confirmPassword || !matchText) return false;

        if (!confirmPassword.value) {
            matchText.textContent = "";
            return false;
        }

        if (password && password.value === confirmPassword.value) {
            matchText.textContent = "Passwords match!";
            matchText.className = "match-text valid";
            return true;
        } else {
            matchText.textContent = "Passwords do not match!";
            matchText.className = "match-text invalid";
            return false;
        }
    }

    // Attach Live Input Listeners
    if (password) {
        password.addEventListener("input", evaluatePassword);
    }
    if (confirmPassword) {
        confirmPassword.addEventListener("input", checkMatch);
    }

    // Helper function to safely display message
    function showMessage(msgText, isError = true) {
        if (message) {
            message.style.color = isError ? "#ef4444" : "#22c55e";
            message.textContent = msgText;
        } else {
            alert(msgText);
        }
    }

    // Main Registration Handler
    function handleRegistration(event) {
        if (event) {
            event.preventDefault(); // Prevent standard form post back/reload
        }

        const full = fullname ? fullname.value.trim() : "";
        const mail = email ? email.value.trim().toLowerCase() : "";
        const user = username ? username.value.trim() : "";
        const pass = password ? password.value : "";
        const confirm = confirmPassword ? confirmPassword.value : "";

        // Field presence check
        if (!full || !mail || !user || !pass || (confirmPassword && !confirm)) {
            showMessage("Please fill in all required fields.");
            return;
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(mail)) {
            showMessage("Invalid email address.");
            return;
        }

        // Password strength validation
        if (!evaluatePassword()) {
            showMessage("Password must include a Capital letter, Number, Symbol, & 8+ chars.");
            return;
        }

        // Password match check
        if (confirmPassword && pass !== confirm) {
            showMessage("Passwords do not match.");
            return;
        }

        // Read stored users from LocalStorage safely
        let users = [];
        try {
            const stored = localStorage.getItem("users");
            users = stored ? JSON.parse(stored) : [];
            if (!Array.isArray(users)) users = [];
        } catch (err) {
            console.error("Failed to parse users array from localstorage:", err);
            users = [];
        }

        // Duplicate username or email check
        const isDuplicate = users.some(u => 
            (u.username && u.username.toLowerCase() === user.toLowerCase()) || 
            (u.email && u.email.toLowerCase() === mail)
        );

        if (isDuplicate) {
            showMessage("Username or Email is already registered.");
            return;
        }

        // Visual loading state
        if (registerBtn) {
            registerBtn.classList.add("loading");
            const btnSpan = registerBtn.querySelector("span:first-child");
            if (btnSpan) {
                btnSpan.textContent = "Creating Account...";
            } else {
                registerBtn.textContent = "Creating Account...";
            }
        }

        // Function to create user & save
        const saveAndComplete = function (imageData = "") {
            const newUser = {
                id: Date.now(),
                fullName: full,
                email: mail,
                username: user,
                password: pass,
                profileImage: imageData
            };

            users.push(newUser);
            localStorage.setItem("users", JSON.stringify(users));

            // Set active session for auto-login
            localStorage.setItem("loggedInUser", JSON.stringify(newUser));

            if (registerBtn) {
                registerBtn.classList.remove("loading");
                const btnSpan = registerBtn.querySelector("span:first-child");
                if (btnSpan) {
                    btnSpan.textContent = "Create Account";
                } else {
                    registerBtn.textContent = "Create Account";
                }
            }

            showMessage("Registration Successful!", false);

            // Redirect to dashboard or login
            setTimeout(function () {
                window.location.href = "login.html";
            }, 1000);
        };

        // Handle Profile Image Upload via Base64 if selected
        if (profileImage && profileImage.files && profileImage.files.length > 0) {
            const reader = new FileReader();
            reader.onload = function () {
                saveAndComplete(reader.result);
            };
            reader.onerror = function () {
                saveAndComplete("");
            };
            reader.readAsDataURL(profileImage.files[0]);
        } else {
            saveAndComplete("");
        }
    }

    // Attach submit event listener to form
    if (registerForm) {
        registerForm.addEventListener("submit", handleRegistration);
    }
});