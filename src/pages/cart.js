var CartPage = /** @class */ (function () {
    function CartPage() {
        this.cart = [];
        this.shippingCost = 5.99;
        this.taxRate = 0.08;
        this.loadCart();
        this.initializeEventListeners();
        this.renderCart();
        this.updateSummary();
    }
    CartPage.prototype.initializeEventListeners = function () {
        var _this = this;
        var backBtn = document.getElementById('backBtn');
        var checkoutBtn = document.getElementById('checkoutBtn');
        var continueShoppingBtn = document.getElementById('continueShoppingBtn');
        var logo = document.getElementById('logo');
        backBtn === null || backBtn === void 0 ? void 0 : backBtn.addEventListener('click', function () { return _this.goBack(); });
        checkoutBtn === null || checkoutBtn === void 0 ? void 0 : checkoutBtn.addEventListener('click', function () { return _this.goToCheckout(); });
        continueShoppingBtn === null || continueShoppingBtn === void 0 ? void 0 : continueShoppingBtn.addEventListener('click', function () { return _this.continueShopping(); });
        logo === null || logo === void 0 ? void 0 : logo.addEventListener('click', function () { return _this.goToLanding(); });
    };
    CartPage.prototype.loadCart = function () {
        // Simulate loading cart from localStorage or API
        this.cart = [
            { id: 1, name: "Product Name 1", description: "Product Description", price: 29.99, quantity: 2, category: "Category 1" },
            { id: 2, name: "Product Name 2", description: "Product Description", price: 39.99, quantity: 1, category: "Category 2" },
            { id: 3, name: "Product Name 3", description: "Product Description", price: 19.99, quantity: 3, category: "Category 3" }
        ];
    };
    CartPage.prototype.renderCart = function () {
        var _this = this;
        var cartContainer = document.getElementById('cartItems');
        if (this.cart.length === 0) {
            cartContainer.innerHTML = "\n                <div class=\"empty-cart\">\n                    <h3>Your cart is empty</h3>\n                    <p>Add some products to get started!</p>\n                </div>\n            ";
            return;
        }
        cartContainer.innerHTML = this.cart.map(function (item) { return "\n            <div class=\"cart-item\" data-id=\"".concat(item.id, "\">\n                <div class=\"item-image\">Product Image</div>\n                <div class=\"item-details\">\n                    <h4>").concat(item.name, "</h4>\n                    <p>").concat(item.description.replace(/\n/g, '<br>'), "</p>\n                </div>\n                <div class=\"quantity-controls\">\n                    <button class=\"qty-btn\" data-action=\"decrease\" data-id=\"").concat(item.id, "\">-</button>\n                    <input type=\"number\" class=\"qty-input\" value=\"").concat(item.quantity, "\" min=\"1\" data-id=\"").concat(item.id, "\">\n                    <button class=\"qty-btn\" data-action=\"increase\" data-id=\"").concat(item.id, "\">+</button>\n                </div>\n                <div class=\"item-price\">$").concat((item.price * item.quantity).toFixed(2), "</div>\n                <button class=\"remove-btn\" data-action=\"remove\" data-id=\"").concat(item.id, "\">Remove</button>\n            </div>\n        "); }).join('');
        // Add event listeners for quantity controls and remove buttons
        cartContainer.querySelectorAll('.qty-btn').forEach(function (button) {
            button.addEventListener('click', function (event) {
                var target = event.target;
                var id = parseInt(target.dataset.id);
                var action = target.dataset.action;
                var item = _this.cart.find(function (item) { return item.id === id; });
                if (item) {
                    if (action === 'decrease' && item.quantity > 1) {
                        _this.updateQuantity(id, item.quantity - 1);
                    }
                    else if (action === 'increase') {
                        _this.updateQuantity(id, item.quantity + 1);
                    }
                }
            });
        });
        cartContainer.querySelectorAll('.qty-input').forEach(function (input) {
            input.addEventListener('change', function (event) {
                var target = event.target;
                var id = parseInt(target.dataset.id);
                var newQuantity = parseInt(target.value);
                if (newQuantity > 0) {
                    _this.updateQuantity(id, newQuantity);
                }
                else {
                    target.value = '1'; // Reset to 1 if invalid
                }
            });
        });
        cartContainer.querySelectorAll('.remove-btn').forEach(function (button) {
            button.addEventListener('click', function (event) {
                var id = parseInt(event.target.dataset.id);
                _this.removeItem(id);
            });
        });
    };
    CartPage.prototype.updateQuantity = function (id, newQuantity) {
        if (newQuantity < 1)
            return;
        var item = this.cart.find(function (item) { return item.id === id; });
        if (item) {
            item.quantity = newQuantity;
            this.renderCart();
            this.updateSummary();
        }
    };
    CartPage.prototype.removeItem = function (id) {
        this.cart = this.cart.filter(function (item) { return item.id !== id; });
        this.renderCart();
        this.updateSummary();
    };
    CartPage.prototype.updateSummary = function () {
        var subtotal = this.cart.reduce(function (sum, item) { return sum + (item.price * item.quantity); }, 0);
        var tax = subtotal * this.taxRate;
        var total = subtotal + this.shippingCost + tax;
        document.getElementById('subtotal').textContent = "$".concat(subtotal.toFixed(2));
        document.getElementById('tax').textContent = "$".concat(tax.toFixed(2));
        document.getElementById('total').textContent = "$".concat(total.toFixed(2));
        var checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.disabled = this.cart.length === 0;
        }
    };
    CartPage.prototype.goBack = function () {
        window.history.back();
    };
    CartPage.prototype.goToCheckout = function () {
        if (this.cart.length > 0) {
            window.location.href = './checkout.html';
        }
    };
    CartPage.prototype.continueShopping = function () {
        window.location.href = './landing.html';
    };
    CartPage.prototype.goToLanding = function () {
        window.location.href = './landing.html';
    };
    return CartPage;
}());
// Initialize the page
var cartPage;
document.addEventListener('DOMContentLoaded', function () {
    cartPage = new CartPage();
});
