// Check if user is already logged in
if (localStorage.getItem('isLoggedIn') === 'true' && window.location.pathname.includes('login.html')) {
    window.location.href = 'index.html';
}

// Register form handler
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm').value;
        
        if (password !== confirmPassword) {
            alert('Passwords do not match');
            return;
        }
        
        if (password.length < 6) {
            alert('Password must be at least 6 characters');
            return;
        }
        
        // Store user data
        localStorage.setItem('userData', JSON.stringify({name, email, password}));
        alert('Registration successful! Please login.');
        window.location.href = 'login.html';
    });
}

// Login form handler
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value.trim();
        const password = document.getElementById('login-password').value;
        
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        
        if (userData.email === email && userData.password === password) {
            localStorage.setItem('isLoggedIn', 'true');
            window.location.href = 'index.html';
        } else {
            alert('Invalid email or password');
        }
    });
}