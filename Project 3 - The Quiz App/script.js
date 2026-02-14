// Select DOM elements
const questionImg = document.querySelector(".question img");
const navContainer = document.querySelector(".navContainer");
const quizQuestion = document.querySelector(".question");
const mainContainer = document.querySelector(".mainContainer");
const optionA = document.querySelector(".a");
const optionB = document.querySelector(".b");
const optionC = document.querySelector(".c");
const optionD = document.querySelector(".d");

// Track current question index and quiz state
let currentQuestionIndex = 0;
let answeredQuestions = {}; // Changed to object to store answer states
let quizCompleted = false;
let infoData = null;
let questionArray = null; // Store globally

// Load data from JSON files
async function loadData() {
    // Load questions
    const response = await fetch("data.json");
    const data = await response.json();
    questionArray = data.questions; // Store globally

    // Load info/explanations
    const infoResponse = await fetch("info.json");
    infoData = await infoResponse.json();

    // Display first question on load
    displayQuestion(currentQuestionIndex);

    // Event listener for navigation
    navContainer.addEventListener("click", (e) => {
        // Exit if clicked element doesn't have 'img' class
        if (!e.target.classList.contains("img")) return;
        
        const buttonClass = e.target.classList[1];
        
        // Handle left arrow - go to previous question
        if (buttonClass === "left-arrow") {
            currentQuestionIndex = Math.max(0, currentQuestionIndex - 1);
            displayQuestion(currentQuestionIndex);
            return;
        }
        
        // Handle right arrow - go to next question
        if (buttonClass === "right-arrow") {
            currentQuestionIndex = Math.min(questionArray.length - 1, currentQuestionIndex + 1);
            displayQuestion(currentQuestionIndex);
            return;
        }
        
        // Handle number buttons (1-10)
        const imgData = {
            "one": 0,
            "two": 1,
            "three": 2,
            "four": 3,
            "five": 4,
            "six": 5,
            "seven": 6,
            "eight": 7,
            "nine": 8,
            "ten": 9,
        };

        const index = imgData[buttonClass];
        
        if (index !== undefined) {
            currentQuestionIndex = index;
            displayQuestion(index);
        }
    });

    // Handle option clicks - check answers
    mainContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("optionBtn")) {
            const optionClass = e.target.classList[1]; // "a", "b", "c", or "d"
            const correctAnswer = questionArray[currentQuestionIndex].answer;

            // Store the answer for this question
            answeredQuestions[currentQuestionIndex] = {
                selected: optionClass, // what user-select
                correct: correctAnswer
            };

            // Reset all options to default background
            resetOptionColors();

            // Check if answer is correct
            if (optionClass === correctAnswer) {
                e.target.style.backgroundColor = "#4CAF50"; // Green for correct
            } else {
                e.target.style.backgroundColor = "#f44336"; // Red for wrong
                // Also highlight the correct answer
                highlightCorrectAnswer(correctAnswer);
            }

            // Check if quiz is completed
            if (Object.keys(answeredQuestions).length === questionArray.length) {
                const finalParagraph = document.querySelector(".statement");
                quizCompleted = true;
                finalParagraph.style.display = "block";
                finalParagraph.innerHTML = "Quiz completed! Hover over options to see explanations.";

                console.log("Quiz completed! Hover over options to see explanations."); //not working because
            }
        }
    });

    // Handle hover - show explanations when quiz is complete
    [optionA, optionB, optionC, optionD].forEach((option, optionIndex) => {
        option.addEventListener("mouseenter", () => {
            if (quizCompleted) {
                showExplanation(option, optionIndex);
            }
        });

        option.addEventListener("mouseleave", () => {
            if (quizCompleted) {
                hideExplanation(option);
            }
        });
    });
}

// Function to display a question
function displayQuestion(index) {
    const question = questionArray[index];
    
    // Reset option colors first
    resetOptionColors();
    
    // Check if this question was already answered
    if (answeredQuestions[index]) {
        const saved = answeredQuestions[index];
        // Restore the previous answer colors
        setTimeout(() => {
            const optionMap = {
                "a": optionA,
                "b": optionB,
                "c": optionC,
                "d": optionD
            };
            
            // Highlight selected answer
            if (saved.selected === saved.correct) {
                optionMap[saved.selected].style.backgroundColor = "#4CAF50";
            } else {
                optionMap[saved.selected].style.backgroundColor = "#f44336";
                optionMap[saved.correct].style.backgroundColor = "#4CAF50";
            }
        }, 10);
    }
    
    // Update question number image
    questionImg.src = `Images/${question.id}.png`;
    
    // Update question text (keeping the img tag intact)
    const questionTextNode = Array.from(quizQuestion.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
    if (questionTextNode) {
        questionTextNode.textContent = question.question;
    }
    
    // Update options (keeping img tags intact)
    updateOptionText(optionA, question.option[0]);
    updateOptionText(optionB, question.option[1]);
    updateOptionText(optionC, question.option[2]);
    updateOptionText(optionD, question.option[3]);
    
    // Clear stored original texts when changing questions
    [optionA, optionB, optionC, optionD].forEach(opt => {
        delete opt.dataset.originalText;
    });
}

// Helper function to update option text without removing img
function updateOptionText(optionElement, text) {
    const textNode = Array.from(optionElement.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
    if (textNode) {
        textNode.textContent = " " + text;
    }
}

// Reset all option button colors to default (white)
function resetOptionColors() {
    optionA.style.backgroundColor = "white";
    optionB.style.backgroundColor = "white";
    optionC.style.backgroundColor = "white";
    optionD.style.backgroundColor = "white";
}

// Highlight the correct answer in green
function highlightCorrectAnswer(correctAnswer) {
    const optionMap = {
        "a": optionA,
        "b": optionB,
        "c": optionC,
        "d": optionD
    };
    
    if (optionMap[correctAnswer]) {
        optionMap[correctAnswer].style.backgroundColor = "#4CAF50";
    }
}

// Show explanation on hover (only after quiz completion)
function showExplanation(optionElement, optionIndex) {
    const questionKey = "q" + (currentQuestionIndex + 1); // "q1", "q2", etc.
    const explanations = infoData.options[questionKey];
    
    if (explanations && explanations[optionIndex]) {
        const textNode = Array.from(optionElement.childNodes).find(node => node.nodeType === Node.TEXT_NODE);
        if (textNode) {
            // Store original text only once
            if (!optionElement.dataset.originalText) {
                optionElement.dataset.originalText = textNode.textContent.trim();
            }
            // Show explanation
            textNode.textContent = " " + explanations[optionIndex];
        }
    }
}

// Hide explanation and restore original text
function hideExplanation(optionElement) {
    const question = questionArray[currentQuestionIndex];
    
    // Map options to their indices
    const optionMap = [optionA, optionB, optionC, optionD];
    const optionIndex = optionMap.indexOf(optionElement);
    
    if (optionIndex !== -1 && question.option[optionIndex]) {
        updateOptionText(optionElement, question.option[optionIndex]);
    }
    
    // Clear the stored text
    delete optionElement.dataset.originalText;
}

// Initialize the quiz
loadData();