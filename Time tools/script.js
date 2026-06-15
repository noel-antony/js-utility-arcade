// DIGITAL CLOCK

let clk_time = document.getElementById("clock-time");
let clk_date = document.getElementById("clock-date");
let clk_day = document.getElementById("clock-day");

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function updateClock() {
    const today = new Date();
    console.log(today);

    const hours = String(today.getHours()).padStart(2, '0');
    const mins = String(today.getMinutes()).padStart(2, '0');
    const secs = String(today.getSeconds()).padStart(2, '0');
    const month = months[today.getMonth()];
    const year = today.getFullYear();
    const date = today.getDate();

    clk_day.textContent = days[today.getDay()];
    clk_time.textContent = `${hours}:${mins}:${secs}`;
    clk_date.textContent = `${date} ${month} ${year}`;

}

updateClock();
setInterval(updateClock, 1000);

// TIMER

let timer_running = false;
let timer_startTime = 0;
let timer_remainingTime = 0;
let timer_intervalID = null;
let timer_initialTime = 0;

const timer_minField = document.getElementById("timer-m");
const timer_secField = document.getElementById("timer-s");
const timer_msField = document.getElementById("timer-ms");
const timer_pauseButton = document.getElementById("timer-pause");
const timer_Time = document.getElementById("timer-time");

function formatTime(msTime) {
    const mins = Math.floor(msTime / 60000);
    const secs = Math.floor((msTime % 60000) / 1000);
    const ms = Math.floor((msTime % 1000) / 10);    
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(ms).padStart(2, '0')}`;
}

function startTimer() {
    if (timer_running)
        return;
    timer_initialTime =
        Number(timer_minField.value) * 60000 +
        Number(timer_secField.value) * 1000 +
        Number(timer_msField.value);
    timer_startTime = Date.now() + timer_initialTime;
    timer_remainingTime = timer_initialTime;
    timer_intervalID = setInterval(updateTimer, 10);
    timer_running = true;
}

function updateTimer() {
    timer_remainingTime = timer_startTime - Date.now();
    if (timer_remainingTime <= 0) {
        timer_running = false;
        clearInterval(timer_intervalID);
        timer_remainingTime = 0;
        timer_pauseButton.textContent = "Pause";
    }
    timer_Time.textContent = formatTime(timer_remainingTime);
}

function pauseTimer() {
    if (timer_remainingTime <= 0)
        return;
    if (timer_running) {
        clearInterval(timer_intervalID);
        timer_running = false;
        timer_pauseButton.textContent = "Resume";
    }
    else {
        timer_startTime = Date.now() + timer_remainingTime;
        timer_intervalID = setInterval(updateTimer, 10);
        timer_running = true;
        timer_pauseButton.textContent = "Pause";
    }
}

function resetTimer() {
    clearInterval(timer_intervalID);
    timer_running = false;
    timer_remainingTime = timer_initialTime;
    timer_Time.textContent = formatTime(timer_remainingTime);
    timer_pauseButton.textContent = "Pause";
}

// STOP WATCH

const sw_Time = document.getElementById("stopwatch-time");
const sw_pauseButton = document.getElementById("stopwatch-pause");

let sw_running = false;
let sw_currentTime = 0;
let sw_intervalID;

function startSW() {
    if (sw_running || sw_currentTime > 0)
        return;

    sw_intervalID = setInterval(updateSW, 10);
    sw_running = true;
}

function updateSW() {
    sw_Time.textContent = formatTime(sw_currentTime);
    sw_currentTime += 10;
}

function pauseSW() {
    if (sw_currentTime === 0)
        return;

    if (sw_running) {
        clearInterval(sw_intervalID);
        sw_running = false;
        sw_pauseButton.textContent = "Resume";
    } else {
        sw_intervalID = setInterval(updateSW, 10);
        sw_running = true;
        sw_pauseButton.textContent = "Pause";
    }
}

function resetSW() {
    clearInterval(sw_intervalID);
    sw_running = false;
    sw_currentTime = 0;
    sw_Time.textContent = formatTime(0);
    sw_pauseButton.textContent = "Pause";
}