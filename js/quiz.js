/**
 * Quiz Logic JavaScript
 * What Colour Idiot Am I?
 */

// Quiz data - will be loaded from questions.json
let quizData = [];
let currentQuestionIndex = 0;
let userAnswers = {};

// Initialize quiz on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeQuiz();
});

/**
 * Initialize the quiz
 */
async function initializeQuiz() {
    try {
        // Load quiz questions from JSON file
        const response = await fetch('data/questions.json');
        quizData = await response.json();
        
        // Check if there's existing progress in session storage
        const savedProgress = sessionStorage.getItem('quizProgress');
        if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            currentQuestionIndex = progress.currentQuestion || 0;
            userAnswers = progress.answers || {};
        }
        
        // Display the current question
        displayQuestion();
    } catch (error) {
        console.error('Error loading quiz questions:', error);
        document.getElementById('question-text').textContent = 
            'Error loading quiz questions. Please refresh the page.';
    }
}

/**
 * Display the current question
 */
function displayQuestion() {
    if (!quizData || quizData.length === 0) {
        return;
    }
    
    const question = quizData[currentQuestionIndex];
    
    // Update question text
    document.getElementById('question-text').textContent = question.question;
    
    // Update progress indicator
    document.getElementById('current-question-num').textContent = currentQuestionIndex + 1;
    document.getElementById('total-questions').textContent = quizData.length;
    
    // Update progress bar
    const progressPercent = ((currentQuestionIndex) / quizData.length) * 100;
    document.getElementById('progress-fill').style.width = progressPercent + '%';
    
    // Display answer options
    displayAnswers(question.answers);
    
    // Update navigation buttons
    updateNavigationButtons();
    
    // Check if there's a saved answer for this question
    if (userAnswers[currentQuestionIndex]) {
        selectAnswer(userAnswers[currentQuestionIndex]);
    }
}

/**
 * Display answer options
 */
function displayAnswers(answers) {
    const container = document.getElementById('answers-container');
    container.innerHTML = '';
    
    answers.forEach((answer, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'radio-option';
        optionDiv.onclick = () => handleAnswerClick(answer.value);
        
        const radioInput = document.createElement('input');
        radioInput.type = 'radio';
        radioInput.name = 'answer';
        radioInput.value = answer.value;
        radioInput.id = `answer-${answer.value}`;
        
        const label = document.createElement('label');
        label.htmlFor = `answer-${answer.value}`;
        label.textContent = answer.text;
        
        optionDiv.appendChild(label);
        optionDiv.appendChild(radioInput);
        container.appendChild(optionDiv);
    });
}

/**
 * Handle answer click
 */
function handleAnswerClick(value) {
    selectAnswer(value);
    saveProgress();
}

/**
 * Select an answer
 */
function selectAnswer(value) {
    // Update radio button
    const radioButton = document.querySelector(`input[value="${value}"]`);
    if (radioButton) {
        radioButton.checked = true;
    }
    
    // Update visual selection
    document.querySelectorAll('.radio-option').forEach(option => {
        option.classList.remove('selected');
    });
    const selectedOption = radioButton?.closest('.radio-option');
    if (selectedOption) {
        selectedOption.classList.add('selected');
    }
    
    // Store the answer
    userAnswers[currentQuestionIndex] = value;
    
    // Enable next button
    document.getElementById('next-btn').disabled = false;
}

/**
 * Save progress to session storage
 */
function saveProgress() {
    const progress = {
        currentQuestion: currentQuestionIndex,
        answers: userAnswers
    };
    sessionStorage.setItem('quizProgress', JSON.stringify(progress));
}

/**
 * Update navigation buttons
 */
function updateNavigationButtons() {
    const backBtn = document.getElementById('back-btn');
    const nextBtn = document.getElementById('next-btn');
    const navContainer = document.querySelector('.quiz-navigation');
    
    // Hide back button on first question
    if (currentQuestionIndex === 0) {
        backBtn.style.visibility = 'hidden';
    } else {
        backBtn.style.visibility = 'visible';
    }
    
    // Change "Next" to "Finish" on last question
    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.textContent = 'Finish';
    } else {
        nextBtn.textContent = 'Next';
    }
    
    // Disable next button if no answer selected
    if (!userAnswers[currentQuestionIndex]) {
        nextBtn.disabled = true;
    } else {
        nextBtn.disabled = false;
    }
}

/**
 * Go to next question
 */
function nextQuestion() {
    // Check if answer is selected
    if (!userAnswers[currentQuestionIndex]) {
        return;
    }
    
    // Save progress
    saveProgress();
    
    // Check if this is the last question
    if (currentQuestionIndex === quizData.length - 1) {
        // Calculate results and go to results page
        finishQuiz();
    } else {
        // Go to next question
        currentQuestionIndex++;
        displayQuestion();
    }
}

/**
 * Go to previous question
 */
function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        saveProgress();
        displayQuestion();
    }
}

/**
 * Finish quiz and calculate results
 */
function finishQuiz() {
    // Calculate scores
    const scores = {
        Red: 0,
        Blue: 0,
        Yellow: 0,
        Green: 0
    };
    
    // Count answers
    Object.values(userAnswers).forEach(answer => {
        if (scores.hasOwnProperty(answer)) {
            scores[answer]++;
        }
    });
    
    // Calculate percentages
    const totalQuestions = quizData.length;
    const percentages = {
        Red: Math.round((scores.Red / totalQuestions) * 100),
        Blue: Math.round((scores.Blue / totalQuestions) * 100),
        Yellow: Math.round((scores.Yellow / totalQuestions) * 100),
        Green: Math.round((scores.Green / totalQuestions) * 100)
    };
    
    // Find primary personality (highest percentage)
    const primaryPersonality = Object.keys(percentages).reduce((a, b) => 
        percentages[a] > percentages[b] ? a : b
    );
    
    // Save results to session storage
    const results = {
        scores: scores,
        percentages: percentages,
        primary: primaryPersonality
    };
    sessionStorage.setItem('quizResults', JSON.stringify(results));
    
    // Clear quiz progress
    sessionStorage.removeItem('quizProgress');
    
    // Redirect to results page
    window.location.href = 'results.html';
}
