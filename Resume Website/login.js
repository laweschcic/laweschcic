document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Validate email format
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        alert('Invalid email format!');
        return;
    }

    // Validate password
    if (password.length < 8) {
        alert('Password must be at least 8 characters long!');
        return;
    }

    // Login logic
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        alert('Login Successfully!');
        localStorage.setItem('loggedInUser', JSON.stringify(user));
        window.location.href = 'resume.html';
    } else {
        alert('Invalid Email or Password! this Account not Registered!');
    }
});

document.getElementById('togglePassword').addEventListener('click', function () {
    const passwordInput = document.getElementById('password');
    const type = passwordInput.type === 'password' ? 'text' : 'password';
    passwordInput.type = type;
    // Optionally, you can toggle the SVG icon here for "eye" and "eye-off"
});