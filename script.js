// Mode state
let currentMode = 'stopwatch'; // 'stopwatch' | 'timer'

// Stopwatch variables
let seconds = 0;
let tens = 0;
let minutes = 0;
let interval = null;
let isRunning = false;
let lapCount = 0;
let lapTimes = [];

// Timer variables
let timerInterval = null;
let timerRunning = false;
let timerRemainingMs = 0;
let timerInitialMs = 0;

// DOM elements
const minutesDisplay = document.querySelector('.minutes');
const secondsDisplay = document.querySelector('.seconds');
const tensDisplay = document.querySelector('.tens');
const statusText = document.querySelector('.status-text');
const btnStart = document.querySelector('.btn-start');
const btnStop = document.querySelector('.btn-stop');
const btnLap = document.querySelector('.btn-lap');
const btnReset = document.querySelector('.btn-reset');
const lapList = document.getElementById('lapList');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const body = document.body;
const modeSwitch = document.querySelector('.mode-switch');
const modeButtons = document.querySelectorAll('.mode-btn');
const stopwatchControls = document.querySelector('.stopwatch-controls');
const timerControls = document.querySelector('.timer-controls');
const timerInputs = document.querySelector('.timer-inputs');
const timerMinutesInput = document.getElementById('timerMinutes');
const timerSecondsInput = document.getElementById('timerSeconds');
const timerStartBtn = document.querySelector('.btn-timer-start');
const timerPauseBtn = document.querySelector('.btn-timer-pause');
const timerResetBtn = document.querySelector('.btn-timer-reset');
const inputButtons = document.querySelectorAll('.input-btn');
const timerContainer = document.querySelector('.timer-container');
const lapSection = document.querySelector('.lap-list-container');

// Initialize theme from localStorage
function initTheme() {
    const savedTheme = localStorage.getItem('stopwatchTheme');
    if (savedTheme === 'light') {
        body.classList.add('light-mode');
        themeIcon.textContent = '☀️';
    } else {
        body.classList.remove('light-mode');
        themeIcon.textContent = '🌙';
    }
}

// Toggle theme
function toggleTheme() {
    body.classList.toggle('light-mode');
    const isLightMode = body.classList.contains('light-mode');
    themeIcon.textContent = isLightMode ? '☀️' : '🌙';
    localStorage.setItem('stopwatchTheme', isLightMode ? 'light' : 'dark');
}

// Update stopwatch display
function updateDisplay() {
    minutesDisplay.textContent = String(minutes).padStart(2, '0');
    secondsDisplay.textContent = String(seconds).padStart(2, '0');
    tensDisplay.textContent = String(tens).padStart(2, '0');
}

// Update display using milliseconds (for timer)
function updateDisplayFromMs(ms) {
    const timeParts = millisecondsToTime(ms);
    minutesDisplay.textContent = String(timeParts.mins).padStart(2, '0');
    secondsDisplay.textContent = String(timeParts.secs).padStart(2, '0');
    tensDisplay.textContent = String(timeParts.tens).padStart(2, '0');
}

// Progress ring & pulse helpers
function setProgress(percent) {
    const safe = Math.max(0, Math.min(100, percent));
    timerContainer.style.setProperty('--progress', `${safe}%`);
}

function setRunningVisual(isOn) {
    timerContainer.classList.toggle('is-running', isOn);
}

// Convert time to total milliseconds
function timeToMilliseconds(mins, secs, tensValue) {
    return (mins * 60000) + (secs * 1000) + (tensValue * 10);
}

// Convert milliseconds back to time components
function millisecondsToTime(ms) {
    const totalTens = Math.floor(ms / 10);
    const mins = Math.floor(totalTens / 6000);
    const secs = Math.floor((totalTens % 6000) / 100);
    const tensPart = totalTens % 100;
    return { mins, secs, tens: tensPart };
}

// Format time for lap display (MM:SS:MS)
function formatLapTime(mins, secs, tensValue) {
    const minsStr = String(mins || 0).padStart(2, '0');
    const secsStr = String(secs || 0).padStart(2, '0');
    const tensStr = String(tensValue || 0).padStart(2, '0');
    return `${minsStr}:${secsStr}:${tensStr}`;
}

// Add lap time
function addLap() {
    if (!isRunning) {
        return;
    }
    
    lapCount++;
    
    // Convert current stopwatch time to milliseconds
    const currentLapTimeMs = timeToMilliseconds(minutes, seconds, tens);
    
    // Get previous lap time in milliseconds (if exists)
    const previousLapTimeMs = lapTimes.length > 0 ? lapTimes[lapTimes.length - 1].lapTimeMs : 0;
    
    // Calculate split time in milliseconds
    let splitTimeMs;
    if (lapCount === 1) {
        // For Lap 1, split time equals lap time
        splitTimeMs = currentLapTimeMs;
    } else {
        // For subsequent laps, split = current - previous
        splitTimeMs = currentLapTimeMs - previousLapTimeMs;
    }
    
    // Convert split time to components
    const splitTime = millisecondsToTime(splitTimeMs);
    
    // Convert lap time to components for display
    const lapTime = millisecondsToTime(currentLapTimeMs);
    
    // Store lap data with milliseconds
    const lapData = {
        number: lapCount,
        lapTimeMs: currentLapTimeMs,
        splitTimeMs: splitTimeMs,
        minutes: lapTime.mins,
        seconds: lapTime.secs,
        tens: lapTime.tens,
        splitMinutes: splitTime.mins,
        splitSeconds: splitTime.secs,
        splitTens: splitTime.tens
    };
    
    lapTimes.push(lapData);
    displayLaps();
}

