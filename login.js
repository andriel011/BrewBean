document.getElementById("loginForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    fetch("login.php",{

        method:"POST",

        headers:{
            "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body:
        `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`

    })

    .then(response => response.json())

    .then(data => {

        if(data.success){

            localStorage.setItem(
                "username",
                data.username
            );

            localStorage.setItem(
                "email",
                data.email
            );

            localStorage.setItem(
            "userEmail",
            data.email
            );

            window.location.href =
            "storeInfo4.html";

        }
        else{

            document.getElementById("errorMessage")
            .innerText =
            "Invalid email or password.";

        }

    });

});