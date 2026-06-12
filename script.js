/* ===========================
   ELEMENT
=========================== */

const intro = document.getElementById("intro");
const mainContent = document.getElementById("mainContent");
const giftBox = document.getElementById("giftBox");
const music = document.getElementById("birthdayMusic");

/* ===========================
   OPEN GIFT
=========================== */

giftBox.addEventListener("click", () => {

    giftBox.style.transform =
        "rotateX(360deg) rotateY(360deg) scale(1.3)";

    setTimeout(() => {

        intro.style.display = "none";
        mainContent.style.display = "block";

        music.play().catch(() => { });

        launchFireworks();

    }, 1500);

});

/* ===========================
   COUNTDOWN
=========================== */

const targetDate =
    new Date("June 25, 2026 00:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance =
        targetDate - now;

    const days =
        Math.floor(distance /
            (1000 * 60 * 60 * 24));

    const hours =
        Math.floor(
            (distance %
                (1000 * 60 * 60 * 24))
            /
            (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (distance %
                (1000 * 60 * 60))
            /
            (1000 * 60)
        );

    const seconds =
        Math.floor(
            (distance %
                (1000 * 60))
            /
            1000
        );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}, 1000);

/* ===========================
   BALLOON
=========================== */

function createBalloon() {

    const balloon =
        document.createElement("div");

    balloon.className = "balloon";

    balloon.innerHTML = "🎈";

    balloon.style.left =
        Math.random() * 100 + "vw";

    balloon.style.animationDuration =
        (10 + Math.random() * 10) + "s";

    document.body.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    }, 20000);

}

setInterval(createBalloon, 1500);

/* ===========================
   GOLD PARTICLES
=========================== */

function createParticle() {

    const particle =
        document.createElement("div");

    particle.style.position = "fixed";
    particle.style.width = "4px";
    particle.style.height = "4px";
    particle.style.borderRadius = "50%";
    particle.style.background = "gold";

    particle.style.left =
        Math.random() * 100 + "vw";

    particle.style.top = "-10px";

    particle.style.boxShadow =
        "0 0 10px gold";

    particle.style.pointerEvents =
        "none";

    particle.style.zIndex = "-1";

    document.body.appendChild(particle);

    let pos = 0;

    const fall = setInterval(() => {

        pos += 3;

        particle.style.top =
            pos + "px";

        if (pos > window.innerHeight) {

            clearInterval(fall);
            particle.remove();

        }

    }, 20);

}

setInterval(createParticle, 50);

/* ===========================
   MINI GAME
=========================== */

let score = 0;
let gameRunning = false;

const gameArea =
    document.getElementById("gameArea");

const scoreText =
    document.getElementById("score");

document
    .getElementById("startGame")
    .addEventListener("click", startGame);

function startGame() {

    if (gameRunning) return;

    score = 0;
    scoreText.innerText = 0;

    gameRunning = true;

    let timeLeft = 30;

    const timer = setInterval(() => {

        timeLeft--;

        if (timeLeft <= 0) {

            clearInterval(timer);

            gameRunning = false;

            alert(
                "🎉 Permainan selesai!\nScore Kamu : "
                + score
            );

        }

    }, 1000);

    const spawn = setInterval(() => {

        if (!gameRunning) {

            clearInterval(spawn);
            return;

        }

        createStar();

    }, 700);

}

function createStar() {

    const star =
        document.createElement("div");

    star.className = "star";

    star.innerHTML = "⭐";

    star.style.left =
        Math.random() * 90 + "%";

    star.style.top =
        Math.random() * 80 + "%";

    star.onclick = () => {

        score++;

        scoreText.innerText = score;

        star.remove();

    };

    gameArea.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 2500);

}

/* ===========================
   FIREWORKS
=========================== */

function launchFireworks() {

    for (let i = 0; i < 10; i++) {

        setTimeout(() => {

            createFirework();

        }, i * 500);

    }

}

function createFirework() {

    const x =
        Math.random() * window.innerWidth;

    const y =
        Math.random() * window.innerHeight / 2;

    for (let i = 0; i < 40; i++) {

        const spark =
            document.createElement("div");

        spark.style.position = "fixed";

        spark.style.left = x + "px";
        spark.style.top = y + "px";

        spark.style.width = "6px";
        spark.style.height = "6px";

        spark.style.borderRadius = "50%";

        spark.style.background =
            `hsl(${Math.random() * 60 + 30},
100%,50%)`;

        spark.style.pointerEvents =
            "none";

        spark.style.zIndex = "999";

        document.body.appendChild(spark);

        const angle =
            Math.random() * Math.PI * 2;

        const distance =
            50 + Math.random() * 150;

        const dx =
            Math.cos(angle) * distance;

        const dy =
            Math.sin(angle) * distance;

        spark.animate([

            {
                transform: "translate(0,0)",
                opacity: 1
            },

            {
                transform:
                    `translate(${dx}px,${dy}px)`,

                opacity: 0
            }

        ], {

            duration: 1500,
            easing: "ease-out"

        });

        setTimeout(() => {

            spark.remove();

        }, 1500);

    }

}

/* ===========================
   THREE.JS BACKGROUND
=========================== */

const scene =
    new THREE.Scene();

const camera =
    new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

const renderer =
    new THREE.WebGLRenderer({
        alpha: true
    });

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document
    .getElementById("three-container")
    .appendChild(renderer.domElement);

const starsGeometry =
    new THREE.BufferGeometry();

const starsCount = 3000;

const positions = [];

for (let i = 0; i < starsCount; i++) {

    positions.push(
        (Math.random() - 0.5) * 2000
    );

    positions.push(
        (Math.random() - 0.5) * 2000
    );

    positions.push(
        (Math.random() - 0.5) * 2000
    );

}

starsGeometry.setAttribute(
    'position',
    new THREE.Float32BufferAttribute(
        positions,
        3
    )
);

const starsMaterial =
    new THREE.PointsMaterial({

        color: 0xffd700,
        size: 2

    });

const stars =
    new THREE.Points(
        starsGeometry,
        starsMaterial
    );

scene.add(stars);

camera.position.z = 500;

function animate() {

    requestAnimationFrame(animate);

    stars.rotation.y += 0.0008;
    stars.rotation.x += 0.0003;

    renderer.render(
        scene,
        camera
    );

}

animate();

window.addEventListener(
    "resize",
    () => {

        camera.aspect =
            window.innerWidth /
            window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

    }
);

/* ===========================
   AUTO GREETING
=========================== */

setTimeout(() => {

    console.log(
        "Happy Birthday Rahmat Gemilang"
    );

}, 3000);