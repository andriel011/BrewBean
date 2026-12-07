document.getElementById("reviewName")
.innerText =
localStorage.getItem("fullName");

document.getElementById("reviewEmail")
.innerText =
localStorage.getItem("customerEmail");

document.getElementById("reviewPhone")
.innerText =
localStorage.getItem("phone");

document.getElementById("reviewAddress")
.innerText =

`${localStorage.getItem("address")},

${localStorage.getItem("city")},

${localStorage.getItem("state")}

${localStorage.getItem("zip")}`;

const orderType =
localStorage.getItem(
    "orderType"
) || "Dine In";

if(orderType === "Dine In"){

    document.getElementById(
        "addressSection"
    ).style.display =
    "none";

}

document.getElementById(
    "reviewOrderType"
).innerText =
orderType;

document.getElementById(
    "estimatedTime"
).innerText =

orderType === "To Go"

? "10 - 15 Minutes"

: "15 - 20 Minutes";

const cart =
JSON.parse(
    localStorage.getItem("cart")
) || [];

const orderItems =
document.getElementById("orderItems");

let total = 0;

cart.forEach(item => {

    total +=
    item.price *
    item.quantity;

    orderItems.innerHTML += `

    <p>

        ${item.name}

        x${item.quantity}

        - $

        ${(item.price *
        item.quantity).toFixed(2)}

    </p>

    `;

});

document.getElementById(
    "reviewTotal"
).innerText =
`$${total.toFixed(2)}`;

document.getElementById(
    "placeFinalOrder"
)
.addEventListener(
    "click",
    function(){

        const total =
        document.getElementById(
            "reviewTotal"
        ).innerText.replace("$","");

        const requestBody =
        `userEmail=${encodeURIComponent(localStorage.getItem("email").trim())}` +
        `&customerName=${encodeURIComponent(localStorage.getItem("fullName").trim())}` +
        `&address=${encodeURIComponent(localStorage.getItem("address").trim())}` +
        `&total=${encodeURIComponent(total)}` +
        `&phone=${encodeURIComponent(localStorage.getItem("phone").trim())}` +
        `&city=${encodeURIComponent(localStorage.getItem("city").trim())}` +
        `&state=${encodeURIComponent(localStorage.getItem("state").trim())}` +
        `&zip=${encodeURIComponent(localStorage.getItem("zip").trim())}`+
        `&orderType=${encodeURIComponent(
    localStorage.getItem("orderType")
)}`

        fetch(
    "saveOrder.php",
    {

        method:"POST",

        headers:{
            "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body: requestBody

    }
)

        .then(response => response.text())
        .then(data => {

            if(data.trim() === "success"){

                window.location.href =
                "orderConfirmation.html";

            }else{

                alert(
                    data
                );

            }

        });

    }
);