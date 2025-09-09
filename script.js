// Add event listener to Gmail link
document.querySelector('a[href*="mailto"]').addEventListener('click', () => {
    alert('Email me at gowthamgowtham3745@gmail.com for cybersecurity collaborations!');
});

// Add event listener to GitHub link
document.querySelector('a[href*="github"]').addEventListener('click', () => {
    alert('Check out my GitHub profile for cybersecurity projects!');
});

// Simple password strength checker
function checkPasswordStrength(password) {
    let strength = 0;
    if (password.length > 8) strength++;
    if (/[a-z]/.test(password)) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[!@#$%^&*()_+\-=\]{};':"\\|,.<>?]/.test(password)) strength++;
    return strength;
}

                
const passwordInput = document.createElement('// Example usage
const passwordInput = document.createElement('input');
passwordInput.type = 'password';
passwordInput.placeholder = 'Enter password';
document.body.appendChild(passwordInput);

passwordInput.addEventListener('input', () => {
    const strength = checkPasswordStrength(passwordInput.value);
    console.log(`Password strength: ${strength}/5`);
});