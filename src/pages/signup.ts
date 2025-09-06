class SignUpPage {
    constructor() {
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        const form = document.getElementById('signupForm') as HTMLFormElement;
        const loginLink = document.getElementById('loginLink') as HTMLAnchorElement;

        form.addEventListener('submit', this.handleSignUp.bind(this));
        loginLink.addEventListener('click', this.goToLogin.bind(this));
    }

    handleSignUp(event: Event): void {
        event.preventDefault();

        const name = (document.getElementById('name') as HTMLInputElement).value;
        const email = (document.getElementById('email') as HTMLInputElement).value;
        const password = (document.getElementById('password') as HTMLInputElement).value;
        const confirmPassword = (document.getElementById('confirmPassword') as HTMLInputElement).value;

        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        // Simulate signup process
        console.log('Signing up user:', { name, email });
        alert('Account created successfully! Redirecting to login...');

        // Redirect to login page
        setTimeout(() => {
            this.goToLogin();
        }, 1000);
    }

    goToLogin(): void {
        // In a real app, this would be router navigation
        console.log('Redirecting to login page');
        window.location.href = 'login.html';
    }
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    new SignUpPage();
});