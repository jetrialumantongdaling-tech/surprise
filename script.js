/* =========================================
   BIRTHDAY SURPRISE
   SCRIPT.JS
========================================= */

document.addEventListener("DOMContentLoaded", function () {


    /* =====================================
       ELEMENTS
    ====================================== */

    const loader =
        document.getElementById("loader");

    const opening =
        document.getElementById("opening");

    const mainContent =
        document.getElementById("mainContent");

    const gift =
        document.getElementById("gift");

    const openGiftButton =
        document.getElementById("openGiftButton");


    /* =====================================
       LOADING
    ====================================== */

    window.addEventListener("load", function () {

        setTimeout(function () {

            if (loader) {

                loader.classList.add("hide");

            }

        }, 500);

    });


    /* =====================================
       OPEN GIFT
    ====================================== */

    if (openGiftButton) {

        openGiftButton.addEventListener(
            "click",
            function () {

                if (gift) {

                    gift.classList.add("open");

                }

                openGiftButton.disabled = true;


                setTimeout(function () {

                    opening.style.opacity = "0";

                    opening.style.transform =
                        "scale(1.04)";


                    setTimeout(function () {

                        opening.remove();

                        mainContent.classList.remove(
                            "hidden"
                        );

                        startReveal();

                    }, 800);


                }, 700);

            }
        );

    }


    /* =====================================
       SCROLL REVEAL
    ====================================== */

    function startReveal() {

        const revealElements =
            document.querySelectorAll(
                ".reveal"
            );


        if (!("IntersectionObserver" in window)) {

            revealElements.forEach(
                function (element) {

                    element.classList.add(
                        "visible"
                    );

                }
            );

            return;

        }


        const observer =
            new IntersectionObserver(
                function (entries) {

                    entries.forEach(
                        function (entry) {

                            if (
                                entry.isIntersecting
                            ) {

                                entry.target.classList.add(
                                    "visible"
                                );

                                observer.unobserve(
                                    entry.target
                                );

                            }

                        }
                    );

                },
                {
                    threshold: 0.1
                }
            );


        revealElements.forEach(
            function (element) {

                observer.observe(element);

            }
        );

    }


    /* =====================================
       BIRTHDAY CARD
    ====================================== */

    const birthdayCard =
        document.getElementById(
            "birthdayCardElement"
        );


    const openCardButton =
        document.getElementById(
            "openCardButton"
        );


    const typingText =
        document.getElementById(
            "typingText"
        );


    const birthdayMessage =
        "Selamat ulang tahun! 🎂 " +
        "Semoga di umur yang baru ini " +
        "semakin banyak hal baik yang datang " +
        "ke hidup kamu. Semoga apa yang " +
        "sedang kamu usahakan bisa berjalan " +
        "dengan baik dan semoga kamu selalu " +
        "dikelilingi orang-orang baik. " +
        "Tetap semangat dan jangan lupa bahagia. ❤️";


    let cardAlreadyOpened = false;


    if (
        birthdayCard &&
        openCardButton &&
        typingText
    ) {

        openCardButton.addEventListener(
            "click",
            function () {

                birthdayCard.classList.add(
                    "open"
                );


                if (!cardAlreadyOpened) {

                    cardAlreadyOpened = true;


                    typeWriter(
                        typingText,
                        birthdayMessage,
                        28
                    );

                }


                createSparkles(
                    openCardButton
                );

            }
        );

    }


    /* =====================================
       TYPEWRITER
    ====================================== */

    function typeWriter(
        element,
        text,
        speed
    ) {

        element.textContent = "";

        let index = 0;


        function write() {

            if (
                index <
                text.length
            ) {

                element.textContent +=
                    text.charAt(index);

                index++;

                setTimeout(
                    write,
                    speed
                );

            }

        }


        write();

    }


    /* =====================================
       GALLERY
    ====================================== */

    const galleryItems =
        document.querySelectorAll(
            ".gallery-item"
        );


    const lightbox =
        document.getElementById(
            "lightbox"
        );


    const lightboxImage =
        document.getElementById(
            "lightboxImage"
        );


    const lightboxCaption =
        document.getElementById(
            "lightboxCaption"
        );


    const closeLightbox =
        document.getElementById(
            "closeLightbox"
        );


    const previousPhoto =
        document.getElementById(
            "previousPhoto"
        );


    const nextPhoto =
        document.getElementById(
            "nextPhoto"
        );


    let currentPhotoIndex = 0;


    const photoList = [];


    galleryItems.forEach(
        function (item) {

            const image =
                item.querySelector("img");


            const overlay =
                item.querySelector(
                    ".gallery-overlay"
                );


            if (image) {

                photoList.push({

                    src: image.getAttribute(
                        "src"
                    ),

                    alt:
                        image.getAttribute(
                            "alt"
                        ),

                    caption:
                        overlay
                            ? overlay.textContent.trim()
                            : ""

                });

            }

        }
    );


    function showPhoto(index) {

        if (photoList.length === 0) {

            return;

        }


        if (index < 0) {

            index =
                photoList.length - 1;

        }


        if (
            index >=
            photoList.length
        ) {

            index = 0;

        }


        currentPhotoIndex = index;


        lightboxImage.src =
            photoList[index].src;


        lightboxImage.alt =
            photoList[index].alt;


        lightboxCaption.textContent =
            photoList[index].caption;

    }


    function openLightbox(index) {

        showPhoto(index);

        lightbox.classList.remove(
            "hidden"
        );

        document.body.classList.add(
            "no-scroll"
        );

    }


    function closeLightboxFunction() {

        lightbox.classList.add(
            "hidden"
        );

        document.body.classList.remove(
            "no-scroll"
        );

    }


    galleryItems.forEach(
        function (item, index) {

            item.addEventListener(
                "click",
                function () {

                    openLightbox(index);

                }
            );

        }
    );


    if (closeLightbox) {

        closeLightbox.addEventListener(
            "click",
            closeLightboxFunction
        );

    }


    if (previousPhoto) {

        previousPhoto.addEventListener(
            "click",
            function () {

                showPhoto(
                    currentPhotoIndex - 1
                );

            }
        );

    }


    if (nextPhoto) {

        nextPhoto.addEventListener(
            "click",
            function () {

                showPhoto(
                    currentPhotoIndex + 1
                );

            }
        );

    }


    if (lightbox) {

        lightbox.addEventListener(
            "click",
            function (event) {

                if (
                    event.target ===
                    lightbox
                ) {

                    closeLightboxFunction();

                }

            }
        );

    }


    /* =====================================
       KEYBOARD LIGHTBOX
    ====================================== */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                !lightbox ||
                lightbox.classList.contains(
                    "hidden"
                )
            ) {

                return;

            }


            if (
                event.key ===
                "Escape"
            ) {

                closeLightboxFunction();

            }


            if (
                event.key ===
                "ArrowLeft"
            ) {

                showPhoto(
                    currentPhotoIndex - 1
                );

            }


            if (
                event.key ===
                "ArrowRight"
            ) {

                showPhoto(
                    currentPhotoIndex + 1
                );

            }

        }
    );


    /* =====================================
       MINI GAME
    ====================================== */

    const gameArea =
        document.getElementById(
            "gameArea"
        );


    const gameStart =
        document.getElementById(
            "gameStart"
        );


    const startGameButton =
        document.getElementById(
            "startGameButton"
        );


    const scoreElement =
        document.getElementById(
            "score"
        );


    const gameComplete =
        document.getElementById(
            "gameComplete"
        );


    let gameScore = 0;

    let gameRunning = false;

    let gameInterval = null;


    if (startGameButton) {

        startGameButton.addEventListener(
            "click",
            startGame
        );

    }


    function startGame() {

        gameScore = 0;

        gameRunning = true;


        scoreElement.textContent =
            gameScore;


        if (gameStart) {

            gameStart.classList.add(
                "hidden"
            );

        }


        if (gameComplete) {

            gameComplete.classList.add(
                "hidden"
            );

        }


        clearInterval(
            gameInterval
        );


        gameInterval =
            setInterval(
                createHeart,
                900
            );


        createHeart();

        createHeart();

    }


    function createHeart() {

        if (
            !gameRunning ||
            !gameArea
        ) {

            return;

        }


        const heart =
            document.createElement(
                "button"
            );


        heart.className =
            "heart-target";


        heart.type =
            "button";


        heart.textContent =
            "♥";


        heart.setAttribute(
            "aria-label",
            "Catch heart"
        );


        const areaWidth =
            gameArea.clientWidth;


        const areaHeight =
            gameArea.clientHeight;


        const maxLeft =
            Math.max(
                10,
                areaWidth - 55
            );


        const maxTop =
            Math.max(
                10,
                areaHeight - 65
            );


        heart.style.left =
            Math.random() *
            maxLeft +
            "px";


        heart.style.top =
            Math.random() *
            maxTop +
            "px";


        heart.addEventListener(
            "click",
            function () {

                if (!gameRunning) {

                    return;

                }


                gameScore++;


                scoreElement.textContent =
                    gameScore;


                createSparkles(
                    heart
                );


                heart.remove();


                if (
                    gameScore >= 5
                ) {

                    completeGame();

                }

            }
        );


        gameArea.appendChild(
            heart
        );


        setTimeout(
            function () {

                if (
                    heart &&
                    heart.parentNode
                ) {

                    heart.remove();

                }

            },
            2500
        );

    }


    function completeGame() {

        gameRunning = false;


        clearInterval(
            gameInterval
        );


        const hearts =
            document.querySelectorAll(
                ".heart-target"
            );


        hearts.forEach(
            function (heart) {

                heart.remove();

            }
        );


        if (gameComplete) {

            gameComplete.classList.remove(
                "hidden"
            );

        }


        createConfetti(100);


        showToast(
            "🎉 Kamu berhasil!"
        );

    }


    /* =====================================
       BIRTHDAY CAKE
    ====================================== */

    const cake =
        document.getElementById(
            "cake"
        );


    const flame =
        document.getElementById(
            "flame"
        );


    const wishButton =
        document.getElementById(
            "wishButton"
        );


    const wishMessage =
        document.getElementById(
            "wishMessage"
        );


    let wishDone = false;


    function makeWish() {

        if (wishDone) {

            return;

        }


        wishDone = true;


        if (cake) {

            cake.classList.add(
                "extinguished"
            );

        }


        if (wishMessage) {

            wishMessage.classList.remove(
                "hidden"
            );

        }


        createConfetti(50);

        showToast(
            "✨ Wish made!"
        );

    }


    if (wishButton) {

        wishButton.addEventListener(
            "click",
            makeWish
        );

    }


    if (flame) {

        flame.addEventListener(
            "click",
            makeWish
        );

    }


    /* =====================================
       FINAL SURPRISE
    ====================================== */

    const finalButton =
        document.getElementById(
            "finalButton"
        );


    const finalContent =
        document.getElementById(
            "finalContent"
        );


    if (
        finalButton &&
        finalContent
    ) {

        finalButton.addEventListener(
            "click",
            function () {

                finalButton.classList.add(
                    "hidden"
                );


                finalContent.classList.remove(
                    "hidden"
                );


                createConfetti(150);


                showToast(
                    "🎂 Happy Birthday!"
                );


                setTimeout(
                    function () {

                        finalContent.scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });

                    },
                    300
                );

            }
        );

    }


    /* =====================================
       CONFETTI
    ====================================== */

    function createConfetti(amount) {

        const colors = [

            "#ff8eaf",

            "#b8a7e8",

            "#a8dfee",

            "#f3c765",

            "#8fd5b4"

        ];


        for (
            let i = 0;
            i < amount;
            i++
        ) {

            const piece =
                document.createElement(
                    "span"
                );


            piece.style.position =
                "fixed";


            piece.style.zIndex =
                "99999";


            piece.style.pointerEvents =
                "none";


            piece.style.left =
                Math.random() *
                100 +
                "vw";


            piece.style.top =
                "-20px";


            piece.style.width =
                6 +
                Math.random() *
                7 +
                "px";


            piece.style.height =
                10 +
                Math.random() *
                10 +
                "px";


            piece.style.background =
                colors[
                    Math.floor(
                        Math.random() *
                        colors.length
                    )
                ];


            piece.style.borderRadius =
                Math.random() > .5
                    ? "50%"
                    : "2px";


            piece.style.transform =
                "rotate(" +
                Math.random() *
                360 +
                "deg)";


            piece.style.animation =
                "confettiFall 3s linear forwards";


            piece.style.animationDelay =
                Math.random() *
                .8 +
                "s";


            document.body.appendChild(
                piece
            );


            setTimeout(
                function () {

                    piece.remove();

                },
                4000
            );

        }

    }


    /* =====================================
       SPARKLES
    ====================================== */

    function createSparkles(element) {

        if (!element) {

            return;

        }


        const rect =
            element.getBoundingClientRect();


        for (
            let i = 0;
            i < 10;
            i++
        ) {

            const sparkle =
                document.createElement(
                    "span"
                );


            sparkle.textContent =
                Math.random() > .5
                    ? "✦"
                    : "✧";


            sparkle.style.position =
                "fixed";


            sparkle.style.zIndex =
                "99999";


            sparkle.style.pointerEvents =
                "none";


            sparkle.style.left =
                rect.left +
                rect.width / 2 +
                "px";


            sparkle.style.top =
                rect.top +
                rect.height / 2 +
                "px";


            sparkle.style.color =
                "#f3c765";


            sparkle.style.fontSize =
                14 +
                Math.random() *
                14 +
                "px";


            sparkle.style.transition =
                "transform .7s ease, opacity .7s ease";


            document.body.appendChild(
                sparkle
            );


            requestAnimationFrame(
                function () {

                    const x =
                        (Math.random() - .5) *
                        160;


                    const y =
                        (Math.random() - .5) *
                        160;


                    sparkle.style.transform =
                        "translate(" +
                        x +
                        "px," +
                        y +
                        "px) scale(1.5)";


                    sparkle.style.opacity =
                        "0";

                }
            );


            setTimeout(
                function () {

                    sparkle.remove();

                },
                800
            );

        }

    }


    /* =====================================
       TOAST
    ====================================== */

    const toast =
        document.getElementById(
            "toast"
        );


    let toastTimer = null;


    function showToast(message) {

        if (!toast) {

            return;

        }


        toast.textContent =
            message;


        toast.classList.add(
            "show"
        );


        clearTimeout(
            toastTimer
        );


        toastTimer =
            setTimeout(
                function () {

                    toast.classList.remove(
                        "show"
                    );

                },
                2200
            );

    }


    /* =====================================
       INITIAL
    ====================================== */

    startReveal();

});