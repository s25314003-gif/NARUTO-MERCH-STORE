/**
 * CONTACT PAGE JAVASCRIPT
 * Handles contact form submission and validation
 */

document.addEventListener('DOMContentLoaded', function() {
    initializeContactForm();
});

// Contact Form Functionality
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Validate form
        if (!name || !email || !subject || !message) {
            showError('Please fill in all fields!');
            return;
        }
        
        // Validate email
        if (!isValidEmail(email)) {
            showError('Please enter a valid email address!');
            return;
        }
        
        // Simulate form submission
        submitForm(name, email, subject, message);
    });
}

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Form submission
function submitForm(name, email, subject, message) {
    // Hide form
    const form = document.getElementById('contactForm');
    form.style.transition = 'opacity 0.5s ease-out';
    form.style.opacity = '0';
    
    setTimeout(() => {
        form.style.display = 'none';
        
        // Show success message
        const successMessage = document.getElementById('formSuccess');
        successMessage.classList.remove('hidden');
        successMessage.style.animation = 'fadeInScale 0.5s ease-out';
        
        // Log form data (in real app, this would be sent to server)
        console.log('Form submitted:', { name, email, subject, message });
        
        // Reset form after 5 seconds
        setTimeout(() => {
            form.style.display = 'block';
            form.style.opacity = '1';
            form.reset();
            successMessage.classList.add('hidden');
        }, 5000);
    }, 500);
}

// Show error notification
function showError(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #dc3545, #c82333);
        color: white;
        padding: 1rem 2rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideInRight 0.5s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.5s ease-out';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInScale {
        from {
            opacity: 0;
            transform: scale(0.8);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);