// Find fastest and slowest lap indices based on split time
function findFastestAndSlowestLaps() {
    if (lapTimes.length === 0) {
        return { fastestIndex: -1, slowestIndex: -1 };
    }
    
    let fastestIndex = 0;
    let slowestIndex = 0;
    let fastestSplitMs = lapTimes[0].splitTimeMs;
    let slowestSplitMs = lapTimes[0].splitTimeMs;
    
    for (let i = 1; i < lapTimes.length; i++) {
        const currentSplitMs = lapTimes[i].splitTimeMs;
        
        if (currentSplitMs < fastestSplitMs) {
            fastestSplitMs = currentSplitMs;
            fastestIndex = i;
        }
        
        if (currentSplitMs > slowestSplitMs) {
            slowestSplitMs = currentSplitMs;
            slowestIndex = i;
        }
    }
    
    return { fastestIndex, slowestIndex };
}

// Display lap times
function displayLaps() {
    lapList.innerHTML = '';
    
    if (lapTimes.length === 0) {
        return;
    }
    
    const { fastestIndex, slowestIndex } = findFastestAndSlowestLaps();
    
    lapTimes.forEach((lap, index) => {
        const lapItem = document.createElement('div');
        let lapItemClass = 'lap-item';
        
        if (index === fastestIndex) {
            lapItemClass += ' lap-fastest';
        }
        if (index === slowestIndex) {
            lapItemClass += ' lap-slowest';
        }
        
        lapItem.className = lapItemClass;
        lapItem.innerHTML = `
            <div class="lap-info">
                <span class="lap-number">Lap ${lap.number}</span>
                <span class="lap-time">${formatLapTime(lap.minutes, lap.seconds, lap.tens)}</span>
            </div>
            <span class="lap-split">+${formatLapTime(lap.splitMinutes, lap.splitSeconds, lap.splitTens)}</span>
        `;
        lapList.appendChild(lapItem);
    });
    
    lapList.scrollTop = 0;
}

// Clear lap times
function clearLaps() {
    lapCount = 0;
    lapTimes = [];
    lapList.innerHTML = '';
}

// Stopwatch increment function
function incrementTimer() {
    tens++;
    
    if (tens > 99) {
        tens = 0;
        seconds++;
    }
    
    if (seconds > 59) {
        seconds = 0;
        minutes++;
    }
    
    updateDisplay();
}

// Timer helpers
function getTimerInputMs() {
    const mins = Math.max(0, Math.min(59, parseInt(timerMinutesInput.value, 10) || 0));
    const secs = Math.max(0, Math.min(59, parseInt(timerSecondsInput.value, 10) || 0));
    timerMinutesInput.value = String(mins);
    timerSecondsInput.value = String(secs);
    return timeToMilliseconds(mins, secs, 0);
}

function setTimerFromInputs() {
    timerRemainingMs = getTimerInputMs();
    timerInitialMs = timerRemainingMs;
    updateDisplayFromMs(timerRemainingMs);
    updateTimerProgress();
}

function updateTimerButtons() {
    const hasTime = timerRemainingMs > 0;
    if (timerRunning) {
        timerStartBtn.disabled = true;
        timerPauseBtn.disabled = false;
    } else {
        timerStartBtn.disabled = !hasTime;
        timerPauseBtn.disabled = true;
    }
}

function updateTimerProgress() {
    if (timerInitialMs <= 0) {
        setProgress(0);
        return;
    }
    const percent = (timerRemainingMs / timerInitialMs) * 100;
    setProgress(percent);
}

function stopTimerInterval() {
    clearInterval(timerInterval);
    timerInterval = null;
    timerRunning = false;
    setRunningVisual(false);
}

function startTimer() {
    if (timerRunning) return;
    if (timerRemainingMs <= 0) {
        setTimerFromInputs();
        if (timerRemainingMs <= 0) return;
    }
    timerInitialMs = timerRemainingMs;
    timerRunning = true;
    timerInterval = setInterval(runTimer, 10);
    setStatus('status-running', 'Running');
    timerContainer.classList.remove('pulse');
    setRunningVisual(true);
    updateTimerButtons();
}

