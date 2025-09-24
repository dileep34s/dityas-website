// Common functions and utilities
let currentAudio = null;

// Feedback system
function showFeedback(message, duration = 2000) {
    const feedback = document.createElement('div');
    feedback.className = 'feedback';
    feedback.textContent = message;
    document.body.appendChild(feedback);
    
    setTimeout(() => {
        feedback.remove();
    }, duration);
}

// Sound effects
function playClickSound() {
    // Create a simple beep sound using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.1);
}

function playSuccessSound() {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.value = 1000;
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
}

// ==========================================
// === UPDATED SPEECH SYNTHESIS SECTION ===
// ==========================================
let voices = [];
const voiceSelect = document.querySelector('#voice-select');

// This function gets all available voices from the browser and adds them to the dropdown
function populateVoiceList() {
    if (typeof speechSynthesis === 'undefined') {
        return;
    }
    voices = speechSynthesis.getVoices();
    if (!voiceSelect) return;

    voiceSelect.innerHTML = '';
    for (let i = 0; i < voices.length; i++) {
        const option = document.createElement('option');
        option.textContent = `${voices[i].name} (${voices[i].lang})`;
        option.setAttribute('data-lang', voices[i].lang);
        option.setAttribute('data-name', voices[i].name);
        voiceSelect.appendChild(option);
    }

    // Set the selected voice from localStorage if it exists
    const savedVoiceName = localStorage.getItem('ditya_voice');
    if (savedVoiceName) {
        for (let i = 0; i < voiceSelect.options.length; i++) {
            if (voiceSelect.options[i].getAttribute('data-name') === savedVoiceName) {
                voiceSelect.selectedIndex = i;
                break;
            }
        }
    }
}

// The new speakText function uses the selected voice
function speakText(text, rate = 0.9, pitch = 1.1) {
    if ('speechSynthesis' in window) {
        // Cancel any ongoing speech
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = rate;
        utterance.pitch = pitch;
        utterance.volume = 1.0;
        
        // Find the selected voice from the dropdown
        const selectedOption = voiceSelect ? voiceSelect.selectedOptions[0] : null;
        const selectedVoiceName = selectedOption ? selectedOption.getAttribute('data-name') : null;
        
        if (selectedVoiceName) {
            const voice = voices.find(v => v.name === selectedVoiceName);
            if (voice) {
                utterance.voice = voice;
            }
        }
        // If no voice is selected, the browser will use its default voice.
        
        window.speechSynthesis.speak(utterance);
    }
}
// ==========================================
// === END OF UPDATED SECTION ===
// ==========================================

// Generate random encouraging messages
const encouragingMessages = [
    "Great job Ditya! 🎉",
    "Well done! 🌟",
    "Amazing work! ⭐",
    "You're doing fantastic! 🎈",
    "Super job! 🦋",
    "Excellent! 🌈",
    "You're so smart! 🎨",
    "Wonderful! 🌸",
    "Keep it up! 💖",
    "Brilliant work! ✨"
];

function getRandomEncouragement() {
    return encouragingMessages[Math.floor(Math.random() * encouragingMessages.length)];
}

// Animation helpers
function animateElement(element, animationClass, duration = 1000) {
    element.classList.add(animationClass);
    setTimeout(() => {
        element.classList.remove(animationClass);
    }, duration);
}

// Local storage helpers for progress tracking
function saveProgress(section, activity, score) {
    const progress = JSON.parse(localStorage.getItem('ditya_progress') || '{}');
    if (!progress[section]) progress[section] = {};
    progress[section][activity] = {
        score: score,
        date: new Date().toISOString()
    };
    localStorage.setItem('ditya_progress', JSON.stringify(progress));
}

function getProgress(section, activity) {
    const progress = JSON.parse(localStorage.getItem('ditya_progress') || '{}');
    return progress[section] && progress[section][activity] ? progress[section][activity] : null;
}

// Utility functions
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function getRandomItems(array, count) {
    const shuffled = shuffleArray(array);
    return shuffled.slice(0, count);
}


document.addEventListener('DOMContentLoaded', () => {
    // Add click sound to all buttons
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'BUTTON') {
            playClickSound();
        }
    });

    // === NEW LOGIC TO INITIALIZE VOICE SELECTOR ===
    // This is needed because browsers load voices asynchronously
    if (typeof speechSynthesis !== 'undefined' && speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = populateVoiceList;
    }
    populateVoiceList(); // Call it once in case voices are already loaded

    if (voiceSelect) {
        voiceSelect.addEventListener('change', () => {
            const selectedVoiceName = voiceSelect.selectedOptions[0].getAttribute('data-name');
            localStorage.setItem('ditya_voice', selectedVoiceName);
            // Optional: Speak a sample text to test the new voice
            speakText("Hello Ditya!");
        });
    }
    // === END OF NEW LOGIC ===
});