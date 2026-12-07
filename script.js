const menuToggle = document.querySelector('#menu-toggle');
const navList = document.querySelector('#nav-list');

if (menuToggle && navList) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navList.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', isOpen);
        menuToggle.querySelector('.hamburger-icon').textContent = isOpen ? '✕' : '☰';
    });
}

const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    const nameInput = document.querySelector('#user-name');
    const emailInput = document.querySelector('#user-email');
    const messageInput = document.querySelector('#user-message');

    const showError = (inputElement, message) => {
        const formGroup = inputElement.closest('.form-group');
        formGroup.classList.add('is-invalid');
        inputElement.setAttribute('aria-invalid', 'true');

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

    [nameInput, emailInput, messageInput].forEach(input => {
        if (input) {
            input.addEventListener('input', () => clearError(input));
        }
    });

    contactForm.addEventListener('submit', (e) => {
        let isValid = true;

        if (!nameInput.value.trim()) {
            showError(nameInput, 'Please enter your full name.');
            isValid = false;
        } else {
            clearError(nameInput);
        }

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

        if (!messageInput.value.trim()) {
            showError(messageInput, 'Please enter your message.');
            isValid = false;
        } else {
            clearError(messageInput);
        }

        if (!isValid) {
            e.preventDefault();
        }
    });
}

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
