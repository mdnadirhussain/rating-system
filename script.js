let h3 = document.querySelector("h3");

let angry = document.getElementById("angry");
let sad = document.getElementById("sad");
let normal = document.getElementById("normal");
let laugh = document.getElementById("laugh");
let happy = document.getElementById("happy");

angry.addEventListener("click", function () {
    h3.innerText = "We'll try to improve.";
});

sad.addEventListener("click", function () {
    h3.innerText = "We'll try do better.";
});

normal.addEventListener("click", function () {
    h3.innerText = "Thanks for your feedback.";
});

laugh.addEventListener("click", function () {
    h3.innerText = "Glad you liked it!";
});

happy.addEventListener("click", function () {
    h3.innerText = "Yay! We're thrilled!";
});


