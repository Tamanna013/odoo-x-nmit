class LoginPage {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners(): void {
        const form = document.getElementById('loginForm') as HTMLFormElement;
        const signupLink = document.getElementById('signupLink') as HTMLAnchorElement;
        const forgotPassword = document.getElementById('forgotPassword') as HTMLAnchorElement;

        form.addEventListener('submit', this.handleLogin.bind(this));
        signupLink.addEventListener('click', this.goToSignup.bind(this));
        forgotPassword.addEventListener('click', this.handleForgotPassword.bind(this));
    }

    handleLogin(event: Event): void {
        event.preventDefault();

        const email = (document.getElementById('email') as HTMLInputElement).value;
        const password = (document.getElementById('password') as HTMLInputElement).value;

        // Simulate login validation
        if (email && password) {
            console.log('Logging in user:', email);
            alert('Login successful! Redirecting to landing page...');

            // Redirect to landing page
            setTimeout(() => {
                this.goToLandingPage();
            }, 1000);
        } else {
            alert('Please fill in all fields');
        }
    }

    goToSignup(event: Event): void {
        event.preventDefault();
        console.log('Redirecting to signup page');
        window.location.href = 'signup.html';
    }

    handleForgotPassword(event: Event): void {
        event.preventDefault();
        alert('Password reset link would be sent to your email');
    }

    goToLandingPage(): void {
        console.log('Redirecting to landing page');
        window.location.href = 'landing.html';
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    new LoginPage();
});