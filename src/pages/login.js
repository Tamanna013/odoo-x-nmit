var LoginPage = /** @class */ (function () {
    function LoginPage() {
        this.initializeEventListeners();
    }
    LoginPage.prototype.initializeEventListeners = function () {
        var form = document.getElementById('loginForm');
        var signupLink = document.getElementById('signupLink');
        var forgotPassword = document.getElementById('forgotPassword');
        form.addEventListener('submit', this.handleLogin.bind(this));
        signupLink.addEventListener('click', this.goToSignup.bind(this));
        forgotPassword.addEventListener('click', this.handleForgotPassword.bind(this));
    };
    LoginPage.prototype.handleLogin = function (event) {
        var _this = this;
        event.preventDefault();
        var email = document.getElementById('email').value;
        var password = document.getElementById('password').value;
        // Simulate login validation
        if (email && password) {
            console.log('Logging in user:', email);
            alert('Login successful! Redirecting to landing page...');
            // Redirect to landing page
            setTimeout(function () {
                _this.goToLandingPage();
            }, 1000);
        }
        else {
            alert('Please fill in all fields');
        }
    };
    LoginPage.prototype.goToSignup = function (event) {
        event.preventDefault();
        console.log('Redirecting to signup page');
        window.location.href = 'signup.html';
    };
    LoginPage.prototype.handleForgotPassword = function (event) {
        event.preventDefault();
        alert('Password reset link would be sent to your email');
    };
    LoginPage.prototype.goToLandingPage = function () {
        console.log('Redirecting to landing page');
        window.location.href = 'landing.html';
    };
    return LoginPage;
}());
// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
    new LoginPage();
});
