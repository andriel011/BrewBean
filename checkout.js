console.log("Checkout Loaded");
let cart =
JSON.parse(localStorage.getItem("cart")) || [];
console.log(cart);
function renderCart(){
    const cartItems =
    document.getElementById("cartItems");
    if(!cartItems) return;
    cartItems.innerHTML = "";
    let subtotal = 0;
    cart.forEach((item,index)=>{
        subtotal += item.price * item.quantity;
        cartItems.innerHTML += `
        <div class="cart-card">
            <div class="top-row">
                <h3>${item.name}</h3>
                <span class="price">
                    $${(item.price * item.quantity).toFixed(2)}
                </span>
            </div>
            <div class="bottom-row">
                <div class="quantity-controls">
                    <button
                    class="qty-btn"
                    onclick="decreaseQuantity(${index})">
                        -
                    </button>
                    <span class="quantity">
                        ${item.quantity}
                    </span>
                    <button
                    class="qty-btn"
                    onclick="increaseQuantity(${index})">
                        +
                    </button>
                </div>
                <button
                class="remove-btn"
                onclick="removeItem(${index})">
                    Remove
                </button>
            </div>
        </div>
        `;
    });
    const tax =
    subtotal * 0.08875;
    const total =
    subtotal + tax;
    document.getElementById("subtotal")
    .innerText =
    `$${subtotal.toFixed(2)}`;
    document.getElementById("tax")
    .innerText =
    `$${tax.toFixed(2)}`;
    document.getElementById("total")
    .innerText =
    `$${total.toFixed(2)}`;
}
function increaseQuantity(index){
    cart[index].quantity++;
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    renderCart();
}
function decreaseQuantity(index){
    if(cart[index].quantity > 1){
        cart[index].quantity--;
        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );
    }
    renderCart();
}
function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    renderCart();
}
renderCart();

const placeOrderBtn =
document.getElementById("placeOrderBtn");

if(placeOrderBtn){

    placeOrderBtn.addEventListener(
        "click",
        function(){

            const orderType =
            document.querySelector(
                'input[name="orderType"]:checked'
            ).value;

            localStorage.setItem(
                "orderType",
                orderType
            );

            document.getElementById(
                "orderMessage"
            ).innerText =
            "Order Placed Successfully!";

            setTimeout(function(){

                window.location.href =
                "customerInfo.html";

            },2000);

        }
    );

}