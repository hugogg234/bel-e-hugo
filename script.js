
// ========================================
// NOSSO 2027 — HUGO & BEL
// ========================================


// 1. ABRIR A SURPRESA

const openButton = document.getElementById("openButton");
const experience = document.getElementById("experience");

openButton.addEventListener("click", () => {

    experience.classList.remove("hidden");

    document.getElementById("carta").scrollIntoView({
        behavior: "smooth"
    });

});


// 2. CONTAGEM REGRESSIVA PARA 2027

function updateCountdown() {

    const now = new Date();

    const newYear = new Date(2027, 0, 1, 0, 0, 0);

    const difference = newYear - now;

    if (difference <= 0) {

        document.querySelector(".countdown-section h2").textContent =
            "Feliz Ano Novo, meu amor!";

        document.querySelector(".countdown-message").textContent =
            "Que 2027 seja um ano maravilhoso para nós! ❤️";

        document.getElementById("countdown").style.display = "none";

        return;

    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}

updateCountdown();

setInterval(updateCountdown, 1000);


// 3. MÚSICA

const music = document.getElementById("music");

const musicButton = document.getElementById("musicButton");

const musicText = document.getElementById("musicText");

musicButton.addEventListener("click", async () => {

    try {

        if (music.paused) {

            await music.play();

            musicText.textContent = "Pausar música";

        } else {

            music.pause();

            musicText.textContent = "Nossa música";

        }

    } catch (error) {

        musicText.textContent = "Adicione musica.mp3";

        console.log("Não foi possível tocar a música:", error);

    }

});


// 4. PARTÍCULAS BRILHANTES

const particleCanvas = document.getElementById("particles");

const particleContext = particleCanvas.getContext("2d");

let particles = [];

function resizeParticleCanvas() {

    particleCanvas.width = window.innerWidth;

    particleCanvas.height = window.innerHeight;

}

resizeParticleCanvas();

window.addEventListener("resize", resizeParticleCanvas);


function createParticles() {

    particles = [];

    for (let i = 0; i < 85; i++) {

        particles.push({

            x: Math.random() * particleCanvas.width,

            y: Math.random() * particleCanvas.height,

            radius: Math.random() * 1.8 + 0.3,

            speed: Math.random() * 0.35 + 0.1,

            opacity: Math.random()

        });

    }

}

createParticles();


function animateParticles() {

    particleContext.clearRect(
        0,
        0,
        particleCanvas.width,
        particleCanvas.height
    );

    particles.forEach(particle => {

        particle.y -= particle.speed;

        particle.opacity += (Math.random() - 0.5) * 0.03;

        particle.opacity = Math.max(
            0.15,
            Math.min(1, particle.opacity)
        );

        if (particle.y < 0) {

            particle.y = particleCanvas.height;

            particle.x = Math.random() * particleCanvas.width;

        }

        particleContext.beginPath();

        particleContext.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        particleContext.fillStyle =
            `rgba(214, 180, 119, ${particle.opacity})`;

        particleContext.fill();

    });

    requestAnimationFrame(animateParticles);

}

animateParticles();


// 5. FOGOS DE ARTIFÍCIO

const fireworkCanvas = document.getElementById("fireworks");

const fireworkContext = fireworkCanvas.getContext("2d");

function resizeFireworks() {

    fireworkCanvas.width = window.innerWidth;

    fireworkCanvas.height = window.innerHeight;

}

resizeFireworks();

window.addEventListener("resize", resizeFireworks);


let fireworks = [];

function createFirework(x, y) {

    const colors = [
        "#ffd27d",
        "#ff6481",
        "#ffffff",
        "#e7a1ad",
        "#d6b477"
    ];

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    for (let i = 0; i < 65; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 5 + 1;

        fireworks.push({

            x: x,

            y: y,

            vx: Math.cos(angle) * speed,

            vy: Math.sin(angle) * speed,

            alpha: 1,

            color: color,

            size: Math.random() * 2 + 1

        });

    }

}


function animateFireworks() {

    fireworkContext.clearRect(
        0,
        0,
        fireworkCanvas.width,
        fireworkCanvas.height
    );

    fireworks = fireworks.filter(particle => particle.alpha > 0);

    fireworks.forEach(particle => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.vy += 0.035;

        particle.vx *= 0.99;

        particle.alpha -= 0.012;

        fireworkContext.globalAlpha = particle.alpha;

        fireworkContext.fillStyle = particle.color;

        fireworkContext.beginPath();

        fireworkContext.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        fireworkContext.fill();

    });

    fireworkContext.globalAlpha = 1;

    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// 6. BOTÃO DA SURPRESA FINAL

document.getElementById("fireworkButton").addEventListener(
    "click",
    () => {

        const button = document.getElementById("fireworkButton");

        button.textContent = "Feliz 2027, Bel! ❤️";

        for (let i = 0; i < 8; i++) {

            setTimeout(() => {

                const x = Math.random() * window.innerWidth;

                const y = Math.random() *
                    (window.innerHeight * 0.65) +
                    50;

                createFirework(x, y);

            }, i * 350);

        }

    }
);
