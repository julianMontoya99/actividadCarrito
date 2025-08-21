let iconCart = document.querySelector(".carrito");
let iconCount = document.querySelector(".contar-pro");
let btnProducts = document.querySelectorAll(".btn-product");
let contentProducts = document.querySelector(".content-pro");
let ListCart = document.querySelector(".list-cart tbody");
let btnCart = document.querySelector(".btn-cart");
let con = 1;

//evento al navegador para cargar los productos
document.addEventListener("DOMContentLoaded", ()=>{
    getProductData();
})




//agregar el evento al icono del carrito
//mostrar y ocultar el carrito al pasar el mouse
//va al elemento padre del tbody y le cambia el display segun su estado actual
//si esta en none lo pone en block y si no lo pone en none
iconCart.addEventListener("click", ()=>{
    if (ListCart.parentElement.style.display == "none") {
        ListCart.parentElement.style.display =  "block";
    } else {
        ListCart.parentElement.style.display =  "none";
    }
})


//funcion para obtener la informacion del producto 
let getInfoProduct = (id) =>{
    let products = [];
    let productPrevius = JSON.parse(localStorage.getItem("productos"));
    if (productPrevius != null) {
        products = Object.values(productPrevius);
    }
    //console.log(products[id]);
    //llamar la funsion addProCart
    addProCart(products[id]);
    //agregar evento al boton ver carrito
    btnCart.addEventListener("click", ()=>{
        storageProducts(products[id]);//pasando el producto a la funcion storageProducts
    });

    //alert(`Producto agregado al carrito con exito`);
    iconCount.textContent = con;
    con++;
};

//funsion para guadar los productos del carrito en localStorage
let storageProducts = (product)=>{
    let products = []
    let productPrevius = JSON.parse(localStorage.getItem("carrito"));
    if (productPrevius != null) {
        products = Object.values(productPrevius);
    }
    products.push(product);
    localStorage.setItem("carrito", JSON.stringify(products));//guardando los productos en el localStorage
    location.href = "cart.html";// redireccionando a la pagina del carrito
}

//funsion para llevar la informacion del producto al carrito
let addProCart = ( prod )=>{
    //console.log(prod);
    let row = document.createElement("tr");
    row.innerHTML = `
        <td>${con}</td>
        <td><img src="${prod.imagen}" width="70%"></td>
        <td>${prod.nombre}</td>
        <td>${prod.precio}</td>
        <td>
            <button onclick="deleteCart(${con})" type="button" class="btn-delete text-danger">❌</button>
        </td>
    `;
    ListCart.appendChild(row);
};

//funcion para eliminar un producto del carrito
let deleteCart = (id)=>{
    let btnEliminar = document.querySelectorAll(".btn-delete");
    btnEliminar[(id-1)].parentElement.parentElement.remove();
    console.log(btnEliminar[(id-1)]);
    if (Number(iconCount.textContent) > 0) {
        iconCount.textContent = con--;
        
    }
    
};

//funcion para traer los datos de la BD a la tienda
let getProductData = async ()=>{
    let url = "http://localhost/backend-apiCrud/productos";
    try {
        let respuesta = await fetch(url,{
            method: "GET",
            headers: {
                "Content-Type" : "application/json"
            }
        });
        if (respuesta.status === 204) {
           console.log("No hay datos en la BD");
        }else{
            let tableData = await respuesta.json();
            console.log(tableData);
            //agregar los datos de la tabla a localStorage
            localStorage.setItem("productos", JSON.stringify(tableData));
            //agregar los datos a la tabla
            tableData.forEach((dato, i)=>{
                
                contentProducts.innerHTML += `
                    <div class="col-md-3 py-3 py-md-0">
                        <div class="card">
                        <img src="${dato.imagen}" alt="">
                            <div class="card-body">
                                <h3>${dato.nombre}</h3>
                                <p>${dato.descripcion}</p>
                                <h5>$${dato.precio} 
                                    <span class="btn-product" onclick="getInfoProduct(${i})"><i class="fa-solid fa-basket-shopping"></i></span>
                                </h5>
                            </div>
                        </div>
                    </div>
                `;
                
            });
           
        }
    } catch (error) {
        console.log(error);
    }

};
