/**
 * Landing Page JavaScript
 * What Colour Idiot Am I?
 */

function startQuiz() {
    // Clear any existing quiz data from session storage
    sessionStorage.removeItem('quizAnswers');
    sessionStorage.removeItem('currentQuestion');
    
    // Redirect to quiz page
    window.location.href = 'quiz.html';
}

// Optional: Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';
