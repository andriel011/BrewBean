document.getElementById("signupForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    const username =
    document.getElementById("username").value;

    const email =
    document.getElementById("email").value;

    const password =
    document.getElementById("password").value;

    const confirmPassword =
    document.getElementById("confirmPassword").value;

    if(password !== confirmPassword){

        document.getElementById("signupMessage")
        .innerText =
        "Passwords do not match.";

        return;
    }

    fetch("signup.php",{

        method:"POST",

        headers:{
            "Content-Type":
            "application/x-www-form-urlencoded"
        },

        body:
        `username=${encodeURIComponent(username)}&email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`

    })

    .then(response => response.text())

    .then(data => {

         if(data.trim() === "success"){

         localStorage.setItem(
        "username",
        username
         );

         localStorage.setItem(
        "email",
        email
        );

        document.getElementById("signupMessage")
        .style.color = "green";

        document.getElementById("signupMessage")
        .innerText =
        "Account created successfully!";

        setTimeout(function(){

        window.location.href =
        "profile7.html";

        },2000);

    }
        else{

            document.getElementById("signupMessage")
            .innerText =
            "Error creating account.";

        }

    });

});