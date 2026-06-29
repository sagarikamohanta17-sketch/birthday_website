/* ==========================================================
   HAPPY BIRTHDAY BABA ❤️
   script.js
   Part 1
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ===========================
       BACKGROUND MUSIC
    =========================== */

    const music = document.getElementById("bgMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (musicBtn && music) {

        musicBtn.addEventListener("click", () => {

            if (music.paused) {

                music.play();

                musicBtn.innerHTML = "⏸ Pause Music";

            } else {

                music.pause();

                musicBtn.innerHTML = "🎵 Play Music";

            }

        });

    }

    /* ===========================
       CAKE PAGE
    =========================== */

    const flame = document.getElementById("flame");
    const blowBtn = document.getElementById("blowBtn");
    const wishSection = document.getElementById("wishSection");

    if (blowBtn) {

        blowBtn.addEventListener("click", () => {

            if (flame) {

                flame.classList.add("off");

            }

            createConfetti();

            setTimeout(() => {

                if (wishSection) {

                    wishSection.style.display = "block";

                    wishSection.scrollIntoView({

                        behavior: "smooth"

                    });

                }

            }, 1000);

        });

    }

    /* ===========================
       SAVE WISH
    =========================== */

    const saveWish = document.getElementById("saveWish");
    const wish = document.getElementById("wish");
    const savedMessage = document.getElementById("savedMessage");
    const nextPage = document.getElementById("nextPage");

    if (saveWish) {

        saveWish.addEventListener("click", () => {

            if (wish.value.trim() === "") {

                alert("Please type your birthday wish ❤️");

                return;

            }

            localStorage.setItem(

                "birthdayWish",

                wish.value

            );

            if (savedMessage) {

                savedMessage.style.display = "block";

            }

            if (nextPage) {

                nextPage.style.display = "inline-block";

            }

            createConfetti();

        });

    }

});
/* ==========================================================
   SCRIPT.JS
   Part 2
   Gift Coupons
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".gift-card");

    const modal = document.getElementById("passwordModal");

    const passwordInput =
        document.getElementById("giftPassword");

    const unlockButton =
        document.getElementById("unlockGift");

    const closeButton =
        document.getElementById("closeModal");

    const error =
        document.getElementById("passwordError");

    const continueBtn =
        document.getElementById("continueBtn");

    let selectedCard = null;

    /* ==========================
          Open Password Popup
    ========================== */

    cards.forEach(card => {

        card.addEventListener("click", () => {

            selectedCard = card;

            if(modal){

                modal.style.display = "flex";

            }

            if(passwordInput){

                passwordInput.value = "";

                passwordInput.focus();

            }

            if(error){

                error.innerHTML = "";

            }

        });

    });

    /* ==========================
          Close Popup
    ========================== */

    if(closeButton){

        closeButton.addEventListener("click", () => {

            modal.style.display = "none";

        });

    }

    window.addEventListener("click",(e)=>{

        if(e.target===modal){

            modal.style.display="none";

        }

    });

    /* ==========================
        Unlock Gift
    ========================== */

    if(unlockButton){

        unlockButton.addEventListener("click",()=>{

            const password=passwordInput.value.trim();

            if(password==="permanentroommate"){

                modal.style.display="none";

                error.innerHTML="";

                /* Close all cards */

                cards.forEach(card=>{

                    card.classList.remove("flipped");

                });

                /* Open selected */

                if(selectedCard){

                    selectedCard.classList.add("flipped");

                }

                if(continueBtn){

                    continueBtn.style.display="inline-block";

                }

                createConfetti();

            }

            else{

                error.innerHTML=

                "❌ Incorrect Password";

                passwordInput.value="";

                passwordInput.focus();

            }

        });

    }

    /* ==========================
      ENTER KEY SUPPORT
    ========================== */

    if(passwordInput){

        passwordInput.addEventListener("keypress",(e)=>{

            if(e.key==="Enter"){

                unlockButton.click();

            }

        });

    }

});
/* ==========================================================
   SCRIPT.JS
   Part 3
   Confetti & Fireworks
   ========================================================== */

/* ==========================
      CONFETTI
========================== */

function createConfetti() {

    const container = document.getElementById("confetti-container");

    if (!container) return;

    for (let i = 0; i < 150; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.top = "-20px";

        piece.style.width = (6 + Math.random() * 8) + "px";

        piece.style.height = (10 + Math.random() * 12) + "px";

        piece.style.background =
            randomColor();

        piece.style.position = "absolute";

        piece.style.opacity = "1";

        piece.style.borderRadius = "2px";

        piece.style.transform =
            "rotate(" + Math.random() * 360 + "deg)";

        piece.style.animation =
            "confettiFall " +
            (3 + Math.random() * 3) +
            "s linear forwards";

        container.appendChild(piece);

        setTimeout(() => {

            piece.remove();

        }, 6500);

    }

}

/* ==========================
      RANDOM COLOR
========================== */

