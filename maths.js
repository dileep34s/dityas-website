// Enhanced maths learning functionality with comprehensive syllabus
let currentTopic = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let currentScore = 0;
let totalQuestions = 100;
let userProgress = {};

// Initialize maths activities
document.addEventListener('DOMContentLoaded', () => {
    loadProgress();
    updateProgressDisplay();
    setupTopicButtons();
});

// Load progress from localStorage
function loadProgress() {
    const saved = localStorage.getItem('ditya_maths_progress');
    if (saved) {
        userProgress = JSON.parse(saved);
    } else {
        // Initialize progress for all topics
        Object.keys(topicInfo).forEach(topic => {
            userProgress[topic] = {
                completed: 0,
                score: 0,
                lastQuestion: 0
            };
        });
    }
}

// Save progress to localStorage
function saveProgress() {
    localStorage.setItem('ditya_maths_progress', JSON.stringify(userProgress));
}

// Update progress display
function updateProgressDisplay() {
    // Update individual topic progress
    Object.keys(topicInfo).forEach(topic => {
        const progressElement = document.getElementById(`progress-${topic}`);
        if (progressElement) {
            const progress = userProgress[topic] || { completed: 0 };
            progressElement.textContent = `${progress.completed}/100`;
        }
    });

    // Update overall progress
    const totalCompleted = Object.values(userProgress).reduce((sum, topic) => sum + topic.completed, 0);
    const totalPossible = Object.keys(topicInfo).length * 100;
    const overallPercentage = Math.round((totalCompleted / totalPossible) * 100);
    
    const overallProgressElement = document.getElementById('overall-progress');
    if (overallProgressElement) {
        overallProgressElement.textContent = `Progress: ${overallPercentage}%`;
    }
}

// Setup topic buttons with enhanced styling
function setupTopicButtons() {
    const topicButtons = document.querySelectorAll('.topic-btn');
    topicButtons.forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Start a topic quiz
function startTopic(topicId) {
    if (!mathsQuestions[topicId]) {
        showFeedback('This topic is coming soon! 🚧');
        return;
    }

    currentTopic = topicId;
    currentQuestions = [...mathsQuestions[topicId]]; // Copy array
    currentQuestionIndex = userProgress[topicId]?.lastQuestion || 0;
    currentScore = userProgress[topicId]?.score || 0;
    
    // Shuffle questions for variety
    currentQuestions = shuffleArray(currentQuestions);
    
    // Show quiz container
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.classList.remove('hidden');
    
    // Set quiz title
    const quizTitle = document.getElementById('quiz-title');
    quizTitle.textContent = topicInfo[topicId].title;
    
    // Start first question
    showQuestion();
    
    // Scroll to quiz
    quizContainer.scrollIntoView({ behavior: 'smooth' });
    
    playClickSound();
    showFeedback(`Starting ${topicInfo[topicId].title}! Let's learn! 🎓`);
}

// Show current question
function showQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        completeQuiz();
        return;
    }

    const question = currentQuestions[currentQuestionIndex];
    
    // Shuffle the options before displaying them
    question.options = shuffleArray(question.options);
    
    const questionContainer = document.getElementById('quiz-question-container');
    
    // Update progress indicators
    updateQuizProgress();
    
    // Create question HTML
    questionContainer.innerHTML = `
        <div class="quiz-question-card">
            <div class="question-number">Question ${currentQuestionIndex + 1} of ${totalQuestions}</div>
            <div class="quiz-question-text">${question.question}</div>
            <div class="quiz-options-grid">
                ${question.options.map((option, index) => `
                    <button class="quiz-option-btn" onclick="selectAnswer('${option.replace(/'/g, "\\'")}', '${question.answer.replace(/'/g, "\\'")}', ${index})">
                        ${option}
                    </button>
                `).join('')}
            </div>
            <div class="question-feedback" id="question-feedback"></div>
        </div>
    `;

    // Add visual enhancements
    const questionCard = questionContainer.querySelector('.quiz-question-card');
    questionCard.style.animation = 'slideInUp 0.5s ease-out';
    
    // Speak the question
    speakText(question.question.replace(/[+\-×÷=?]/g, match => {
        const replacements = { '+': 'plus', '-': 'minus', '×': 'times', '÷': 'divided by', '=': 'equals', '?': '' };
        return replacements[match] || match;
    }), 0.8, 1.1);
}

