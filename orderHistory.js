const email =
localStorage.getItem("email");

fetch(
    `getOrders.php?email=${email}`
)
.then(response => response.json())
.then(data => {
    console.log(data);
    const container =
    document.getElementById(
        "ordersContainer"
    );

    if(data.length === 0){

        container.innerHTML =

        "<h2>No orders found.</h2>";

        return;

    }

    data.forEach(order => {

        container.innerHTML += `

<div class="order-card">

    <h2>

        ☕ Order #${order.OrderID}

    </h2>

    <p>

        <strong>Date:</strong>

        ${order.OrderDate}

    </p>

    <p>

        <strong>Total:</strong>

        $${order.Total}

    </p>

    <p>

        <strong>Location:</strong>

        ${order.City}, ${order.State}

    </p>

</div>

`;


    });

});

document.getElementById(
    "backProfileBtn"
)
.addEventListener(
    "click",
    function(){

        window.location.href =
        "profile7.html";

    }
);