const targetDate = new Date("2026-06-12T00:00:00+05:30");

const title = document.getElementById("countdown-title");
const countdown = document.getElementById("countdown");

function updateCountdown() {

    const now = new Date();
    const difference = targetDate - now;

    if (difference <= 0) {

        title.textContent = "HAPPY BIRTHDAY HANISHI 🎉";

        countdown.innerHTML = `
            <div style="
                font-size: clamp(2rem, 8vw, 5rem);
                font-family: 'Space Mono', monospace;
                font-weight: bold;
                padding: 40px;
            ">
                🎂 HAPPY BIRTHDAY HANISHI 🎂
            </div>
        `;

        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);