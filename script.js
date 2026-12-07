// DOM Interaction: Mobile Nav Toggle
const menuToggle = document.querySelector('#menu-toggle');
const navList = document.querySelector('#nav-list');

if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navList.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', isOpen);
        menuToggle.querySelector('.hamburger-icon').textContent = isOpen ? '✕' : '☰';
    });
}

// Form Validation for .contact-form
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const nameInput = document.querySelector('#user-name');
    const emailInput = document.querySelector('#user-email');
    const messageInput = document.querySelector('#user-message');

    // Helper function to display accessibility-compliant errors in the DOM
    const showError = (inputElement, message) => {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.add('is-invalid');
        inputElement.setAttribute('aria-invalid', 'true');

        // Check if error message element already exists
        let errorSpan = formGroup.querySelector('.error-message');
        if (!errorSpan) {
            errorSpan = document.createElement('span');
            errorSpan.className = 'error-message';
            errorSpan.setAttribute('role', 'alert');
            errorSpan.id = `${inputElement.id}-error-msg`;
            formGroup.appendChild(errorSpan);
        }

        errorSpan.innerHTML = `<span class="error-icon" aria-hidden="true">⚠️</span> ${message}`;
        inputElement.setAttribute('aria-describedby', errorSpan.id);
    };

    // Helper function to clear error state when user corrects field
    const clearError = (inputElement) => {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.remove('is-invalid');
        inputElement.removeAttribute('aria-invalid');
        
        const errorSpan = formGroup.querySelector('.error-message');
        if (errorSpan) {
            errorSpan.remove();
        }
        inputElement.removeAttribute('aria-describedby');
    };

    // Live listener to clear errors on user input
    [nameInput, emailInput, messageInput].forEach(input => {
        if (input) {
            input.addEventListener('input', () => clearError(input));
        }
    });

    // Form submit listener
    contactForm.addEventListener('submit', (e) => {
        let isValid = true;

        // Validate Name
        if (!nameInput.value.trim()) {
            showError(nameInput, 'Please enter your full name.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

        // Validate Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            showError(emailInput, 'Please enter your email address.');
            isValid = false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            showError(emailInput, 'Please enter a valid email address (e.g., name@example.com).');
            isValid = false;
        } else {
            clearError(emailInput);
        }

        // Validate Message
        if (!messageInput.value.trim()) {
            showError(messageInput, 'Please enter your message.');
            isValid = false;
        } else {
            clearError(messageInput);
        }

        // Prevent submission if invalid
        if (!isValid) {
            e.preventDefault();
        }
    });
}

// API Fetch: Public GitHub Profile Data
const fetchGitHubStats = async () => {
    const container = document.querySelector('#github-card');
    if (!container) return;

    const username = 'sbdiva11'; // Your GitHub handle from project notes

    try {
        const response = await fetch(`https://api.github.com/users/${username}`);
        
        if (!response.ok) {
            throw new Error(`GitHub API HTTP Error: status ${response.status}`);
        }

        const data = await response.json();

        // Render profile card in DOM
        container.innerHTML = `
            <h3>${data.name || username}'s GitHub Profile</h3>
            <p>${data.bio || 'Information Technology & Computer Forensics Student'}</p>
            <ul class="project-highlights">
                <li><strong>Public Repositories:</strong> ${data.public_repos}</li>
                <li><strong>Followers:</strong> ${data.followers}</li>
                <li><a href="${data.html_url}" target="_blank" rel="noopener noreferrer">View GitHub Profile</a></li>
            </ul>
        `;
    } catch (error) {
        console.error('Fetch error:', error);
        container.innerHTML = `
            <p class="error-message" role="alert">
                <span class="error-icon" aria-hidden="true">⚠️</span> Unable to load live GitHub statistics at this time.
            </p>
        `;
    }
};
