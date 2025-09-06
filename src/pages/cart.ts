interface CartItem {
    id: number;
    name: string;
    description: string;
    price: number;
    quantity: number;
    image?: string;
    category?: string;
}

class CartPage {
    private cart: CartItem[] = [];
    private shippingCost: number = 5.99;
    private taxRate: number = 0.08;

    constructor() {
        this.loadCart();
        this.initializeEventListeners();
        this.renderCart();
        this.updateSummary();
    }

    private initializeEventListeners(): void {
        const backBtn = document.getElementById('backBtn') as HTMLButtonElement;
        const checkoutBtn = document.getElementById('checkoutBtn') as HTMLButtonElement;
        const continueShoppingBtn = document.getElementById('continueShoppingBtn') as HTMLButtonElement;
        const logo = document.getElementById('logo') as HTMLDivElement;

        backBtn?.addEventListener('click', () => this.goBack());
        checkoutBtn?.addEventListener('click', () => this.goToCheckout());
        continueShoppingBtn?.addEventListener('click', () => this.continueShopping());
        logo?.addEventListener('click', () => this.goToLanding());
    }

   private loadCart(): void {
    // Simulate loading cart from localStorage or API
    this.cart = [
        { id: 1, name: "Product Name 1", description: `Product Description`, price: 29.99, quantity: 2, category: "Category 1" },
        { id: 2, name: "Product Name 2", description: `Product Description`, price: 39.99, quantity: 1, category: "Category 2" },
        { id: 3, name: "Product Name 3", description: `Product Description`, price: 19.99, quantity: 3, category: "Category 3" }
    ];
}
    private renderCart(): void {
        const cartContainer = document.getElementById('cartItems') as HTMLDivElement;

        if (this.cart.length === 0) {
            cartContainer.innerHTML = `
                <div class="empty-cart">
                    <h3>Your cart is empty</h3>
                    <p>Add some products to get started!</p>
                </div>
            `;
            return;
        }

        cartContainer.innerHTML = this.cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="item-image">Product Image</div>
                <div class="item-details">
                    <h4>${item.name}</h4>
                    <p>${item.description.replace(/\n/g, '<br>')}</p>
                </div>
                <div class="quantity-controls">
                    <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                    <input type="number" class="qty-input" value="${item.quantity}" min="1" data-id="${item.id}">
                    <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                </div>
                <div class="item-price">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" data-action="remove" data-id="${item.id}">Remove</button>
            </div>
        `).join('');

        // Add event listeners for quantity controls and remove buttons
        cartContainer.querySelectorAll('.qty-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const target = event.target as HTMLButtonElement;
                const id = parseInt(target.dataset.id!);
                const action = target.dataset.action!;
                const item = this.cart.find(item => item.id === id);

                if (item) {
                    if (action === 'decrease' && item.quantity > 1) {
                        this.updateQuantity(id, item.quantity - 1);
                    } else if (action === 'increase') {
                        this.updateQuantity(id, item.quantity + 1);
                    }
                }
            });
        });

        cartContainer.querySelectorAll('.qty-input').forEach(input => {
            input.addEventListener('change', (event) => {
                const target = event.target as HTMLInputElement;
                const id = parseInt(target.dataset.id!);
                const newQuantity = parseInt(target.value);

                if (newQuantity > 0) {
                    this.updateQuantity(id, newQuantity);
                } else {
                    target.value = '1'; // Reset to 1 if invalid
                }
            });
        });

        cartContainer.querySelectorAll('.remove-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const id = parseInt((event.target as HTMLButtonElement).dataset.id!);
                this.removeItem(id);
            });
        });
    }

    public updateQuantity(id: number, newQuantity: number): void {
        if (newQuantity < 1) return;

        const item = this.cart.find(item => item.id === id);
        if (item) {
            item.quantity = newQuantity;
            this.renderCart();
            this.updateSummary();
        }
    }

    public removeItem(id: number): void {
        this.cart = this.cart.filter(item => item.id !== id);
        this.renderCart();
        this.updateSummary();
    }

    private updateSummary(): void {
        const subtotal = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * this.taxRate;
        const total = subtotal + this.shippingCost + tax;

        (document.getElementById('subtotal') as HTMLSpanElement).textContent = `$${subtotal.toFixed(2)}`;
        (document.getElementById('tax') as HTMLSpanElement).textContent = `$${tax.toFixed(2)}`;
        (document.getElementById('total') as HTMLSpanElement).textContent = `$${total.toFixed(2)}`;

        const checkoutBtn = document.getElementById('checkoutBtn') as HTMLButtonElement;
        if (checkoutBtn) {
            checkoutBtn.disabled = this.cart.length === 0;
        }
    }

    private goBack(): void {
        window.history.back();
    }

    private goToCheckout(): void {
        if (this.cart.length > 0) {
            window.location.href = './checkout.html';
        }
    }

    private continueShopping(): void {
        window.location.href = './landing.html';
    }

    private goToLanding(): void {
        window.location.href = './landing.html';
    }
}

// Initialize the page
let cartPage: CartPage;
document.addEventListener('DOMContentLoaded', () => {
    cartPage = new CartPage();
});