/* * Simple Quiz Application
 * This application allows users to take a quiz, track their answers, and display results with performance
 * QuizApplication Class
 * Manages the entire quiz flow, state, and user interactions
 */
class QuizApplication {
    constructor() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.questions = quizQuestions;
        this.isQuizActive = false;
        
        // Cache DOM elements for better performance
        this.elements = this.initializeElements();
        this.bindEventListeners();
        this.initializeQuiz();
    }

    /**
     * Cache frequently used DOM elements
     */
    initializeElements() {
        return {
            welcomeScreen: document.getElementById('welcome-screen'),
            quizScreen: document.getElementById('quiz-screen'),
            resultsScreen: document.getElementById('results-screen'),
            startButton: document.getElementById('start-quiz-btn'),
            nextButton: document.getElementById('next-question-btn'),
            restartButton: document.getElementById('restart-quiz-btn'),
            questionText: document.getElementById('question-text'),
            answerOptions: document.getElementById('answer-options'),
            validationMsg: document.getElementById('validation-msg'),
            currentQuestionSpan: document.getElementById('current-question'),
            totalQuestionsSpan: document.getElementById('total-questions'),
            finalScore: document.getElementById('final-score'),
            performanceMessage: document.getElementById('performance-message'),
            answerReview: document.getElementById('answer-review')
        };
    }

    /**
     * Bind event listeners to interactive elements
     */
    bindEventListeners() {
        this.elements.startButton.addEventListener('click', () => this.startQuiz());
        this.elements.nextButton.addEventListener('click', () => this.handleNextQuestion());
        this.elements.restartButton.addEventListener('click', () => this.restartQuiz());
    }

    /**
     * Initialize quiz display and settings
     */
    initializeQuiz() {
        this.elements.totalQuestionsSpan.textContent = this.questions.length;
        this.showScreen('welcome');
    }

    /**
     * Start the quiz from the beginning
     */
    startQuiz() {
        this.currentQuestionIndex = 0;
        this.userAnswers = [];
        this.score = 0;
        this.isQuizActive = true;
        this.showScreen('quiz');
        this.displayCurrentQuestion();
    }

    /**
     * Display the current question and its options
     */
    displayCurrentQuestion() {
        const currentQuestion = this.questions[this.currentQuestionIndex];
        
        // Update progress indicator
        this.elements.currentQuestionSpan.textContent = this.currentQuestionIndex + 1;
        
        // Display question text
        this.elements.questionText.textContent = currentQuestion.question;
        
        // Clear previous options
        this.elements.answerOptions.innerHTML = '';
        
        // Create answer options
        currentQuestion.options.forEach((option, index) => {
            const optionElement = this.createAnswerOption(option, index);
            this.elements.answerOptions.appendChild(optionElement);
        });
        
        // Reset UI states
        this.resetQuestionUI();
    }

    /**
     * Create an individual answer option element
     */
    createAnswerOption(optionText, optionIndex) {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'answer-option';
        optionDiv.textContent = optionText;
        optionDiv.dataset.optionIndex = optionIndex;
        
        // Add click event listener
        optionDiv.addEventListener('click', () => this.selectAnswer(optionIndex));
        
        return optionDiv;
    }

    /**
     * Handle answer selection
     */
    selectAnswer(selectedIndex) {
        // Remove previous selections
        this.clearPreviousSelections();
        
        // Mark current selection
        const selectedOption = this.elements.answerOptions.children[selectedIndex];
        selectedOption.classList.add('selected');
        
        // Enable next button and hide validation message
        this.elements.nextButton.disabled = false;
        this.hideValidationMessage();
        
        // Store the selected answer
        this.userAnswers[this.currentQuestionIndex] = selectedIndex;
    }

    /**
     * Clear all previous answer selections
     */
    clearPreviousSelections() {
        const options = this.elements.answerOptions.querySelectorAll('.answer-option');
        options.forEach(option => option.classList.remove('selected'));
    }

    /**
     * Handle next question button click
     */
    handleNextQuestion() {
        // Validate that an answer is selected
        if (!this.isAnswerSelected()) {
            this.showValidationMessage();
            return;
        }

        // Check if this is the last question
        if (this.currentQuestionIndex === this.questions.length - 1) {
            this.finishQuiz();
        } else {
            this.moveToNextQuestion();
        }
    }

    /**
     * Check if an answer has been selected for the current question
     */
    isAnswerSelected() {
        return this.userAnswers[this.currentQuestionIndex] !== undefined;
    }

    /**
     * Move to the next question
     */
    moveToNextQuestion() {
        this.currentQuestionIndex++;
        this.displayCurrentQuestion();
    }

    /**
     * Complete the quiz and show results
     */
    finishQuiz() {
        this.isQuizActive = false;
        this.calculateScore();
        this.showScreen('results');
        this.displayResults();
    }

    /**
     * Calculate the final score
     */
    calculateScore() {
        this.score = 0;
        this.userAnswers.forEach((userAnswer, questionIndex) => {
            if (userAnswer === this.questions[questionIndex].correctAnswer) {
                this.score++;
            }
        });
    }

    /**
     * Display quiz results and performance feedback
     */
    displayResults() {
        // Show final score
        this.elements.finalScore.textContent = this.score;
        
        // Show performance message
        const performanceData = this.getPerformanceMessage();
        this.elements.performanceMessage.innerHTML = 
            `${performanceData.emoji} ${performanceData.message}`;
        
        // Show detailed answer review
        this.displayAnswerReview();
    }

    /**
     * Get appropriate performance message based on score
     */
    getPerformanceMessage() {
        const messages = performanceMessages;
        
        if (this.score >= messages.excellent.threshold) return messages.excellent;
        if (this.score >= messages.good.threshold) return messages.good;
        if (this.score >= messages.average.threshold) return messages.average;
        if (this.score >= messages.needsWork.threshold) return messages.needsWork;
        return messages.poor;
    }

    /**
     * Display detailed review of all answers
     */
    displayAnswerReview() {
        this.elements.answerReview.innerHTML = '';
        
        this.questions.forEach((question, index) => {
            const reviewItem = this.createAnswerReviewItem(question, index);
            this.elements.answerReview.appendChild(reviewItem);
        });
    }

    /**
     * Create a review item for a single question
     */
    createAnswerReviewItem(question, questionIndex) {
        const userAnswer = this.userAnswers[questionIndex];
        const isCorrect = userAnswer === question.correctAnswer;
        
        const reviewDiv = document.createElement('div');
        reviewDiv.className = `answer-review-item ${isCorrect ? 'correct' : 'incorrect'}`;
        
        const questionDiv = document.createElement('div');
        questionDiv.className = 'review-question';
        questionDiv.textContent = `Q${questionIndex + 1}: ${question.question}`;
        
        const answerDiv = document.createElement('div');
        answerDiv.className = `review-answer ${isCorrect ? 'correct' : 'incorrect'}`;
        
        if (isCorrect) {
            answerDiv.textContent = `✓ Correct: ${question.options[userAnswer]}`;
        } else {
            answerDiv.innerHTML = `
                ✗ Your answer: ${question.options[userAnswer]}<br>
                ✓ Correct answer: ${question.options[question.correctAnswer]}
            `;
        }
        
        reviewDiv.appendChild(questionDiv);
        reviewDiv.appendChild(answerDiv);
        
        return reviewDiv;
    }

    /**
     * Restart the quiz
     */
    restartQuiz() {
        this.startQuiz();
    }

    /**
     * Show specific screen and hide others
     */
    showScreen(screenName) {
        // Hide all screens
        this.elements.welcomeScreen.classList.remove('active');
        this.elements.quizScreen.classList.remove('active');
        this.elements.resultsScreen.classList.remove('active');
        
        // Show requested screen
        switch(screenName) {
            case 'welcome':
                this.elements.welcomeScreen.classList.add('active');
                break;
            case 'quiz':
                this.elements.quizScreen.classList.add('active');
                break;
            case 'results':
                this.elements.resultsScreen.classList.add('active');
                break;
        }
    }

    /**
     * Reset UI elements for new question
     */
    resetQuestionUI() {
        this.elements.nextButton.disabled = true;
        this.hideValidationMessage();
        
        // Update button text for last question
        if (this.currentQuestionIndex === this.questions.length - 1) {
            this.elements.nextButton.textContent = 'Finish Quiz';
        } else {
            this.elements.nextButton.textContent = 'Next Question';
        }
    }

    /**
     * Show validation message
     */
    showValidationMessage() {
        this.elements.validationMsg.classList.add('show');
        
        // Add a subtle shake animation to draw attention
        this.elements.validationMsg.style.animation = 'none';
        setTimeout(() => {
            this.elements.validationMsg.style.animation = 'shake 0.5s ease-in-out';
        }, 10);
    }

    /**
     * Hide validation message
     */
    hideValidationMessage() {
        this.elements.validationMsg.classList.remove('show');
    }
}

/**
 * Utility function to add shake animation for validation
 */
function addShakeAnimation() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }
    `;
    document.head.appendChild(style);
}

/**
 * Initialize the application when DOM is fully loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    // Add shake animation styles
    addShakeAnimation();
    
    // Initialize the quiz application
    const quizApp = new QuizApplication();
    
    // Optional: Add keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (!quizApp.isQuizActive) return;
        
        // Allow number keys 1-4 to select answers
        const keyNumber = parseInt(event.key);
        if (keyNumber >= 1 && keyNumber <= 4) {
            const optionIndex = keyNumber - 1;
            const options = quizApp.elements.answerOptions.children;
            if (options[optionIndex]) {
                quizApp.selectAnswer(optionIndex);
            }
        }
        
        // Allow Enter to proceed to next question
        if (event.key === 'Enter' && !quizApp.elements.nextButton.disabled) {
            quizApp.handleNextQuestion();
        }
    });
    
    console.log('Quiz Application initialized successfully!');
});