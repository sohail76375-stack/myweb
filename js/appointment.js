// ==========================================
// MEDICARE HOSPITAL - APPOINTMENT.JS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("appointmentForm");
    if (!form) return;

    const patientName = document.getElementById("patientName");
    const email = document.getElementById("email");
    const phone = document.getElementById("phone");
    const department = document.getElementById("department");
    const doctor = document.getElementById("doctor");
    const date = document.getElementById("date");
    const time = document.getElementById("time");
    const reason = document.getElementById("reason");
    const message = document.getElementById("message");

    // Restrict past dates
    const today = new Date().toISOString().split("T")[0];
    if (date) date.min = today;

    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const appointment = {
            id: Date.now(),
            patientName: patientName ? patientName.value.trim() : "",
            email: email ? email.value.trim() : "",
            phone: phone ? phone.value.trim() : "",
            department: department ? department.value : "",
            doctor: doctor ? doctor.value : "",
            date: date ? date.value : "",
            time: time ? time.value : "",
            reason: reason ? reason.value.trim() : "",
            status: "Pending",
            createdAt: new Date().toLocaleString()
        };

        // Input Check
        if (
            !appointment.patientName ||
            !appointment.email ||
            !appointment.phone ||
            !appointment.department ||
            !appointment.doctor ||
            !appointment.date ||
            !appointment.time ||
            !appointment.reason
        ) {
            if (message) {
                message.style.color = "#ef4444";
                message.textContent = "Please fill all fields.";
            }
            return;
        }

        // Save Appointment
        const appointments = JSON.parse(localStorage.getItem("appointments")) || [];
        appointments.push(appointment);
        localStorage.setItem("appointments", JSON.stringify(appointments));

        if (message) {
            message.style.color = "#22c55e";
            message.textContent = "✅ Appointment booked successfully!";
        }

        form.reset();
        if (date) date.min = today;

        setTimeout(function () {
            window.location.href = "patient/dashboard.html";
        }, 1500);
    });
});