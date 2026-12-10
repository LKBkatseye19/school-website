// ===== index.html (Home Screen) =====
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


// ===== Autosave (runs on every page) =====
// Each page saves under its own key, so pages don't overwrite each other.
const pageKey = 'school-app:' + (location.pathname.split('/').pop() || 'index.html');
const fields = document.querySelectorAll(
    'input[type="text"], input[type="checkbox"], input[type="date"], textarea'
);

function saveFields() {
    const data = [];
    fields.forEach(function (field) {
        data.push(field.type === 'checkbox' ? field.checked : field.value);
    });
    localStorage.setItem(pageKey, JSON.stringify(data));
}

function loadFields() {
    const saved = localStorage.getItem(pageKey);
    if (!saved) return;

    try {
        const data = JSON.parse(saved);
        fields.forEach(function (field, index) {
            if (data[index] === undefined) return;
            if (field.type === 'checkbox') {
                field.checked = data[index];
            } else {
                field.value = data[index];
            }
        });
    } catch (error) {
        console.error('Could not load saved data:', error);
    }
}

loadFields();                                   // fill the inputs when the page opens
document.addEventListener('input', saveFields); // save on every keystroke / checkbox click


// ===== index2.html (Homework Helper) =====
if (document.getElementById('timer')) {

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
        if (countdown !== null) return;
        if (totalSeconds <= 0) return;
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

    function increaseTimer() {
        totalSeconds += 60; // Add 1 minute
        render();
    }

    function decreaseTimer() {
        if (totalSeconds >= 60) {
            totalSeconds -= 60; // Remove 1 minute
            render();
        }
    }

    render();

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

    // Sounds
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
}
