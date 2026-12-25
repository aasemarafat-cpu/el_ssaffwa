
// =========================
// UPDATE CART COUNT
// =========================

function updateMainCartCount() {

    const cartCount = document.getElementById("cart-count");

    if (!cartCount) return;

    const cart = JSON.parse(
        localStorage.getItem("farakCart")
    ) || [];

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

}


// =========================
// CONTACT FORM
// =========================

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customer-name").value.trim();

        const customerPhone =
            document.getElementById("customer-phone").value.trim();

        const customerMessage =
            document.getElementById("customer-message").value.trim();


        if (!customerName || !customerPhone || !customerMessage) {
            alert("من فضلك املأ جميع البيانات.");
            return;
        }


        // رقم واتساب المحل بصيغة دولية بدون +
        const shopPhone = "201000000000";


        const message =
            `السلام عليكم، أنا ${customerName}\n` +
            `رقم الهاتف: ${customerPhone}\n` +
            `الرسالة: ${customerMessage}`;


        const whatsappURL =
            `https://wa.me/${shopPhone}?text=${encodeURIComponent(message)}`;


        window.open(whatsappURL, "_blank");

    });

}


// =========================
// INITIALIZE WEBSITE
// =========================

document.addEventListener("DOMContentLoaded", function() {

    updateMainCartCount();

});
