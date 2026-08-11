// js/patient.js

document.addEventListener('DOMContentLoaded', () => {
    const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23168cff'><path d='M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 4c1.93 0 3.5 1.57 3.5 3.5S13.93 13 12 13s-3.5-1.57-3.5-3.5S10.07 6 12 6zm0 14c-2.03 0-3.8-.85-5.05-2.2.03-1.67 3.33-2.58 5.05-2.58 1.71 0 5.02.91 5.05 2.58C15.8 19.15 14.03 20 12 20z'/></svg>";

    const profileForm = document.getElementById('profileForm');
    const saveBtn = document.getElementById('saveProfileBtn');
    const profileImageInput = document.getElementById('profileImage');
    const profilePreview = document.getElementById('profilePreview');

    const fullNameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const phoneInput = document.getElementById('phone');
    const dobInput = document.getElementById('dob');
    const genderInput = document.getElementById('gender');
    const bloodInput = document.getElementById('blood');
    const addressInput = document.getElementById('address');

    if (profilePreview) {
        profilePreview.onerror = function() {
            this.src = defaultAvatar;
        };
    }

    // 1. Get currently logged-in user session
    function getActiveUser() {
        try {
            return JSON.parse(localStorage.getItem('loggedInUser')) || JSON.parse(localStorage.getItem('currentUser')) || null;
        } catch (e) {
            return null;
        }
    }

    // Load active profile data on start
    loadProfileData();

    // 2. Save profile data tied dynamically to active user
    function saveProfileData(e) {
        if (e) e.preventDefault();

        let currentUser = getActiveUser();
        if (!currentUser) {
            alert('No active session found. Please log in.');
            window.location.href = 'login.html';
            return;
        }

        const updatedProfile = {
            fullName: fullNameInput ? fullNameInput.value.trim() : (currentUser.fullName || currentUser.username || ''),
            username: currentUser.username || '', // Explicitly keep username intact
            email: emailInput ? emailInput.value.trim() : (currentUser.email || ''),
            phone: phoneInput ? phoneInput.value.trim() : '',
            dob: dobInput ? dobInput.value : '',
            gender: genderInput ? genderInput.value : '',
            blood: bloodInput ? bloodInput.value : '',
            address: addressInput ? addressInput.value.trim() : ''
        };

        try {
            // Update active session object
            currentUser = { ...currentUser, ...updatedProfile };
            localStorage.setItem('loggedInUser', JSON.stringify(currentUser));

            // Update user inside global registered users list
            let users = JSON.parse(localStorage.getItem('users')) || [];
            users = users.map(u => {
                if ((u.username && u.username === currentUser.username) || (u.id && u.id === currentUser.id)) {
                    return { ...u, ...currentUser };
                }
                return u;
            });
            localStorage.setItem('users', JSON.stringify(users));

            alert('Profile saved successfully!');
        } catch (error) {
            console.error('Failed to save profile data:', error);
            alert('Storage full. Could not save profile information.');
        }
    }

    if (profileForm) {
        profileForm.addEventListener('submit', saveProfileData);
    }
    if (saveBtn) {
        saveBtn.addEventListener('click', saveProfileData);
    }

    // 3. Helper Function: Compress Image using Canvas and attach to active user
    function compressAndSaveImage(file, maxWidth = 300, maxHeight = 300, quality = 0.7) {
        const reader = new FileReader();
        reader.readAsDataURL(file);

        reader.onload = function (event) {
            const img = new Image();
            img.src = event.target.result;

            img.onload = function () {
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // Scale image down while keeping aspect ratio
                if (width > height) {
                    if (width > maxWidth) {
                        height = Math.round((height * maxWidth) / width);
                        width = maxWidth;
                    }
                } else {
                    if (height > maxHeight) {
                        width = Math.round((width * maxHeight) / height);
                        height = maxHeight;
                    }
                }

                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Convert canvas image to compressed string
                const compressedBase64 = canvas.toDataURL('image/jpeg', quality);

                // Update Preview UI
                if (profilePreview) {
                    profilePreview.src = compressedBase64;
                }

                // Save image directly to active user session
                let currentUser = getActiveUser();
                if (currentUser) {
                    currentUser.profileImage = compressedBase64;
                    localStorage.setItem('loggedInUser', JSON.stringify(currentUser));

                    // Update user in global list
                    let users = JSON.parse(localStorage.getItem('users')) || [];
                    users = users.map(u => {
                        if ((u.username && u.username === currentUser.username) || (u.id && u.id === currentUser.id)) {
                            return { ...u, profileImage: compressedBase64 };
                        }
                        return u;
                    });
                    localStorage.setItem('users', JSON.stringify(users));
                }
            };
        };
    }

    // Image Input Listener
    if (profileImageInput) {
        profileImageInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                compressAndSaveImage(file);
            }
        });
    }

    // 4. Load Profile Data for currently logged-in user
    function loadProfileData() {
        const currentUser = getActiveUser();

        if (!currentUser) {
            if (profilePreview) profilePreview.src = defaultAvatar;
            return;
        }

        // Display user's profile image or avatar fallback
        if (currentUser.profileImage && profilePreview) {
            profilePreview.src = currentUser.profileImage;
        } else if (profilePreview) {
            profilePreview.src = defaultAvatar;
        }

        // Fill inputs with logged-in user's data (Username prioritized over Email)
        if (fullNameInput) {
            fullNameInput.value = currentUser.fullName || currentUser.username || '';
        }
        if (emailInput) {
            emailInput.value = currentUser.email || '';
        }
        if (phoneInput) phoneInput.value = currentUser.phone || '';
        if (dobInput) dobInput.value = currentUser.dob || '';
        if (genderInput) genderInput.value = currentUser.gender || '';
        if (bloodInput) bloodInput.value = currentUser.blood || '';
        if (addressInput) addressInput.value = currentUser.address || '';
    }
});