var SignUpPage = /** @class */ (function () {
    function SignUpPage() {
        this.initializeEventListeners();
    }
    SignUpPage.prototype.initializeEventListeners = function () {
        var form = document.getElementById('signupForm');
        var loginLink = document.getElementById('loginLink');
        form.addEventListener('submit', this.handleSignUp.bind(this));
        loginLink.addEventListener('click', this.goToLogin.bind(this));
    };
    SignUpPage.prototype.handleSignUp = function (event) {
        var _this = this;
        event.preventDefault();
        var name = document.getElementById('name').value;
        var email = document.getElementById('email').value;
        var password = document.getElementById('password').value;
        var confirmPassword = document.getElementById('confirmPassword').value;
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        // Simulate signup process
        console.log('Signing up user:', { name: name, email: email });
        alert('Account created successfully! Redirecting to login...');
        // Redirect to login page
        setTimeout(function () {
            _this.goToLogin();
        }, 1000);
    };
    SignUpPage.prototype.goToLogin = function () {
        // In a real app, this would be router navigation
        console.log('Redirecting to login page');
        window.location.href = 'login.html';
    };
    return SignUpPage;
}());
// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
    new SignUpPage();
});
