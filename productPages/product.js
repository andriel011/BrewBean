const productName =
document.body.dataset.product;

const sizes =
document.querySelectorAll(
    'input[name="size"]'
);

const productPrice =
document.getElementById(
    "productPrice"
);

if(sizes.length > 0){

    sizes.forEach(size => {

        size.addEventListener(
            "change",
            function(){

                productPrice.innerText =
                this.value;

            }
        );

    });

    function updateSelectedSize(){

        document
        .querySelectorAll(
            ".size-section label"
        )
        .forEach(label => {

            label.classList.remove(
                "selected-size"
            );

        });

        const selected =
        document.querySelector(
            'input[name="size"]:checked'
        );

        selected.parentElement
        .classList.add(
            "selected-size"
        );

    }

    sizes.forEach(size => {

        size.addEventListener(
            "change",
            updateSelectedSize
        );

    });

    updateSelectedSize();

}

document.getElementById(
    "addCartBtn"
).addEventListener(
    "click",
    function(){

        let cart =
        JSON.parse(
            localStorage.getItem("cart")
        ) || [];

        let itemName =
        productName;

        let price =
        parseFloat(
            productPrice.innerText
        );

        if(sizes.length > 0){

            const selectedSize =
            document.querySelector(
                'input[name="size"]:checked'
            );

            let sizeName = "";

            if(selectedSize){

                const labelText =
                selectedSize.parentElement
                .innerText;

                if(
                    labelText.includes(
                        "Small"
                    )
                ){

                    sizeName =
                    "Small";

                }
                else if(
                    labelText.includes(
                        "Medium"
                    )
                ){

                    sizeName =
                    "Medium";

                }
                else{

                    sizeName =
                    "Large";

                }

            }

            itemName =
            productName +
            " (" +
            sizeName +
            ")";

        }

        let existingItem =
        cart.find(
            item =>
            item.name === itemName
        );

        if(existingItem){

            existingItem.quantity++;

        }
        else{

            cart.push({

                name:itemName,

                price:price,

                quantity:1

            });

        }

        localStorage.setItem(
            "cart",
            JSON.stringify(cart)
        );

        window.location.href =
        "../FoodMenu2.html";

    }
);