// Handle answer selection
function selectAnswer(selectedAnswer, correctAnswer, optionIndex) {
    const optionButtons = document.querySelectorAll('.quiz-option-btn');
    const feedbackElement = document.getElementById('question-feedback');
    
    // Disable all buttons
    optionButtons.forEach(btn => btn.disabled = true);
    
    const isCorrect = selectedAnswer === correctAnswer;
    
    if (isCorrect) {
        currentScore++;
        optionButtons[optionIndex].classList.add('correct-answer');
        feedbackElement.innerHTML = `<div class="correct-feedback">✅ ${getRandomEncouragement()}</div>`;
        playSuccessSound();
        
        // Visual celebration
        createConfetti();
    } else {
        optionButtons[optionIndex].classList.add('incorrect-answer');
        
        // Find the correct answer's button and highlight it
        const correctAnswerBtn = Array.from(optionButtons).find(btn => btn.textContent.trim() === correctAnswer);
        if (correctAnswerBtn) {
            correctAnswerBtn.classList.add('correct-answer');
        }
        
        feedbackElement.innerHTML = `<div class="incorrect-feedback">❌ Try again! The correct answer is ${correctAnswer}</div>`;
        showFeedback('Keep trying! You\'re learning! 💪');
    }
    
    // Update progress
    userProgress[currentTopic].completed = Math.max(userProgress[currentTopic].completed, currentQuestionIndex + 1);
    userProgress[currentTopic].score = currentScore;
    userProgress[currentTopic].lastQuestion = currentQuestionIndex + 1;
    saveProgress();
    updateProgressDisplay();
    
    // Next question after delay
    setTimeout(() => {
        currentQuestionIndex++;
        showQuestion();
    }, 2500);
}

// Update quiz progress indicators
function updateQuizProgress() {
    const questionCounter = document.getElementById('question-counter');
    const progressFill = document.getElementById('progress-fill');
    const quizScore = document.getElementById('quiz-score');
    
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${totalQuestions}`;
    
    const progressPercentage = ((currentQuestionIndex + 1) / totalQuestions) * 100;
    progressFill.style.width = `${progressPercentage}%`;
    
    quizScore.textContent = `Score: ${currentScore}/${currentQuestionIndex}`;
}

// Complete quiz
function completeQuiz() {
    const questionContainer = document.getElementById('quiz-question-container');
    const finalPercentage = Math.round((currentScore / totalQuestions) * 100);
    
    let message = '';
    let emoji = '';
    
    if (finalPercentage >= 90) {
        message = 'Outstanding work, Ditya! You\'re a maths superstar!';
        emoji = '🌟⭐🎉';
    } else if (finalPercentage >= 75) {
        message = 'Excellent job, Ditya! You\'re doing great!';
        emoji = '🎉👏✨';
    } else if (finalPercentage >= 60) {
        message = 'Good work, Ditya! Keep practicing!';
        emoji = '👍💪🎯';
    } else {
        message = 'Great effort, Ditya! Practice makes perfect!';
        emoji = '💪🌈📚';
    }
    
    questionContainer.innerHTML = `
        <div class="quiz-complete-card">
            <div class="completion-emoji">${emoji}</div>
            <h3>Quiz Complete!</h3>
            <div class="final-score">
                <div class="score-circle">
                    <span class="score-number">${finalPercentage}%</span>
                    <span class="score-label">Score</span>
                </div>
            </div>
            <p class="completion-message">${message}</p>
            <div class="completion-stats">
                <div class="stat">
                    <span class="stat-number">${currentScore}</span>
                    <span class="stat-label">Correct</span>
                </div>
                <div class="stat">
                    <span class="stat-number">${totalQuestions - currentScore}</span>
                    <span class="stat-label">To Practice</span>
                </div>
                <div class="stat">
                    <span class="stat-number">${totalQuestions}</span>
                    <span class="stat-label">Total</span>
                </div>
            </div>
            <div class="completion-actions">
                <button class="retry-btn" onclick="retryTopic()">
                    🔄 Try Again
                </button>
                <button class="continue-btn" onclick="closeQuiz()">
                    ✨ Continue Learning
                </button>
            </div>
        </div>
    `;
    
    // Celebration effects
    if (finalPercentage >= 75) {
        createFireworks();
    }
    
    playSuccessSound();
    showFeedback(message, 4000);
}

// Retry current topic
function retryTopic() {
    currentQuestionIndex = 0;
    currentScore = 0;
    currentQuestions = shuffleArray([...mathsQuestions[currentTopic]]);
    showQuestion();
}

// Close quiz
function closeQuiz() {
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.classList.add('hidden');
    
    // Reset quiz state
    currentTopic = '';
    currentQuestions = [];
    currentQuestionIndex = 0;
    currentScore = 0;
    
    showFeedback('Great learning session! Choose another topic! 🎓');
}

// Create confetti effect
function createConfetti() {
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3'];
    
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -10px;
                border-radius: 50%;
                pointer-events: none;
                z-index: 10000;
                animation: confettiFall 3s linear forwards;
            `;
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 3000);
        }, i * 100);
    }
}

