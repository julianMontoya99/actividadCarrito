document.addEventListener("DOMContentLoaded", () => {
    let resumen = JSON.parse(localStorage.getItem("resumenOrden"));
    if (resumen) {
        document.querySelector(".checkout-subtotal").textContent = `$${resumen.subtotal.toFixed(0)}`;
        document.querySelector(".checkout-domicilio").textContent = `$${resumen.domicilio.toFixed(0)}`;
        document.querySelector(".checkout-promo").textContent = `-$${resumen.promo.toFixed(0)}`;
        document.querySelector(".checkout-total").textContent = `$${resumen.total.toFixed(0)}`;
    }
});

//funsion para limpiar el carrito
let clearCart = () => {
    localStorage.removeItem("carrito");
    location.reload();
};

