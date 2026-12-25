
// =========================
// CART SETTINGS
// =========================

// غيّر الرقم لرقم واتساب المحل
// اكتب الرقم بصيغة دولية بدون علامة +
const WHATSAPP_NUMBER = "201000000000";


// =========================
// GET CART FROM LOCAL STORAGE
// =========================

let cart = JSON.parse(localStorage.getItem("farakCart")) || [];


// =========================
// SAVE CART
// =========================

function saveCart() {
    localStorage.setItem("farakCart", JSON.stringify(cart));
}


// =========================
// ADD PRODUCT TO CART
// =========================

const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(button => {

    button.addEventListener("click", function () {

        const id = this.dataset.id;
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existingProduct = cart.find(item => item.id === id);

        if (existingProduct) {
            existingProduct.quantity += 1;
        } else {
            cart.push({
                id: id,
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();
        renderCart();
        updateCartCount();

        alert("تمت إضافة المنتج للسلة بنجاح!");

    });

});


// =========================
// UPDATE CART COUNT
// =========================

function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

}


// =========================
// DISPLAY CART PRODUCTS
// =========================

function renderCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    // لو الصفحة مش صفحة المنتجات
    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>السلة فارغة حاليًا.</p>";
        cartTotal.textContent = "0";

        return;
    }

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>
                    ${item.price} جنيه × ${item.quantity}
                    = ${itemTotal} جنيه
                </p>
            </div>

            <button
                class="remove-item"
                data-index="${index}">
                حذف
            </button>
        `;

        cartItems.appendChild(itemElement);

    });

    cartTotal.textContent = total;

    // أزرار حذف المنتجات
    document.querySelectorAll(".remove-item").forEach(button => {

        button.addEventListener("click", function () {

            const index = Number(this.dataset.index);

            cart.splice(index, 1);

            saveCart();
            renderCart();
            updateCartCount();

        });

    });

}


// =========================
// CLEAR CART
// =========================

const clearCartButton = document.getElementById("clear-cart");

if (clearCartButton) {

    clearCartButton.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("السلة فارغة بالفعل.");
            return;
        }

        const confirmClear = confirm("هل أنت متأكد من إفراغ السلة؟");

        if (confirmClear) {

            cart = [];

            saveCart();
            renderCart();
            updateCartCount();

        }

    });

}


// =========================
// SEND ORDER TO WHATSAPP
// =========================

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function () {

        if (cart.length === 0) {
            alert("أضف منتجات للسلة أولاً.");
            return;
        }

        let message = "السلام عليكم، عايز أطلب المنتجات دي:\n\n";

        let total = 0;

        cart.forEach(item => {

            const itemTotal = item.price * item.quantity;

            total += itemTotal;

            message +=
                `- ${item.name}\n` +
                `الكمية: ${item.quantity}\n` +
                `السعر: ${itemTotal} جنيه\n\n`;

        });

        message += `الإجمالي: ${total} جنيه`;

        const whatsappURL =
            `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappURL, "_blank");

    });

}


// =========================
// INITIALIZE CART
// =========================

renderCart();
updateCartCount();
