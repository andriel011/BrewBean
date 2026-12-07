const orderType =
localStorage.getItem(
    "orderType"
);

if(orderType === "Dine In"){

    document.getElementById(
        "addressSection"
    ).style.display =
    "none";

}

document.getElementById(
    "customerForm"
)
.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        localStorage.setItem(
            "fullName",
            document.getElementById(
                "fullName"
            ).value
        );

        localStorage.setItem(
            "customerEmail",
            document.getElementById(
                "email"
            ).value
        );

        localStorage.setItem(
            "phone",
            document.getElementById(
                "phone"
            ).value
        );

        if(orderType === "To Go"){

            localStorage.setItem(
                "address",
                document.getElementById(
                    "address"
                ).value
            );

            localStorage.setItem(
                "city",
                document.getElementById(
                    "city"
                ).value
            );

            localStorage.setItem(
                "state",
                document.getElementById(
                    "state"
                ).value
            );

            localStorage.setItem(
                "zip",
                document.getElementById(
                    "zip"
                ).value
            );

        }
        else{

            localStorage.setItem(
                "address",
                ""
            );

            localStorage.setItem(
                "city",
                ""
            );

            localStorage.setItem(
                "state",
                ""
            );

            localStorage.setItem(
                "zip",
                ""
            );

        }

        localStorage.setItem(
            "cardNumber",
            document.getElementById(
                "cardNumber"
            ).value
        );

        window.location.href =
        "reviewOrder.html";

    }
);