interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    category: string;
}

interface CartItem extends Product {
    category: string; // Ensure category is explicitly defined as string
    quantity: number;
}

class LandingPage {
    private cart: CartItem[] = [];
    private products: Product[] = [
        { id: 1, name: "Product 1", description: "Description 1", price: 29.99, category: "a" },
        { id: 2, name: "Product 2", description: "Description 2", price: 39.99, category: "b" },
        { id: 3, name: "Product 3", description: "Description 3", price: 19.99, category: "c" },
    ];

    constructor() {
        this.initializeEventListeners();
        this.renderProducts();
        this.updateCartTotal();
    }

    private initializeEventListeners(): void {
        const searchBox = document.getElementById("searchBox") as HTMLInputElement;
        const filterButtons = document.querySelectorAll(".filter-btn");
        const addProductBtn = document.getElementById("addProductBtn") as HTMLButtonElement;
        const checkoutBtn = document.getElementById("checkoutBtn") as HTMLButtonElement;

        searchBox.addEventListener("input", this.handleSearch.bind(this));
        filterButtons.forEach((btn) =>
            btn.addEventListener("click", this.handleFilter.bind(this))
        );
        addProductBtn.addEventListener("click", this.addProduct.bind(this));
        checkoutBtn.addEventListener("click", this.checkout.bind(this));
    }

    private renderProducts(): void {
        const productGrid = document.getElementById("productGrid")!;
        productGrid.innerHTML = "";

        this.products.forEach((product) => {
            const productCard = document.createElement("div");
            productCard.className = "product-card";
            productCard.innerHTML = `
                <div class="product-image">Image</div>
                <div class="product-title">${product.name}</div>
                <div class="product-description">${product.description}</div>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <button class="add-to-cart-btn" data-id="${product.id}">Add to Cart</button>
            `;
            productCard
                .querySelector(".add-to-cart-btn")!
                .addEventListener("click", () => this.addToCart(product));
            productGrid.appendChild(productCard);
        });
    }

    private addToCart(product: Product): void {
        const existingItem = this.cart.find((item) => item.id === product.id);
        if (existingItem) {
            existingItem.quantity++;
        } else {
            this.cart.push({ ...product, quantity: 1 });
        }
        this.updateCart();
    }

    private updateCart(): void {
        const cartList = document.getElementById("cartList")!;
        cartList.innerHTML = "";

        this.cart.forEach((item) => {
            const cartItem = document.createElement("li");
            cartItem.innerHTML = `
                ${item.name} x${item.quantity}
                <span class="remove-item" data-id="${item.id}">Remove</span>
            `;
            cartItem
                .querySelector(".remove-item")!
                .addEventListener("click", () => this.removeFromCart(item.id));
            cartList.appendChild(cartItem);
        });

        this.updateCartTotal();
    }

    private removeFromCart(productId: number): void {
        this.cart = this.cart.filter((item) => item.id !== productId);
        this.updateCart();
    }

    private updateCartTotal(): void {
        const cartTotal = document.getElementById("cartTotal")!;
        const total = this.cart.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0
        );
        cartTotal.textContent = `Total: $${total.toFixed(2)}`;
    }

    private handleSearch(event: Event): void {
        const searchTerm = (event.target as HTMLInputElement).value.toLowerCase();
        this.products = this.products.filter((product) =>
            product.name.toLowerCase().includes(searchTerm)
        );
        this.renderProducts();
    }

    private handleFilter(event: Event): void {
        const filter = (event.target as HTMLButtonElement).dataset.filter!;
        console.log(`Filter applied: ${filter}`);
    }

    private addProduct(): void {
        alert("Add product functionality not implemented yet.");
    }

    private checkout(): void {
        alert("Checkout functionality not implemented yet.");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new LandingPage();
});