document.getElementById("beginBtn").addEventListener("click", () => {

    document.getElementById("bgMusic").play();

    const intro = document.getElementById("intro");

    intro.style.opacity = "0";
    intro.style.transition = "1s ease";

    setTimeout(() => {

        intro.style.display = "none";
        document.body.style.overflow = "auto";

        document.getElementById("hero").scrollIntoView({
            behavior: "smooth"
        });

    }, 900);

});


// ===============================
// HERO ANIMATION
// ===============================

window.addEventListener("load", () => {

    const hero = document.querySelector(".glass-card");

    if (hero) {
        hero.style.opacity = "0";
        hero.style.transform = "translateY(40px)";

        setTimeout(() => {
            hero.style.transition = "all 1.5s ease";
            hero.style.opacity = "1";
            hero.style.transform = "translateY(0)";
        }, 300);
    }

});

// ===============================
// BUTTON HOVER EFFECT
// ===============================

const btn = document.getElementById("startBtn");

if (btn) {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "translateY(-5px) scale(1.05)";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translateY(0) scale(1)";
    });

    btn.addEventListener("click", () => {

        btn.innerHTML = `
    <img src="assets/images/babbdya.jpg" class="btn-photo" alt="Babbdya">
`;

        btn.style.background = "transparent";
        btn.style.boxShadow = "none";
        btn.style.border = "none";
        btn.style.padding = "0";

    });

}
// ===============================
// SCROLL INDICATOR
// ===============================

const scrollText = document.querySelector(".scroll-down");

window.addEventListener("scroll", () => {

    if (window.scrollY > 30) {

        if (scrollText) {
            scrollText.style.opacity = "0";
            scrollText.style.transition = ".5s";
        }

    } else {

        if (scrollText) {
            scrollText.style.opacity = "1";
        }

    }

});

// ================= FLOATING HEARTS =================

function createHeart(){
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.querySelector(".hero").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 400);

// ================= LOVE LETTER SECTION =================

const envelope = document.getElementById("envelope");
const nextBtn = document.getElementById("nextBtn");

// Open envelope
envelope.addEventListener("click", () => {
    envelope.classList.add("open");
});

// Next button action
nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    alert("Next Chapter Coming ❤️ (We will build next section now)");
});

// ================= SIMPLE SCROLL REVEAL =================

const items = document.querySelectorAll(".timeline-item");

window.addEventListener("scroll", () => {
    const triggerBottom = window.innerHeight * 0.85;

    items.forEach(item => {
        const itemTop = item.getBoundingClientRect().top;

        if(itemTop < triggerBottom){
            item.style.opacity = "1";
            item.style.transform = "translateY(0)";
            item.style.transition = "0.6s ease";
        } else {
            item.style.opacity = "0";
            item.style.transform = "translateY(50px)";
        }
    });
});

// ================= TRAVEL ANIMATION =================

const travelCards = document.querySelectorAll(".travel-card");

window.addEventListener("scroll", () => {

    travelCards.forEach(card => {

        const rect = card.getBoundingClientRect();

        if(rect.top < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
            card.style.transition = "0.6s ease";
        } else {
            card.style.opacity = "0";
            card.style.transform = "translateY(50px)";
        }

    });

});

// ================= SONG HOVER =================

document.querySelectorAll(".song").forEach(song=>{

song.addEventListener("mouseenter",()=>{

song.querySelector(".icon").innerHTML="❤️";

});

song.addEventListener("mouseleave",()=>{

song.querySelector(".icon").innerHTML="♡";

});

});


// ================= RING FADE =================

const ring = document.querySelector(".ring-image");

window.addEventListener("scroll",()=>{

if(!ring) return;

const top = ring.getBoundingClientRect().top;

if(top < window.innerHeight-120){

ring.style.opacity="1";
ring.style.transform="translateY(0)";
ring.style.transition="1s";

}else{

ring.style.opacity="0";
ring.style.transform="translateY(80px)";

}

});


// ================= SECRET SURPRISE =================

const gift = document.getElementById("giftBox");
const lid = document.querySelector(".gift-top");
const card = document.getElementById("surpriseCard");
const typing = document.getElementById("typingText");

const message =
"Out of all the people in this world... ❤️\n\nI found my home in you.\n\nThank you for every smile, every hug, every memory, every 'Babbdya', every 'Mogu'.\n\nYou're my favorite person.\n\nForever ❤️";

gift.addEventListener("click",()=>{

    lid.style.transform="rotateX(170deg)";

    card.style.opacity="1";
    card.style.transform="translateY(0)";

    // Hearts
    for(let i=0;i<70;i++){

        setTimeout(()=>{

            const heart=document.createElement("div");

            heart.className="popup-heart";

            heart.innerHTML="❤️";

            heart.style.left=Math.random()*100+"vw";
            heart.style.bottom="80px";

            heart.style.fontSize=(18+Math.random()*20)+"px";

            document.querySelector(".surprise-section").appendChild(heart);

            setTimeout(()=>heart.remove(),4000);

        },i*40);

    }

    // Typewriter

    let i=0;

    typing.innerHTML="";

    const timer=setInterval(()=>{

        typing.innerHTML+=message.charAt(i);

        i++;

        if(i>=message.length){

            clearInterval(timer);

        }

    },35);

});

// ================= REPLAY BUTTON =================

document.getElementById("replayBtn").addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

// OPTIONAL: smooth entrance effect

const endSection = document.querySelector(".ending-section");

window.addEventListener("scroll", () => {

    const top = endSection.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){
        endSection.style.opacity = "1";
        endSection.style.transform = "translateY(0)";
        endSection.style.transition = "1s";
    }

});

document.getElementById("startBtn").addEventListener("click", () => {
    document.getElementById("bgMusic").play();
});