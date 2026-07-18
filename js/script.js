
const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const filter = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".event-card");

        cards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(filter)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}

const menu = document.getElementById("mobile-menu");

const navLinks = document.querySelector(".nav-links");

if(menu){

menu.addEventListener("click",()=>{

navLinks.classList.toggle("active");

});

}

// Scroll To Top Button

const topBtn = document.getElementById("topBtn");

window.onscroll = function () {

    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

};

topBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};

// Dark Mode

const themeToggle = document.getElementById("theme-toggle");

if(themeToggle){

themeToggle.addEventListener("click",()=>{

document.body.classList.toggle("dark-mode");

if(document.body.classList.contains("dark-mode")){

themeToggle.innerHTML="☀️";

}else{

themeToggle.innerHTML="🌙";

}

});

}
