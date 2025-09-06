var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var LandingPage = /** @class */ (function () {
    function LandingPage() {
        this.cart = [];
        this.products = [
            { id: 1, name: "Product 1", description: "Description 1", price: 29.99, category: "a" },
            { id: 2, name: "Product 2", description: "Description 2", price: 39.99, category: "b" },
            { id: 3, name: "Product 3", description: "Description 3", price: 19.99, category: "c" },
        ];
        this.initializeEventListeners();
        this.renderProducts();
        this.updateCartTotal();
    }
    LandingPage.prototype.initializeEventListeners = function () {
        var _this = this;
        var searchBox = document.getElementById("searchBox");
        var filterButtons = document.querySelectorAll(".filter-btn");
        var addProductBtn = document.getElementById("addProductBtn");
        var checkoutBtn = document.getElementById("checkoutBtn");
        searchBox.addEventListener("input", this.handleSearch.bind(this));
        filterButtons.forEach(function (btn) {
            return btn.addEventListener("click", _this.handleFilter.bind(_this));
        });
        addProductBtn.addEventListener("click", this.addProduct.bind(this));
        checkoutBtn.addEventListener("click", this.checkout.bind(this));
    };
    LandingPage.prototype.renderProducts = function () {
        var _this = this;
        var productGrid = document.getElementById("productGrid");
        productGrid.innerHTML = "";
        this.products.forEach(function (product) {
            var productCard = document.createElement("div");
            productCard.className = "product-card";
            productCard.innerHTML = "\n                <div class=\"product-image\">Image</div>\n                <div class=\"product-title\">".concat(product.name, "</div>\n                <div class=\"product-description\">").concat(product.description, "</div>\n                <div class=\"product-price\">$").concat(product.price.toFixed(2), "</div>\n                <button class=\"add-to-cart-btn\" data-id=\"").concat(product.id, "\">Add to Cart</button>\n            ");
            productCard
                .querySelector(".add-to-cart-btn")
                .addEventListener("click", function () { return _this.addToCart(product); });
            productGrid.appendChild(productCard);
        });
    };
    LandingPage.prototype.addToCart = function (product) {
        var existingItem = this.cart.find(function (item) { return item.id === product.id; });
        if (existingItem) {
            existingItem.quantity++;
        }
        else {
            this.cart.push(__assign(__assign({}, product), { quantity: 1 }));
        }
        this.updateCart();
    };
    LandingPage.prototype.updateCart = function () {
        var _this = this;
        var cartList = document.getElementById("cartList");
        cartList.innerHTML = "";
        this.cart.forEach(function (item) {
            var cartItem = document.createElement("li");
            cartItem.innerHTML = "\n                ".concat(item.name, " x").concat(item.quantity, "\n                <span class=\"remove-item\" data-id=\"").concat(item.id, "\">Remove</span>\n            ");
            cartItem
                .querySelector(".remove-item")
                .addEventListener("click", function () { return _this.removeFromCart(item.id); });
            cartList.appendChild(cartItem);
        });
        this.updateCartTotal();
    };
    LandingPage.prototype.removeFromCart = function (productId) {
        this.cart = this.cart.filter(function (item) { return item.id !== productId; });
        this.updateCart();
    };
    LandingPage.prototype.updateCartTotal = function () {
        var cartTotal = document.getElementById("cartTotal");
        var total = this.cart.reduce(function (sum, item) { return sum + item.price * item.quantity; }, 0);
        cartTotal.textContent = "Total: $".concat(total.toFixed(2));
    };
    LandingPage.prototype.handleSearch = function (event) {
        var searchTerm = event.target.value.toLowerCase();
        this.products = this.products.filter(function (product) {
            return product.name.toLowerCase().includes(searchTerm);
        });
        this.renderProducts();
    };
    LandingPage.prototype.handleFilter = function (event) {
        var filter = event.target.dataset.filter;
        console.log("Filter applied: ".concat(filter));
    };
    LandingPage.prototype.addProduct = function () {
        alert("Add product functionality not implemented yet.");
    };
    LandingPage.prototype.checkout = function () {
        alert("Checkout functionality not implemented yet.");
    };
    return LandingPage;
}());
document.addEventListener("DOMContentLoaded", function () {
    new LandingPage();
});
