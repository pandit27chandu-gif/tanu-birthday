
/* =================================
   FLOATING HEARTS ANIMATION
================================= */

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        Math.random() * 20 + 12 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 500);


/* =================================
   PAGE NAVIGATION
================================= */

let currentPage = 1;

function getTotalPages() {
    return document.querySelectorAll(".page").length;
}

function showPage(pageNumber) {

    const totalPages = getTotalPages();

    if (pageNumber < 1 || pageNumber > totalPages) {
        return;
    }

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(
        "page" + pageNumber
    );

    if (selectedPage) {

        selectedPage.classList.add("active");

        currentPage = pageNumber;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}

function nextPage() {

    if (currentPage < getTotalPages()) {
        showPage(currentPage + 1);
    }
}

function previousPage() {

    if (currentPage > 1) {
        showPage(currentPage - 1);
    }
}


/* =================================
   OPEN BIRTHDAY LETTER
================================= */

const openLetterButton = document.getElementById("openLetter");

const vintageLetter = document.querySelector(
    ".vintage-letter-container"
);

const birthdayPage = document.getElementById("page2");

if (openLetterButton && vintageLetter) {

    openLetterButton.addEventListener("click", function () {

        vintageLetter.classList.add("opened");

        if (birthdayPage) {
            birthdayPage.classList.add("opened");
        }

        const instruction = document.querySelector(
            ".letter-instruction"
        );

        if (instruction) {
            instruction.textContent =
                "A little letter, written with all my love ❤️";
        }

    });
}


/* =================================
   FLIP REASON CARDS
================================= */

document.querySelectorAll(".reason-card").forEach(card => {

    card.addEventListener("click", function () {
        this.classList.toggle("flipped");
    });

});


/* =================================
   PAGE 4: BIRTHDAY SURPRISE
================================= */

function showSurpriseStage(stageToShow) {

    document.querySelectorAll("#page4 .surprise-stage")
        .forEach(stage => {
            stage.classList.add("hidden");
        });

    stageToShow.classList.remove("hidden");
}


/* =================================
   STAGE 1: BLOW THE CANDLES
================================= */

const blowCandlesButton =
    document.getElementById("blowCandles");

const candleStage =
    document.getElementById("candleStage");

const videoStage =
    document.getElementById("videoStage");

const birthdayVideo =
    document.getElementById("birthdayVideo");

if (blowCandlesButton) {

    blowCandlesButton.addEventListener("click", function () {

        // Turn off the candles
        document.querySelectorAll(".candle").forEach(candle => {
            candle.classList.add("blown-out");
        });

        // Show birthday video stage
        showSurpriseStage(videoStage);

        // Play video
        if (birthdayVideo) {

            birthdayVideo.currentTime = 0;

            const playPromise = birthdayVideo.play();

            if (playPromise !== undefined) {

                playPromise.catch(() => {
                    // Show video controls if autoplay fails
                    birthdayVideo.controls = true;
                });

            }
        }

    });
}


/* =================================
   STAGE 2: VIDEO FINISHED
================================= */

if (birthdayVideo) {

    birthdayVideo.addEventListener("ended", function () {

        // Move to cake-cutting stage
        showSurpriseStage(
            document.getElementById("cakeStage")
        );

    });

    birthdayVideo.addEventListener("error", function () {
        console.error("Birthday video could not be loaded.");
    });

}


/* =================================
   STAGE 3: CUT THE CAKE
================================= */

const cutCakeButton =
    document.getElementById("cutCake");

const cakeMessage =
    document.getElementById("cakeMessage");

let cakeAlreadyCut = false;

if (cutCakeButton) {

    cutCakeButton.addEventListener("click", function () {

        if (cakeAlreadyCut) return;

        cakeAlreadyCut = true;

        // Start cake-cutting animation
        cutCakeButton.classList.add("cake-cut-animation");

        // Show birthday message
        if (cakeMessage) {
            cakeMessage.classList.remove("hidden");
        }

        // Show gift stage after celebration
        setTimeout(() => {

            showSurpriseStage(
                document.getElementById("giftStage")
            );

        }, 2500);

    });

}


/* =================================
   STAGE 4: OPEN PROMISE GIFTS
================================= */

const giftBoxes =
    document.querySelectorAll(".gift-box");

let openedGifts = new Set();

giftBoxes.forEach(giftBox => {

    giftBox.addEventListener("click", function () {

        const giftNumber = this.dataset.gift;

        const promise = document.getElementById(
            "giftPromise" + giftNumber
        );

        if (!promise) return;

        // Open the gift
        promise.classList.toggle("hidden");

        this.classList.toggle("gift-opened");

        if (promise.classList.contains("hidden")) {
            openedGifts.delete(giftNumber);
        } else {
            openedGifts.add(giftNumber);
        }

        // Show final surprise after all gifts are opened
        if (openedGifts.size === 3) {

            document.getElementById(
                "finalSurprise"
            ).classList.remove("hidden");

        } else {

            document.getElementById(
                "finalSurprise"
            ).classList.add("hidden");

        }

    });

});

/* =================================
   BACKGROUND BIRTHDAY MUSIC
================================= */

const backgroundMusic = document.getElementById("backgroundMusic");

if (backgroundMusic) {
    backgroundMusic.volume = 0.5;

    document.querySelectorAll("#page1 .next-btn").forEach(button => {
        button.addEventListener("click", function () {
            backgroundMusic.play().catch(error => {
                console.log("Music playback needs user interaction:", error);
            });
        });
    });
}