function pauseTimer() {
    if (!timerRunning) return;
    stopTimerInterval();
    setStatus('status-paused', 'Paused');
    updateTimerButtons();
}

function resetTimer() {
    stopTimerInterval();
    timerContainer.classList.remove('pulse');
    setTimerFromInputs();
    setStatus('status-ready', 'Ready');
    setProgress(0);
    updateTimerButtons();
}

function playBeep() {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.1, ctx.currentTime);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start();
    oscillator.stop(ctx.currentTime + 0.15);
}

function runTimer() {
    timerRemainingMs -= 10;
    if (timerRemainingMs <= 0) {
        timerRemainingMs = 0;
        updateDisplayFromMs(timerRemainingMs);
        stopTimerInterval();
        setStatus('status-done', "Time's Up");
        timerContainer.classList.add('pulse');
        setProgress(0);
        playBeep();
        updateTimerButtons();
        return;
    }
    updateDisplayFromMs(timerRemainingMs);
    updateTimerProgress();
}

// Update button states based on mode
function updateButtonStates() {
    if (currentMode === 'stopwatch') {
        if (isRunning) {
            btnStart.disabled = true;
            btnStop.disabled = false;
            btnLap.disabled = false;
            setStatus('status-running', 'Running');
        } else {
            btnStart.disabled = false;
            btnStop.disabled = true;
            btnLap.disabled = true;
            setStatus('status-ready', 'Ready');
        }
    } else {
        updateTimerButtons();
    }
}

// Stopwatch events
btnStart.addEventListener('click', () => {
    if (currentMode !== 'stopwatch') return;
    if (isRunning) {
        return;
    }
    
    isRunning = true;
    interval = setInterval(incrementTimer, 10);
    setRunningVisual(true);
    updateButtonStates();
});

btnStop.addEventListener('click', () => {
    if (currentMode !== 'stopwatch') return;
    if (!isRunning) {
        return;
    }
    
    isRunning = false;
    clearInterval(interval);
    interval = null;
    setStatus('status-paused', 'Paused');
    setRunningVisual(false);
    updateButtonStates();
});

btnLap.addEventListener('click', () => {
    if (currentMode !== 'stopwatch') return;
    addLap();
});

btnReset.addEventListener('click', () => {
    if (currentMode !== 'stopwatch') return;
    isRunning = false;
    clearInterval(interval);
    interval = null;
    
    minutes = 0;
    seconds = 0;
    tens = 0;
    
    updateDisplay();
    setStatus('status-ready', 'Ready');
    clearLaps();
    setRunningVisual(false);
    updateButtonStates();
});

// Timer events
timerStartBtn.addEventListener('click', startTimer);
timerPauseBtn.addEventListener('click', pauseTimer);
timerResetBtn.addEventListener('click', resetTimer);

// Input buttons (+/-)
inputButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const targetId = btn.dataset.target;
        const input = document.getElementById(targetId);
        if (!input) return;
        const current = parseInt(input.value, 10) || 0;
        const delta = btn.classList.contains('increment') ? 1 : -1;
        let next = current + delta;
        if (next < 0) next = 0;
        if (next > 59) next = 59;
        input.value = String(next);
        setTimerFromInputs();
        updateTimerButtons();
    });
});

[timerMinutesInput, timerSecondsInput].forEach((input) => {
    input.addEventListener('input', () => {
        setTimerFromInputs();
        updateTimerButtons();
    });
});

// Mode switching
function switchMode(mode) {
    if (mode === currentMode) return;

    // Stop any running intervals
    clearInterval(interval);
    interval = null;
    isRunning = false;

    stopTimerInterval();
    timerContainer.classList.remove('pulse');
    setRunningVisual(false);
    setProgress(0);

    currentMode = mode;

    if (modeSwitch) {
        modeSwitch.classList.toggle('mode-timer', mode === 'timer');
    }

    modeButtons.forEach((btn) => {
        const isActive = btn.dataset.mode === mode;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
    });

    stopwatchControls.classList.toggle('hidden', mode !== 'stopwatch');
    lapSection.classList.toggle('hidden', mode !== 'stopwatch');
    timerControls.classList.toggle('hidden', mode !== 'timer');
    timerInputs.classList.toggle('hidden', mode !== 'timer');

    setStatus('status-ready', 'Ready');

    if (mode === 'stopwatch') {
        updateDisplay();
        updateButtonStates();
    } else {
        setTimerFromInputs();
        updateTimerProgress();
        updateTimerButtons();
    }
}

modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
        const mode = btn.dataset.mode;
        switchMode(mode);
    });
});

// Theme toggle event
themeToggle.addEventListener('click', toggleTheme);

// Status helper
function setStatus(state, label) {
    statusText.classList.remove('status-ready', 'status-running', 'status-paused', 'status-done');
    statusText.classList.add(state);
    statusText.textContent = label;
}

// Initialize display and theme
updateDisplay();
initTheme();
setTimerFromInputs();
updateTimerButtons();
updateButtonStates();
