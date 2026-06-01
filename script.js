const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        darkBtn.textContent = "☀️";
    }
    else{
        darkBtn.textContent = "🌙";
    }
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Thank you for contacting me!");

    form.reset();

});

const text = [
    "Engineering Student",
    "Web Developer",
    "Programmer",
    "Problem Solver"
];

let index = 0;
let charIndex = 0;

const typingText = document.getElementById("typing-text");

function typeEffect(){

    if(charIndex < text[index].length){

        typingText.textContent += text[index].charAt(charIndex);
        charIndex++;

        setTimeout(typeEffect, 100);

    } else {

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect(){

    if(charIndex > 0){

        typingText.textContent =
        text[index].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    } else {

        index++;

        if(index >= text.length){
            index = 0;
        }

        setTimeout(typeEffect, 300);
    }
}

typeEffect();