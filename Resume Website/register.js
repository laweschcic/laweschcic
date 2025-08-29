document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Validate email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        alert('Invalid email format!');
        return;
    }

    // Validate password strength
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        alert('Password must be at least 8 characters long and contain at least one lowercase letter, one uppercase letter, one digit, and one special character!');
        return;
    }

    // Check if passwords match
    if (password !== confirmPassword) {
        alert('Your Passwords did not match! Please Try Again!');
        return;
    }

    // Registration logic
    const users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) {
        alert(' This Email is already exists!');
        return
    }
    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration Successfully!');
    window.location.href = 'index.html';
});