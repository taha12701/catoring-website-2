const menuItems = [
    { id: 1, name: "Biryani Deluxe", desc: "Fragrant basmati rice with tender meat & aromatic spices", price: 550, emoji: "🍚" },
    { id: 2, name: "Karahi Chicken", desc: "Succulent chicken cooked in traditional wok with peppers", price: 650, emoji: "🍗" },
    { id: 3, name: "Nihari Beef", desc: "Slow-cooked premium beef with rich aromatic gravy", price: 750, emoji: "🥘" },
    { id: 4, name: "Tandoori Mix Grill", desc: "Assorted grilled meats prepared in traditional tandoor", price: 850, emoji: "🔥" },
    { id: 5, name: "Shami Kabab", desc: "Handcrafted minced meat kababs with special spices", price: 400, emoji: "🥙" },
    { id: 6, name: "Seekh Kabab", desc: "Spiced ground meat on skewers grilled to perfection", price: 480, emoji: "🍖" },
    { id: 7, name: "Haleem", desc: "Traditional slow-cooked meat and lentil delicacy", price: 600, emoji: "🍲" },
    { id: 8, name: "Dessert Platter", desc: "Assorted traditional sweets and mithai collection", price: 350, emoji: "🍰" }
];

let cart = [];

function initMenu() {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = menuItems.map(item => `
        <div class="menu-card">
            <div class="card-image">${item.emoji}</div>
            <div class="card-content">
                <div class="card-name">${item.name}</div>
                <div class="card-desc">${item.desc}</div>
                <div class="card-price">Rs. ${item.price}</div>
                <div class="qty-selector">
                    <button class="qty-btn" onclick="decreaseQty(${item.id})">−</button>
                    <input type="text" class="qty-input" id="qty-${item.id}" value="1" readonly>
                    <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function increaseQty(id) {
    const input = document.getElementById(`qty-${id}`);
    input.value = parseInt(input.value) + 1;
}

function decreaseQty(id) {
    const input = document.getElementById(`qty-${id}`);
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function addToCart(id) {
    const item = menuItems.find(i => i.id === id);
    const qty = parseInt(document.getElementById(`qty-${id}`).value);
    
    const existing = cart.find(c => c.id === id);
    if (existing) {
        existing.quantity += qty;
    } else {
        cart.push({ ...item, quantity: qty });
    }
    
    updateCart();
    document.getElementById(`qty-${id}`).value = 1;
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

function updateCart() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (count > 0) {
        badge.textContent = count;
        badge.style.display = 'flex';
    } else {
        badge.style.display = 'none';
    }
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="cart-empty">Your cart is currently empty</div>';
        cartSummary.style.display = 'none';
        return;
    }

    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-qty">Quantity: ${item.quantity} × Rs. ${item.price}</div>
            </div>
            <div class="cart-item-total">Rs. ${item.price * item.quantity}</div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const service = Math.round(subtotal * 0.05);
    const total = subtotal + service + 300;

    document.getElementById('subtotal').textContent = `Rs. ${subtotal}`;
    document.getElementById('service').textContent = `Rs. ${service}`;
    document.getElementById('totalPrice').textContent = `Rs. ${total}`;
    cartSummary.style.display = 'block';
}

function toggleCart() {
    const container = document.getElementById('cartContainer');
    container.style.display = container.style.display === 'none' ? 'block' : 'none';
    if (container.style.display === 'block') {
        container.scrollIntoView({ behavior: 'smooth' });
    }
}

function openScheduleModal() {
    document.getElementById('scheduleModal').style.display = 'block';
}

function closeScheduleModal() {
    document.getElementById('scheduleModal').style.display = 'none';
}

function submitSchedule(e) {
    e.preventDefault();
    
    const name = document.getElementById('scheduleName').value;
    const email = document.getElementById('scheduleEmail').value;
    const phone = document.getElementById('schedulePhone').value;
    const eventType = document.getElementById('eventType').value;
    const date = document.getElementById('scheduleDate').value;
    const guests = document.getElementById('scheduleGuests').value;
    const message = document.getElementById('scheduleMessage').value;

    const text = `Hello Iqbal Catering,\n\nI would like to schedule a meeting for my *${eventType}* event.\n\n*Event Details:*\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nEvent Date: ${date}\nGuest Count: ${guests}\nSpecial Requests: ${message || 'None'}\n\nPlease confirm availability and pricing.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/923001234567?text=${encoded}`, '_blank');
    
    closeScheduleModal();
    document.querySelector('#scheduleModal form').reset();
}

function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }

    showInvoice();
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const service = Math.round(subtotal * 0.05);
    const total = subtotal + service + 300;

    const items = cart.map(item => `${item.name} (x${item.quantity}) - Rs. ${item.price * item.quantity}`).join('\n');
    const text = `*ORDER FROM IQBAL CATERING*\n\n${items}\n\nDelivery Fee: Rs. 300\nService Charge (5%): Rs. ${service}\n\n*TOTAL: Rs. ${total}*\n\nPlease confirm order and delivery details.`;

    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/923001234567?text=${encoded}`, '_blank');
}

function showInvoice() {
    const invoiceId = '#ORD-' + Date.now().toString().slice(-6);
    const now = new Date().toLocaleString('en-PK');
    
    document.getElementById('invoiceId').textContent = invoiceId;
    document.getElementById('invoiceDateTime').textContent = now;

    const invoiceItems = cart.map(item => `
        <div class="invoice-item">
            <div class="invoice-item-name">${item.name}</div>
            <div class="invoice-item-qty">${item.quantity}</div>
            <div class="invoice-item-price">Rs. ${item.price * item.quantity}</div>
        </div>
    `).join('');

    document.getElementById('invoiceItems').innerHTML = invoiceItems;

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const service = Math.round(subtotal * 0.05);
    const total = subtotal + service + 300;

    document.getElementById('invoiceSubtotal').textContent = `Rs. ${subtotal}`;
    document.getElementById('invoiceService').textContent = `Rs. ${service}`;
    document.getElementById('invoiceTotal').textContent = `Rs. ${total}`;

    document.getElementById('invoiceModal').style.display = 'block';
}

function closeInvoiceModal() {
    document.getElementById('invoiceModal').style.display = 'none';
}

function openWhatsAppChat() {
    const text = `Hello! I would like to inquire about your catering services and menu options.`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/923001234567?text=${encoded}`, '_blank');
}

window.onclick = function(event) {
    const scheduleModal = document.getElementById('scheduleModal');
    const invoiceModal = document.getElementById('invoiceModal');
    
    if (event.target === scheduleModal) {
        scheduleModal.style.display = 'none';
    }
    if (event.target === invoiceModal) {
        invoiceModal.style.display = 'none';
    }
}

window.onload = function() {
    initMenu();
}
