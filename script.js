const form = document.getElementById("userForm");

form.addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let age = document.getElementById("age").value;

localStorage.setItem("username", name);
localStorage.setItem("userage", age);

// Personalized Greeting
document.getElementById("greeting").innerHTML = `Hello ${name}, welcome!`;

// Age in Months
let months = age * 12;
document.getElementById("ageMonths").innerHTML = `You are ${months} months old.`;

// Age condition
if(age < 18){
document.getElementById("message").innerHTML = "You are too young for adult content.";
}
else{
document.getElementById("message").innerHTML = "You can access all content.";
}

// Motivational quote loop
let quote = "Keep pushing forward!";
let quotesDiv = document.getElementById("quotes");

for(let i=0;i<5;i++){
quotesDiv.innerHTML += `<p>${quote}</p>`;
}

});