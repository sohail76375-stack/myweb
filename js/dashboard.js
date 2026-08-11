// ==========================================================
// MEDICARE HOSPITAL - PATIENT DASHBOARD
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
    // Default fallback image (clean avatar SVG) if no image is uploaded/found
    const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23168cff'><path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-3.8-.85-5.05-2.2.03-1.67 3.33-2.58 5.05-2.58 1.71 0 5.02.91 5.05 2.58C15.8 19.15 14.03 20 12 20z'/></svg>";

    // 1. Session & Profile Data Check
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    const savedProfile = JSON.parse(localStorage.getItem("medicare_profile"));
    const savedProfileImage = localStorage.getItem("medicare_profile_image");

    // Determine Active Patient Name
    const currentName = (savedProfile && savedProfile.fullName) 
        || (loggedUser && (loggedUser.fullName || loggedUser.fullname || loggedUser.name)) 
        || "Sohail khan";

    // 2. Profile Image Handler with Error Fallback
    const profileImg = document.getElementById("profileImage");
    if (profileImg) {
        // If image fails to load from path, replace with SVG fallback
        profileImg.onerror = function() {
            this.src = defaultAvatar;
        };

        if (savedProfileImage) {
            profileImg.src = savedProfileImage;
        } else if (loggedUser && loggedUser.profileImage) {
            profileImg.src = loggedUser.profileImage;
        } else {
            profileImg.src = defaultAvatar;
        }
    }

    // 3. Set Patient Name
    const patientName = document.getElementById("patientName");
    if (patientName) {
        patientName.textContent = currentName;
    }

    const welcomeName = document.getElementById("welcomeName");
    if (welcomeName) {
        welcomeName.textContent = currentName;
    }

    // 4. Load Appointments Summary Table
    const appointmentTable = document.getElementById("appointmentTable");
    const appointmentCount = document.getElementById("appointmentCount");
    const appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    if (appointmentCount) {
        appointmentCount.textContent = appointments.length;
    }

    if (appointmentTable) {
        appointmentTable.innerHTML = "";

        if (appointments.length === 0) {
            appointmentTable.innerHTML = `<tr><td colspan="5" style="text-align: center; padding: 20px;">No appointments found.</td></tr>`;
        } else {
            appointments.forEach((appointment) => {
                appointmentTable.innerHTML += `
                    <tr>
                        <td>${appointment.date}</td>
                        <td>${appointment.time}</td>
                        <td>${appointment.doctor}</td>
                        <td>${appointment.department}</td>
                        <td><span class="status ${(appointment.status || '').toLowerCase()}">${appointment.status || 'Pending'}</span></td>
                    </tr>
                `;
            });
        }
    }

    // 5. Navigation Buttons
    const bookBtn = document.getElementById("bookBtn");
    if (bookBtn) {
        bookBtn.addEventListener("click", () => {
            window.location.href = "appointment.html";
        });
    }

    const profileBtn = document.getElementById("profileBtn");
    if (profileBtn) {
        profileBtn.addEventListener("click", () => {
            window.location.href = "profile.html";
        });
    }

    const reportBtn = document.getElementById("reportBtn");
    if (reportBtn) {
        reportBtn.addEventListener("click", () => {
            window.location.href = "reports.html";
        });
    }

    // 6. Logout
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            if (confirm("Do you want to logout?")) {
                localStorage.removeItem("loggedInUser");
                window.location.href = "login.html";
            }
        });
    }
});