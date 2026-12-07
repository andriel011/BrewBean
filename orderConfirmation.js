document.getElementById(
    "confirmName"
).innerText =
localStorage.getItem(
    "fullName"
);

document.getElementById(
    "confirmEmail"
).innerText =
localStorage.getItem(
    "customerEmail"
);

document.getElementById(
    "confirmAddress"
).innerText =

`${localStorage.getItem("address")},
${localStorage.getItem("city")},
${localStorage.getItem("state")}
${localStorage.getItem("zip")}`;

const orderType =
localStorage.getItem(
    "orderType"
) || "Dine In";

document.getElementById(
    "confirmOrderType"
).innerText =
orderType;

/* Hide address if Dine In */

if(orderType === "Dine In"){

    document.getElementById(
        "pickupSection"
    ).style.display =
    "none";

}

document.getElementById(
    "prepTime"
).innerText =

orderType === "To Go"

? "10 - 15 Minutes"

: "15 - 20 Minutes";

const orderNumber =
Math.floor(
    Math.random() * 90000
) + 10000;

document.getElementById(
    "orderNumber"
).innerText =
orderNumber;

const now =
new Date();

document.getElementById(
    "orderDate"
).innerText =
now.toLocaleDateString(
    "en-US",
    {
        year:"numeric",
        month:"long",
        day:"numeric"
    }
);

document.getElementById(
    "orderTime"
).innerText =
now.toLocaleTimeString(
    "en-US",
    {
        hour:"numeric",
        minute:"2-digit"
    }
);

const cart =
JSON.parse(
    localStorage.getItem("cart")
) || [];

const orderItems =
document.getElementById(
    "confirmItems"
);

let total = 0;

cart.forEach(item => {

    total +=
    item.price *
    item.quantity;

    orderItems.innerHTML += `

    <p>

        ${item.name}
        x${item.quantity}

        -

        $${(
            item.price *
            item.quantity
        ).toFixed(2)}

    </p>

    `;

});

document.getElementById(
    "confirmTotal"
).innerText =

`$${total.toFixed(2)}`;

localStorage.removeItem(
    "cart"
);

document.getElementById(
    "backStoreBtn"
)
.addEventListener(
    "click",
    function(){

        window.location.href =
        "storeInfo4.html";

    }
);