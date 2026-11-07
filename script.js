const data = {
  startButtonHasListener: !!document.getElementById('start'),
  // We can't easily check for listeners, but we can check if the script.js might be failing due to DOM timing.
  readyState: document.readyState,
};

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


// const initialSeconds = 0;
// let totalSeconds = initialSeconds;
// let countdown = null; // holds the interval ID, null means "not running"

// const timerElement = document.getElementById('timer');
// const startButton = document.getElementById('start');
// const stopButton = document.getElementById('stop');
// const resetButton = document.getElementById('reset');

// const upButton = document.getElementById('up');
// const downButton = document.getElementById('down');

// function render() {
//     let minutes = Math.floor(totalSeconds / 60);
//     let seconds = totalSeconds % 60;
//     if (seconds < 10) seconds = '0' + seconds;
//     if (minutes < 10) minutes = '0' + minutes;
//     timerElement.textContent = minutes + ':' + seconds;
// }

// function updateTimer() {
// if (totalSeconds <= 0) {
//     stopTimer();
//     timerElement.textContent = "Time's up!";
//     return;
// }
// totalSeconds--;
// render();
// }

// function startTimer() {
//     if (countdown !== null) return;      // already running, don't start a second interval
//     if (totalSeconds <= 0) return;       // nothing left to count down
//     countdown = setInterval(updateTimer, 1000);
// }

// function stopTimer() {
//     clearInterval(countdown);
//     countdown = null;
// }

// function resetTimer() {
//     stopTimer();
//     totalSeconds = initialSeconds;
//     render();
// }
// render();

// // startButton.addEventListener('click', startTimer);
// // stopButton.addEventListener('click', stopTimer);
// // resetButton.addEventListener('click', resetTimer);


// function increaseTimer() {
//     totalSeconds += 60; // Add 1 minute
//     render();
// };

// function decreaseTimer() {
//     if (totalSeconds >= 60) {
//         totalSeconds -= 60; // Remove 1 minute
//         render();
//     }
// };