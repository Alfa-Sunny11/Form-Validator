// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Get Element References ---
    const form = document.getElementById('validationForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirmPassword'); // Added

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const confirmPasswordError = document.getElementById('confirmPasswordError'); // Added

    // --- 2. Validation Functions ---

    function validateName() {
        const value = nameInput.value.trim();
        if (value === '') {
            showError(nameInput, nameError, 'Name is required.');
            return false;
        }
        hideError(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        // Simple regex for email validation
        const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

        if (value === '') {
            showError(emailInput, emailError, 'Email is required.');
            return false;
        }
        if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Please enter a valid email address.');
            return false;
        }
        hideError(emailInput, emailError);
        return true;
    }

    function validatePassword() {
        const value = passwordInput.value;
        if (value.length < 8) {
            showError(passwordInput, passwordError, 'Password must be at least 8 characters long.');
            return false;
        }
        hideError(passwordInput, passwordError);
        return true;
    }


    function validateConfirmPassword() {
        const value = confirmPasswordInput.value;
        const passwordValue = passwordInput.value;

        if (value === '') {
            showError(confirmPasswordInput, confirmPasswordError, 'Please confirm your password.');
            return false;
        }
        if (value !== passwordValue) {
            showError(confirmPasswordInput, confirmPasswordError, 'Passwords do not match.');
            return false;
        }
        hideError(confirmPasswordInput, confirmPasswordError);
        return true;
    }


    // --- 3. Helper Functions to Show/Hide Errors ---

    function showError(input, errorEl, message) {
        input.classList.add('error');
        errorEl.textContent = message;
        errorEl.classList.add('visible');
    }

    function hideError(input, errorEl) {
        input.classList.remove('error');
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
    }

    // --- 4. Event Listeners ---

    // Add 'input' event listeners for dynamic, real-time validation
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    
    // When typing in password, validate both password and confirm password
    passwordInput.addEventListener('input', () => {
        validatePassword();
        validateConfirmPassword(); // Re-check confirm password
    });

    // When typing in confirm password, only validate itself
    confirmPasswordInput.addEventListener('input', validateConfirmPassword);

    // Add 'submit' event listener to validate all fields before submission
    form.addEventListener('submit', (event) => {
        // Prevent the form from submitting by default
        event.preventDefault();

        // Run all validations
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        const isConfirmPasswordValid = validateConfirmPassword(); // Added check

        // Check if the entire form is valid
        if (isNameValid && isEmailValid && isPasswordValid && isConfirmPasswordValid) {
            // All fields are valid
            console.log('Form data:', {
                name: nameInput.value,
                email: emailInput.value,
                password: passwordInput.value
            });
            
            alert('Form submitted successfully!');
            
            // In a real application, you would submit the form here:
            // form.submit(); 
        } else {
            // Not all fields are valid
            console.log('Form validation failed.');
        }
    });
});