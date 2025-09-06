document.addEventListener('DOMContentLoaded', () => {
    const backBtn = document.getElementById('backBtn');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const orderItemsContainer = document.getElementById('orderItems');

    // Simulate loading order items
    const orderItems = [
        { name: "Product 1", details: "Category 1", price: 29.99 },
        { name: "Product 2", details: "Category 2", price: 39.99 },
        { name: "Product 3", details: "Category 3", price: 19.99 },
    ];

    // Render order items
    if (orderItemsContainer) {
        orderItemsContainer.innerHTML = orderItems.map(item => `
            <div class="order-item">
                <div class="item-info">
                    <div class="item-name">${item.name}</div>
                    <div class="item-details">${item.details}</div>
                </div>
                <div class="item-price">$${item.price.toFixed(2)}</div>
            </div>
        `).join('');
    }

    // Handle back button click
    if (backBtn) {
        backBtn.addEventListener('click', () => {
            window.location.href = 'cart.html';
        });
    }

    // Handle place order button click
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', () => {
            alert('Order placed successfully!');
        });
    }
});