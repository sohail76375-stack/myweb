/* MediCare shared sidebar fixer */
document.addEventListener('DOMContentLoaded', function () {
    // Keep only the first sidebar. This removes any old/duplicate sidebar
    // that may still exist in a page from an earlier version.
    const sidebars = document.querySelectorAll('.sidebar');
    sidebars.forEach(function (sidebar, index) {
        if (index > 0) sidebar.remove();
    });

    const page = (location.pathname.split('/').pop() || 'dashboard.html')
        .replace('.html', '')
        .toLowerCase();

    document.querySelectorAll('.navigation li[data-page]').forEach(function (item) {
        item.classList.toggle('active', item.dataset.page.toLowerCase() === page);
    });

    const logout = document.getElementById('logoutBtn');
    if (logout) {
        logout.addEventListener('click', function () {
            // Keep existing logout behavior if patient.js supplies it.
            if (typeof window.logout === 'function') {
                window.logout();
            } else {
                location.href = 'login.html';
            }
        });
    }
});
