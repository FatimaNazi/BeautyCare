var c = document.getElementById("Cart-notification").innerHTML = `document.addEventListener("DOMContentLoaded", function () {
    updateCartBadge();
});

function updateCartBadge() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    let cartBadge = document.getElementById("cart-badge");
    if (cartBadge) {
        if (totalQuantity > 0) {
            cartBadge.style.display = "inline-block";
            cartBadge.innerText = totalQuantity;
        } else {
            cartBadge.style.display = "none";
        }
    }
}
 `;