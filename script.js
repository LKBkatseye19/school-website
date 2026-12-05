// index.html (Home Screen)
function CHARGE(){
    window.alert("CHARGE YOUR CHROMBOOK OR IPAD NOW!!!!!!!")
} 

function NICE(){
    window.alert("good job remembering!!")
}


function BookY(){
    window.alert("okay just put the due date and the book name in the book")
} 

function BookN(){
    window.alert("okay cool just skip the the things below")
}

// index2.html (Homework Helper)
// Timer
const initialSeconds = 0;
let totalSeconds = initialSeconds;
let countdown = null; // holds the interval ID, null means "not running"

const timerElement = document.getElementById('timer');
const startButton = document.getElementById('start');
const stopButton = document.getElementById('stop');
const resetButton = document.getElementById('reset');

const upButton = document.getElementById('up');
const downButton = document.getElementById('down');

function render() {
    let minutes = Math.floor(totalSeconds / 60);
    let seconds = totalSeconds % 60;
    if (seconds < 10) seconds = '0' + seconds;
    if (minutes < 10) minutes = '0' + minutes;
    timerElement.innerHTML = minutes + ':' + seconds;
}

function updateTimer() {
if (totalSeconds <= 0) {
    stopTimer();
    timerElement.innerHTML = "Time's up!";
    return;
}
totalSeconds--;
render();
}

function startTimer() {
    if (countdown !== null) return;      // already running, don't start a second interval
    if (totalSeconds <= 0) return;       // nothing left to count down
    countdown = setInterval(updateTimer, 1000);
}

function stopTimer() {
    clearInterval(countdown);
    countdown = null;
}

function resetTimer() {
    stopTimer();
    totalSeconds = initialSeconds;
    render();
}
render();

function increaseTimer() {
    totalSeconds += 60; // Add 1 minute
    render();
};

function decreaseTimer() {
    if (totalSeconds >= 60) {
        totalSeconds -= 60; // Remove 1 minute
        render();
    }
};

startButton.addEventListener('click', startTimer);
stopButton.addEventListener('click', stopTimer);
resetButton.addEventListener('click', resetTimer);
upButton.addEventListener('click', increaseTimer);
downButton.addEventListener('click', decreaseTimer);

// Stopwatch
let elapsedSeconds = 0;
let stopwatchInterval = null; // null means "not running"

const stopwatchElement = document.getElementById('stopwatch');
const start1 = document.getElementById('start1');
const stop1 = document.getElementById('stop1');
const reset1 = document.getElementById('reset1');

function renderStopwatch() {
let minutes = Math.floor(elapsedSeconds / 60);
let seconds = elapsedSeconds % 60;
    if (minutes < 10) minutes = '0' + minutes;
    if (seconds < 10) seconds = '0' + seconds;
    stopwatchElement.textContent = minutes + ':' + seconds;
}

function tickStopwatch() {
    elapsedSeconds++;
    renderStopwatch();
}

function startStopwatch() {
if (stopwatchInterval !== null) return; // already running
    stopwatchInterval = setInterval(tickStopwatch, 1000);
}

function stopStopwatch() {
    clearInterval(stopwatchInterval);
    stopwatchInterval = null;
}

function resetStopwatch() {
    stopStopwatch();
    elapsedSeconds = 0;
    renderStopwatch();
}

start1.addEventListener('click', startStopwatch);
stop1.addEventListener('click', stopStopwatch);
reset1.addEventListener('click', resetStopwatch);

// Music
const sounds = [];

document.querySelectorAll('.sound').forEach(function (button) {
    const audio = new Audio(button.dataset.src);
    audio.loop = true;
    sounds.push({ audio: audio, button: button });

    button.addEventListener('click', function () {
        toggleSound(audio, button);
    });
});

function stopAllSounds() {
    sounds.forEach(function (sound) {
        sound.audio.pause();
        sound.button.classList.remove('playing');
    });
}

function toggleSound(audio, button) {
    if (audio.paused) {
        stopAllSounds();          // silence everything else first
        audio.play();
        button.classList.add('playing');
    } else {
        audio.pause();
        button.classList.remove('playing');
    }
}

const saveBtn = document.getElementById("save1");
const loadBtn = document.getElementById("load");
const fields = document.querySelectorAll(".save");

// Save all fields into an array by their position
saveBtn.addEventListener("click", () => {
    const formData = [];

    fields.forEach(field => {
        formData.push(field.value);
    });

    localStorage.setItem("savedFormData", JSON.stringify(formData));
    alert("All fields saved!");
});

// Load saved array back into each input by position
loadBtn.addEventListener("click", () => {
    const savedString = localStorage.getItem("savedFormData");

    if (!savedString) {
        alert("No saved data found.");
        return;
    }

    const formData = JSON.parse(savedString);

    fields.forEach((field, index) => {
        if (formData[index] !== undefined) {
            field.value = formData[index];
        }
    });
});