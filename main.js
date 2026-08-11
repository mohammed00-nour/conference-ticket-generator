let secationOne = document.getElementById("login-one")
let form = document.getElementById("login-one11")
let secationTwo = document.getElementById("show-tiket")
let BookingTicket = document.getElementById("ticket")

form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (form.checkValidity()){
        console.log("كل الحقول صحيحة ") 
    } else {
        form.reportValidity();
    }

    document.getElementById("ticket-name").innerHTML = document.getElementById("name").value;
    document.getElementById("ticket-name2").innerHTML = document.getElementById("name").value;
    document.getElementById("ticket-email").innerHTML = document.getElementById("email").value;
    document.getElementById("ticket-gethub").innerHTML = document.getElementById("git").value;
    console.log( document.getElementById("name").value);
    console.log( document.getElementById("git").value);
    console.log( document.getElementById("email").value);
    const imageFile = document.getElementById("image").files[0];
    
        const imageURL = URL.createObjectURL(imageFile);
        document.getElementById("ticket-image").src = imageURL;
        console.log(imageURL);
    
})

BookingTicket.addEventListener("click" ,() => {
    secationOne.classList.add("hidden");
    secationTwo.classList.remove("hidden");
    console.log("يس")
})