function randomColor() {

    const colors = [

        "#2196F3",

        "#42A5F5",

        "#64B5F6",

        "#90CAF9",

        "#FFFFFF",

        "#BBDEFB",

        "#1976D2"

    ];

    return colors[
        Math.floor(
            Math.random() * colors.length
        )
    ];

}

/* ==========================
      FIREWORKS
========================== */

function launchFirework() {

    const container =
        document.getElementById("fireworks-container");

    if (!container) return;

    const firework =
        document.createElement("div");

    firework.style.position = "absolute";

    firework.style.left =
        Math.random() * 100 + "%";

    firework.style.top =
        Math.random() * 60 + "%";

    firework.style.width = "12px";

    firework.style.height = "12px";

    firework.style.borderRadius = "50%";

    firework.style.background =
        randomColor();

    firework.style.boxShadow =
        "0 0 20px white";

    container.appendChild(firework);

    for (let i = 0; i < 40; i++) {

        const spark =
            document.createElement("div");

        spark.style.position = "absolute";

        spark.style.left = "6px";

        spark.style.top = "6px";

        spark.style.width = "4px";

        spark.style.height = "14px";

        spark.style.background =
            randomColor();

        spark.style.transformOrigin =
            "center bottom";

        spark.style.transform =
            "rotate(" + (i * 9) + "deg)";

        spark.style.animation =
            "fireworkBurst 1.2s ease-out forwards";

        firework.appendChild(spark);

    }

    setTimeout(() => {

        firework.remove();

    }, 1500);

}

/* ==========================
      AUTO FIREWORKS
========================== */

setInterval(() => {

    launchFirework();

}, 1800);

/* ==========================
      PARTY POPPER
========================== */

function partyPopper() {

    createConfetti();

    launchFirework();

}
/* ==========================================================
   SCRIPT.JS
   Part 4
   Popups • Celebration • Final Effects
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
       Birthday Letter Popup
    ========================================== */

    const openMessage =
        document.getElementById("openMessage");

    const messagePopup =
        document.getElementById("messagePopup");

    const closeMessage =
        document.getElementById("closeMessage");

    if(openMessage && messagePopup){

        openMessage.addEventListener("click",()=>{

            messagePopup.style.display="flex";

            createConfetti();

            partyPopper();

        });

    }

    if(closeMessage){

        closeMessage.addEventListener("click",()=>{

            messagePopup.style.display="none";

        });

    }

    /* ==========================================
       Scorecard Popup
    ========================================== */

    const showScore =
        document.getElementById("showScore");

    const scorePopup =
        document.getElementById("scorePopup");

    const closeScore =
        document.getElementById("closeScore");

    if(showScore && scorePopup){

        showScore.addEventListener("click",()=>{

            scorePopup.style.display="flex";

            createConfetti();

        });

    }

    if(closeScore){

        closeScore.addEventListener("click",()=>{

            scorePopup.style.display="none";

        });

    }

    /* Close popup by clicking outside */

    window.addEventListener("click",(e)=>{

        if(e.target===messagePopup){

            messagePopup.style.display="none";

        }

        if(e.target===scorePopup){

            scorePopup.style.display="none";

        }

    });

    /* ==========================================
       Auto Music (after first user interaction)
    ========================================== */

    const bgMusic =
        document.getElementById("bgMusic");

    let started=false;

    function startMusic(){

        if(bgMusic && !started){

            bgMusic.play().catch(()=>{});

            started=true;

        }

    }

    document.addEventListener("click",startMusic,{once:true});

    document.addEventListener("touchstart",startMusic,{once:true});

    /* ==========================================
       Floating Hearts Generator
    ========================================== */

    const heartContainer =
        document.querySelector(".hearts");

    if(heartContainer){

        setInterval(()=>{

            const heart=document.createElement("span");

            const emojis=[
                "❤️","💙","🤍","💕","💖"
            ];

            heart.innerHTML=
                emojis[Math.floor(Math.random()*emojis.length)];

            heart.style.left=
                Math.random()*100+"%";

            heart.style.position="absolute";

            heart.style.bottom="-30px";

            heart.style.fontSize=
                (20+Math.random()*20)+"px";

            heart.style.animation=
                "floatHeart 10s linear forwards";

            heartContainer.appendChild(heart);

            setTimeout(()=>{

                heart.remove();

            },10000);

        },1500);

    }

    /* ==========================================
       Final Celebration Trigger
    ========================================== */

    setTimeout(()=>{

        createConfetti();

        launchFirework();

    },1000);

    setInterval(()=>{

        createConfetti();

    },12000);

    /* ==========================================
       Smooth Scroll Buttons
    ========================================== */

    document.querySelectorAll("a[href^='#']").forEach(link=>{

        link.addEventListener("click",function(e){

            e.preventDefault();

            const target=document.querySelector(this.getAttribute("href"));

            if(target){

                target.scrollIntoView({

                    behavior:"smooth"

                });

            }

        });

    });

    /* ==========================================
       Footer Year
    ========================================== */

    const year=document.getElementById("currentYear");

    if(year){

        year.textContent=
            new Date().getFullYear();

    }

});