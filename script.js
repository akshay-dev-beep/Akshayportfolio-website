console.log("Portfolio Website Loaded");
const text = "Flutter & Web Developer";
let index = 0;

function typeEffect() {

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typeEffect, 100);
    }
}

window.onload = typeEffect;
const toggleBtn = document.getElementById("theme-toggle");

toggleBtn.onclick = () => {

    document.body.classList.toggle("light-mode");

    if(document.body.classList.contains("light-mode")){

        toggleBtn.innerHTML = "☀️";

    }else{

        toggleBtn.innerHTML = "🌙";
    }
};
particlesJS("particles-js", {

    particles: {

        number: {
            value: 80
        },

        size: {
            value: 3
        },

        color: {
            value: "#38bdf8"
        },

        line_linked: {
            enable: true,
            color: "#38bdf8"
        },

        move: {
            enable: true,
            speed: 2
        }
    }
});
function openPopup(){

    document.getElementById("popup").style.display = "flex";
}

function closePopup(){

    document.getElementById("popup").style.display = "none";
}