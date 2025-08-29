document.getElementById('forgotPasswordForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    // Here you would call your backend API to send a password reset link
    // For this example, we'll just simulate a response
    const resultDiv = document.getElementById('result');
    resultDiv.innerText = `If an account exists for ${email}, a password reset link will be sent to your email address or mobile number`;
    // Clear form
    document.getElementById('forgotPasswordForm').reset();
});