// Create fireworks effect
function createFireworks() {
    const fireworksContainer = document.createElement('div');
    fireworksContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 10000;
    `;
    document.body.appendChild(fireworksContainer);
    
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            const firework = document.createElement('div');
            firework.style.cssText = `
                position: absolute;
                width: 4px;
                height: 4px;
                background: #ffd700;
                left: ${Math.random() * 100}%;
                top: ${Math.random() * 50 + 25}%;
                border-radius: 50%;
                animation: fireworkExplode 1s ease-out forwards;
            `;
            fireworksContainer.appendChild(firework);
        }, i * 300);
    }
    
    setTimeout(() => fireworksContainer.remove(), 2000);
}

// Go back to home
function goHome() {
    showFeedback("Going back to home! 🏠");
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(30px);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes confettiFall {
        to {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
        }
    }
    
    @keyframes fireworkExplode {
        0% {
            transform: scale(1);
            opacity: 1;
        }
        100% {
            transform: scale(20);
            opacity: 0;
        }
    }
    
    .quiz-question-card {
        background: white;
        border-radius: 20px;
        padding: 30px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.1);
        margin-bottom: 20px;
    }
    
    .question-number {
        font-size: 1.2rem;
        color: #666;
        margin-bottom: 15px;
        text-align: center;
    }
    
    .quiz-question-text {
        font-size: 2rem;
        color: #333;
        text-align: center;
        margin-bottom: 25px;
        font-weight: 700;
    }
    
    .quiz-options-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 15px;
        margin-bottom: 20px;
    }
    
    .quiz-option-btn {
        padding: 20px;
        font-size: 1.5rem;
        font-weight: 700;
        border: none;
        border-radius: 15px;
        cursor: pointer;
        font-family: 'Comic Neue', cursive;
        background: linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%);
        color: white;
        text-shadow: 1px 1px 2px rgba(0,0,0,0.2);
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
        min-height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
    }
    
    .quiz-option-btn:hover:not(:disabled) {
        transform: translateY(-3px) scale(1.02);
        box-shadow: 0 8px 20px rgba(0,0,0,0.3);
    }
    
    .quiz-option-btn:disabled {
        cursor: not-allowed;
    }
    
    .correct-answer {
        background: linear-gradient(135deg, #56ab2f 0%, #a8e6cf 100%) !important;
        animation: correctPulse 0.6s ease;
    }
    
    .incorrect-answer {
        background: linear-gradient(135deg, #ff6b6b 0%, #ffa8a8 100%) !important;
        animation: shake 0.5s ease;
    }
    
    @keyframes correctPulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    .question-feedback {
        text-align: center;
        font-size: 1.3rem;
        font-weight: 700;
        margin-top: 15px;
    }
    
    .correct-feedback {
        color: #27ae60;
        animation: bounceIn 0.5s ease;
    }
    
    .incorrect-feedback {
        color: #e74c3c;
    }
    
    .quiz-complete-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-radius: 25px;
        padding: 40px;
        text-align: center;
        box-shadow: 0 15px 35px rgba(0,0,0,0.2);
    }
    
    .completion-emoji {
        font-size: 4rem;
        margin-bottom: 20px;
        animation: bounce 2s infinite;
    }
    
    .final-score {
        margin: 30px 0;
    }
    
    .score-circle {
        display: inline-block;
        width: 120px;
        height: 120px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
    }
    
    .score-number {
        font-size: 2.5rem;
        font-weight: 700;
    }
    
    .score-label {
        font-size: 1rem;
        opacity: 0.8;
    }
    
    .completion-message {
        font-size: 1.5rem;
        margin: 20px 0;
        font-weight: 600;
    }
    
    .completion-stats {
        display: flex;
        justify-content: space-around;
        margin: 30px 0;
        flex-wrap: wrap;
        gap: 20px;
    }
    
    .stat {
        display: flex;
        flex-direction: column;
        align-items: center;
    }
    
    .stat-number {
        font-size: 2rem;
        font-weight: 700;
    }
    
    .stat-label {
        font-size: 1rem;
        opacity: 0.8;
    }
    
    .completion-actions {
        display: flex;
        gap: 20px;
        justify-content: center;
        flex-wrap: wrap;
        margin-top: 30px;
    }
    
    .retry-btn, .continue-btn {
        padding: 15px 30px;
        font-size: 1.3rem;
        font-weight: 700;
        border: none;
        border-radius: 25px;
        cursor: pointer;
        font-family: 'Comic Neue', cursive;
        transition: all 0.3s ease;
        min-width: 150px;
    }
    
    .retry-btn {
        background: linear-gradient(135deg, #ffa726 0%, #ffcc02 100%);
        color: white;
    }
    
    .continue-btn {
        background: linear-gradient(135deg, #26c6da 0%, #00acc1 100%);
        color: white;
    }
    
    .retry-btn:hover, .continue-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
    
    .topic-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
        gap: 20px;
        margin-bottom: 30px;
    }
    
    .topic-btn {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border: none;
        border-radius: 20px;
        padding: 25px;
        cursor: pointer;
        font-family: 'Comic Neue', cursive;
        color: white;
        text-shadow: 1px 1px 2px rgba(0,0,0,0.2);
        box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        transition: all 0.3s ease;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        min-height: 140px;
        position: relative;
        overflow: hidden;
    }
    
    .topic-btn:hover {
        transform: translateY(-5px) scale(1.02);
        box-shadow: 0 12px 35px rgba(0,0,0,0.2);
    }
    
    .topic-icon {
        font-size: 3rem;
        margin-bottom: 10px;
    }
    
    .topic-title {
        font-size: 1.3rem;
        font-weight: 700;
        text-align: center;
        margin-bottom: 5px;
    }
    
    .topic-progress {
        font-size: 1rem;
        opacity: 0.9;
        background: rgba(255,255,255,0.2);
        padding: 5px 15px;
        border-radius: 15px;
        margin-top: auto;
    }
    
    .progress-display {
        text-align: center;
        margin: 15px 0;
        font-size: 1.2rem;
        font-weight: 700;
        color: #4ecdc4;
    }
    
    .quiz-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px;
        border-radius: 20px 20px 0 0;
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 15px;
    }
    
    .quiz-progress {
        display: flex;
        align-items: center;
        gap: 15px;
        flex: 1;
        min-width: 300px;
    }
    
    .progress-bar {
        flex: 1;
        height: 8px;
        background: rgba(255,255,255,0.3);
        border-radius: 4px;
        overflow: hidden;
    }
    
    .progress-fill {
        height: 100%;
        background: linear-gradient(90deg, #26c6da, #00acc1);
        border-radius: 4px;
        transition: width 0.3s ease;
    }
    
    .close-quiz-btn {
        background: rgba(255,255,255,0.2);
        border: none;
        color: white;
        padding: 10px 20px;
        border-radius: 15px;
        cursor: pointer;
        font-family: 'Comic Neue', cursive;
        font-weight: 700;
        transition: all 0.3s ease;
    }
    
    .close-quiz-btn:hover {
        background: rgba(255,255,255,0.3);
        transform: scale(1.05);
    }
    
    .quiz-content {
        background: #f8f9fa;
        padding: 30px;
        border-radius: 0 0 20px 20px;
    }
    
    #quiz-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.8);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
        overflow-y: auto;
    }
    
    #quiz-container > div {
        max-width: 800px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        background: white;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    
    @media (max-width: 768px) {
        .quiz-options-grid {
            grid-template-columns: 1fr;
        }
        
        .topic-grid {
            grid-template-columns: 1fr;
        }
        
        .quiz-header {
            flex-direction: column;
            text-align: center;
        }
        
        .quiz-progress {
            min-width: auto;
            width: 100%;
        }
        
        .completion-actions {
            flex-direction: column;
            align-items: center;
        }
        
        .completion-stats {
            justify-content: center;
        }
    }
`;
document.head.appendChild(style);

// Add some interactive animations on load
window.addEventListener('load', () => {
    const sections = document.querySelectorAll('.activity-section');
    sections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.add('fade-in');
        }, index * 200);
    });
});