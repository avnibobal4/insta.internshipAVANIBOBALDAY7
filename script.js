let current = 0;

setInterval(() => {
current++;

if(current >= reviews.length){
current = 0;
}

document.getElementById("review").innerHTML = reviews[current];

},3000);

document.getElementById("contactForm").addEventListener("submit",function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let phone = document.getElementById("phone").value;

if(name === ""){
alert("Please enter your name");
return;
}

if(!email.includes("@")){
alert("Enter a valid email");
return;
}

if(phone.length !== 10){
alert("Phone number should be 10 digits");
return;
}

alert("Message Sent Successfully!");

});

let topBtn = document.getElementById("topBtn");

window.onscroll = function(){

if(window.scrollY > 300){
topBtn.style.display = "block";
}
else{
topBtn.style.display = "none";
}

};

topBtn.onclick = function(){

window.scrollTo({
top:0,
behavior:"smooth"
});

};