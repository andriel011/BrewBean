const params = new URLSearchParams(window.location.search);
const from = params.get("from");
document.getElementById("feedbackForm").addEventListener("submit", function(e){
    e.preventDefault();
    document.getElementById("feedbackMessage").style.color = "green";
    document.getElementById("feedbackMessage").innerText =
    "Thank you for your feedback!";
    setTimeout(function(){
        if(from === "store"){
            window.location.href = "storeInfo4.html";
        }else{
            window.location.href = "Login1.html";
        }
    }, 2000);
});