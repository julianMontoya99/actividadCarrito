let tableCart = document.querySelector(".cart-table tbody");
let tagSubtotal = document.querySelector(".cart-summary .sub-total");
let tagTotal = document.querySelector(".cart-summary .total");
let tagDelivery = document.querySelector(".cart-summary .valor-domi");
let tagPromo = document.querySelector(".cart-summary .promo");
//evento para recargar el navegador
document.addEventListener("DOMContentLoaded", ()=>{
    getProductCart();
});

//detalle de la compra
let updateOrderDetail = () => {
    let countProduct = document.querySelectorAll(".quantity input.number");
    let priceProduct = document.querySelectorAll(".lead.color-black");
    let subTotal = 0;

    countProduct.forEach((input, i) => {
        let cantidad = Number(input.value);
        let precio = Number(priceProduct[i].textContent);
        subTotal += cantidad * precio;
    });

    let delivery = 10000;
    let promo = 5000;
    let total = subTotal + delivery - promo;

    tagSubtotal.textContent = `$${subTotal.toFixed(0)}`;
    tagDelivery.textContent = `$${delivery.toFixed(0)}`;
    tagPromo.textContent = `-$${promo.toFixed(0)}`;
    tagTotal.textContent = `$${total.toFixed(0)}`;

    localStorage.setItem("resumenOrden", JSON.stringify({
        subtotal: subTotal,
        domicilio: delivery,
        promo: promo,
        total: total
    }));
};




//funsion para las cantidades del carrito
let infoOrder = (pos) => {
    let countProduct = document.querySelectorAll(".quantity input.number");
    let btnDecrement = document.querySelectorAll(".decrement i");
    let btnIncrement = document.querySelectorAll(".increment i");
    let totalPro = document.querySelectorAll(".total-pro");

    //evento al boton de + y -
    let newValuePro = Number(totalPro[pos].textContent);
    btnIncrement[pos].addEventListener("click", () => {
        let currentValue = Number(countProduct[pos].value);
        countProduct[pos].value = currentValue + 1;
        totalPro[pos].textContent = newValuePro + Number(totalPro[pos].textContent);
        updateOrderDetail(); // Actualiza el resumen
    });
    btnDecrement[pos].addEventListener("click", () => {
        let currentValue = Number(countProduct[pos].value);
        if (currentValue > 1) {
            countProduct[pos].value = currentValue - 1;
            totalPro[pos].textContent = Number(totalPro[pos].textContent) - newValuePro;
            updateOrderDetail(); // ✅ Actualiza el resumen
        }
    });

    //mostrar en consola las variables
    //console.log(countProduct[pos]);
};
    


let getProductCart = () => {
    let products = [];
    let productsLocal = JSON.parse(localStorage.getItem("carrito"));
    if (productsLocal != null) {
        products = Object.values(productsLocal);
        
    }
    //mostrar los productos en consola
    console.log(products);
    products.forEach((dato, i) => {
    let row = document.createElement("tr");
    row.innerHTML = `
        <td class="product-block">
            <a href="#" class="remove-from-cart-btn"><i class="fa-solid fa-x"></i></a>
            <img src="${dato.imagen}" alt="">
            <a href="product-detail.html" class="h6">${dato.nombre}</a>
        </td>
        <td>
            <p class="lead color-black">${dato.precio}</p>
        </td>
        <td>
            <div class="quantity quantity-wrap">
                <div class="decrement"><i class="fa-solid fa-minus"></i></div>
                <input type="text" name="quantity" value="1" maxlength="2" size="1" class="number">
                <div class="increment"><i class="fa-solid fa-plus"></i></div>
            </div>
        </td>
        <td>
            <h6 class="total-pro">${dato.precio}</h6>
        </td>
    `;
    tableCart.appendChild(row);
    infoOrder(i);
});


updateOrderDetail();
}