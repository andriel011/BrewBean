function addToCart(name, price){
    let cart =
    JSON.parse(localStorage.getItem("cart")) || [];
    let existingItem =
    cart.find(item => item.name === name);
    if(existingItem){
        existingItem.quantity++;
    }else{
        cart.push({
            name:name,
            price:price,
            quantity:1
        });
    }
    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );
    updateCartCount();
}
function updateCartCount(){

    let cart =
    JSON.parse(
        localStorage.getItem("cart")
    ) || [];

    let totalItems = 0;

    cart.forEach(item => {

        totalItems += item.quantity;

    });

    document.getElementById(
        "checkoutBtn"
    ).innerText =

    `🛒 Checkout (${totalItems})`;

}

updateCartCount();