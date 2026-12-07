const username =
localStorage.getItem("username");

const email =
localStorage.getItem("email");

document.getElementById("usernameDisplay")
.innerText =
username || "Not Available";

document.getElementById("emailDisplay")
.innerText =
email || "Not Available";

const profileImage =
document.getElementById("profileImage");

const imageUpload =
document.getElementById("imageUpload");

fetch(
    `getProfileImage.php?email=${email}`
)
.then(response => response.text())
.then(data => {

    if(data){

        profileImage.src = data;

    }

});

imageUpload.addEventListener("change", function(){

    const file = this.files[0];

    if(file){

        const reader =
        new FileReader();

        reader.onload = function(e){

            profileImage.src =
            e.target.result;

            fetch(
                "saveProfileImage.php",
                {

                    method:"POST",

                    headers:{
                        "Content-Type":
                        "application/x-www-form-urlencoded"
                    },

                    body:
                    `email=${encodeURIComponent(email)}&image=${encodeURIComponent(e.target.result)}`

                }
            );

        };

        reader.readAsDataURL(file);

    }

});

document.getElementById("backBtn")
.addEventListener("click", function(){

    window.location.href =
    "storeInfo4.html";

});

document.getElementById("editBtn")
.addEventListener("click", function(){

    alert(
        "Profile editing coming soon."
    );

});

document.getElementById(
    "logoutBtn"
)
.addEventListener(
    "click",
    function(){

        localStorage.clear();

        window.location.href =
        "Login1.html";

    }
);