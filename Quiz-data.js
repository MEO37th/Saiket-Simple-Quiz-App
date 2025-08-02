/**
 * Quiz Questions Data
 * Contains all quiz questions, options, and correct answers
 */
const quizQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Home Tool Markup Language",
            "Hyperlink and Text Markup Language"
        ],
        correctAnswer: 0
    },
    {
        question: "Which programming language is known as the 'language of the web'?",
        options: [
            "Python",
            "JavaScript",
            "Java",
            "C++"
        ],
        correctAnswer: 1
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correctAnswer: 2
    },
    {
        question: "Which of the following is NOT a programming language?",
        options: [
            "Python",
            "HTML",
            "JavaScript",
            "C++"
        ],
        correctAnswer: 1
    },
    {
        question: "What is the primary purpose of a database?",
        options: [
            "To create websites",
            "To store and organize data",
            "To design user interfaces",
            "To write code"
        ],
        correctAnswer: 1
    }
];

/**
 * Performance Messages
 * Messages displayed based on quiz score
 */
const performanceMessages = {
    excellent: {
        threshold: 5,
        emoji: "🎉",
        message: "Perfect score! You're a tech expert!"
    },
    good: {
        threshold: 4,
        emoji: "👏",
        message: "Great job! You have solid tech knowledge."
    },
    average: {
        threshold: 3,
        emoji: "👍",
        message: "Good work! Keep learning to improve."
    },
    needsWork: {
        threshold: 2,
        emoji: "📚",
        message: "Not bad, but there's room for improvement."
    },
    poor: {
        threshold: 0,
        emoji: "💪",
        message: "Keep studying! Practice makes perfect."
    }
};