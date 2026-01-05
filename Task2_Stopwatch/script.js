class Stopwatch {
    constructor(display, lapsContainer) {
        this.display = display;
        this.lapsContainer = lapsContainer;

        this.startTime = 0;
        this.elapsedTime = 0;
        this.intervalId = null;
    }

    start() {
        if (this.intervalId) return;

        this.startTime = Date.now() - this.elapsedTime;
        this.intervalId = setInterval(() => this.update(), 10);
    }

    stop() {
        clearInterval(this.intervalId);
        this.intervalId = null;
    }

    reset() {
        this.stop();
        this.elapsedTime = 0;
        this.display.textContent = "00 : 00 : 00 : 00";
        this.lapsContainer.innerHTML = "";
    }

    lap() {
        if (!this.intervalId) return;

        const li = document.createElement("li");
        li.textContent = this.display.textContent;
        this.lapsContainer.appendChild(li);
    }

    update() {
        this.elapsedTime = Date.now() - this.startTime;

        let ms = Math.floor((this.elapsedTime % 1000) / 10);
        let sec = Math.floor((this.elapsedTime / 1000) % 60);
        let min = Math.floor((this.elapsedTime / (1000 * 60)) % 60);
        let hr  = Math.floor(this.elapsedTime / (1000 * 60 * 60));

        this.display.textContent = 
            `${this.pad(hr)} : ${this.pad(min)} : ${this.pad(sec)} : ${this.pad(ms)}`;
    }

    pad(value) {
        return value.toString().padStart(2, "0");
    }
}

/* ---------- App Initialization ---------- */

const stopwatch = new Stopwatch(
    document.getElementById("display"),
    document.getElementById("laps")
);

document.getElementById("start").addEventListener("click", () => stopwatch.start());
document.getElementById("stop").addEventListener("click", () => stopwatch.stop());
document.getElementById("reset").addEventListener("click", () => stopwatch.reset());
document.getElementById("lap").addEventListener("click", () => stopwatch.lap());
