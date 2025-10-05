document.addEventListener('DOMContentLoaded', () => {
    
    const questions = [
        {
            question: "What is 7 + 8 = ?",
            answers: ["14", "15", "16", "17"],
            correct: "15"
        },
        {
            question: "What is 12 - 5 = ?",
            answers: ["6", "7", "8", "9"],
            correct: "7"
        },
        {
            question: "If you have 5 apples and buy 6 more, how many do you have?",
            answers: ["10", "11", "12", "13"],
            correct: "11"
        },
        {
            question: "How many sides does a triangle have?",
            answers: ["2", "3", "4", "5"],
            correct: "3"
        },
        {
            question: "Which number comes before 20?",
            answers: ["18", "21", "19", "22"],
            correct: "19"
        },
        {
            question: "What is 3 x 4 = ?",
            answers: ["7", "10", "12", "15"],
            correct: "12"
        },
        {
            question: "A circle is a shape with no...",
            answers: ["Color", "Corners", "Size", "Line"],
            correct: "Corners"
        },
        {
            question: "What is 10 divided by 2?",
            answers: ["8", "5", "12", "4"],
            correct: "5"
        },
        {
            question: "Which of these is the largest number?",
            answers: ["45", "54", "49", "51"],
            correct: "54"
        },
        {
            question: "What is 9 + 0 = ?",
            answers: ["1", "0", "10", "9"],
            correct: "9"
        },
        {
            question: "What is 6 x 6 = ?",
            answers: ["12", "30", "36", "42"],
            correct: "36"
        },
        {
            question: "How much is 100 - 35 = ?",
            answers: ["65", "75", "55", "70"],
            correct: "65"
        },
        {
            question: "If you share 12 cookies among 4 friends, how many does each get?",
            answers: ["3", "4", "6", "2"],
            correct: "3"
        },
        {
            question: "How many corners does a square have?",
            answers: ["3", "5", "4", "6"],
            correct: "4"
        },
        {
            question: "What is the result of 20 + 50?",
            answers: ["60", "70", "80", "90"],
            correct: "70"
        },
        {
            question: "Which shape has 5 sides?",
            answers: ["Triangle", "Hexagon", "Pentagon", "Square"],
            correct: "Pentagon"
        },
        {
            question: "What is the value of 8 + 8 + 8?",
            answers: ["20", "22", "24", "26"],
            correct: "24"
        },
        {
            question: "What is 40 divided by 8?",
            answers: ["4", "5", "6", "8"],
            correct: "5"
        },
        {
            question: "Which is the smallest two-digit number?",
            answers: ["9", "10", "11", "20"],
            correct: "10"
        },
        {
            question: "If a shirt costs 25 baht, and you pay with 50 baht, what is your change?",
            answers: ["15", "20", "25", "30"],
            correct: "25"
        },
        {
            question: "How many zeros are in the number one hundred?",
            answers: ["1", "2", "3", "4"],
            correct: "2"
        },
        {
            question: "What is 10 x 10?",
            answers: ["10", "20", "100", "1000"],
            correct: "100"
        },
        {
            question: "The shape of a wheel is usually a...",
            answers: ["Square", "Triangle", "Circle", "Rectangle"],
            correct: "Circle"
        },
        {
            question: "What is 15 + 15 + 10?",
            answers: ["30", "35", "40", "50"],
            correct: "40"
        },
        {
            question: "What is the missing number: 1, 3, 5, 7, ___?",
            answers: ["8", "9", "10", "11"],
            correct: "9"
        },
        {
            question: "Which is greater: 1/2 or 1/4?",
            answers: ["1/4", "1/2", "They are equal", "Cannot tell"],
            correct: "1/2"
        },
        {
            question: "What is 10 less than 45?",
            answers: ["30", "35", "40", "55"],
            correct: "35"
        },
        {
            question: "How many days are in a week?",
            answers: ["5", "6", "7", "10"],
            correct: "7"
        },
        {
            question: "Which number is an odd number?",
            answers: ["2", "4", "6", "7"],
            correct: "7"
        },
        {
            question: "What is 2 x 5 x 0?",
            answers: ["10", "7", "5", "0"],
            correct: "0"
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let lives = 3;

    const questionTextElement = document.querySelector('.question-text');
    const answersGridElement = document.querySelector('.answers-grid');
    const livesContainer = document.querySelector('.lives-container');
    const quizContainer = document.querySelector('.quiz-container');
    const quizTitleElement = document.querySelector('.quiz-title');
    const mascot = document.querySelector('.mascot');

    let mouseMoveListenerAttached = false;

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            // สลับตำแหน่ง
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    function showQuestion() {
        if (currentQuestionIndex >= questions.length || lives <= 0) {
            endGame();
            return;
        }

        const q = questions[currentQuestionIndex];
        
        quizTitleElement.textContent = `Quiz: Numbers & Shapes (Question ${currentQuestionIndex + 1}/${questions.length})`;

        questionTextElement.textContent = q.question;
        answersGridElement.innerHTML = ''; 

        const answersToShuffle = [...q.answers]; 
        shuffleArray(answersToShuffle);

        answersToShuffle.forEach(answer => {
            const button = document.createElement('button');
            button.classList.add('answer-btn');
            button.textContent = answer;
            button.addEventListener('click', (event) => checkAnswer(answer, button));
            answersGridElement.appendChild(button);
        });
        
        setupMascotHover(); 
    }

    function checkAnswer(selectedAnswer, button) {
        const q = questions[currentQuestionIndex];
        
        document.querySelectorAll('.answer-btn').forEach(btn => btn.disabled = true);

        if (selectedAnswer === q.correct) {
            score++;
            button.style.backgroundColor = '#6DCF9A';
        } else {
            lives--;
            button.style.backgroundColor = '#FF6B6B';
            
            document.querySelectorAll('.answer-btn').forEach(btn => {
                if (btn.textContent === q.correct) {
                    btn.style.backgroundColor = '#6DCF9A';
                }
            });
        }

        updateLives();

        setTimeout(() => {
            currentQuestionIndex++;
            showQuestion();
        }, 1000);
    }

    function updateLives() {
        livesContainer.innerHTML = '';
        for (let i = 0; i < 3; i++) {
            const heart = document.createElement('span');
            heart.classList.add('heart');
            heart.textContent = '❤️';
            if (i >= lives) {
                heart.style.opacity = '0.3';
            }
            livesContainer.appendChild(heart);
        }
    }

    function endGame() {
        let message = (lives > 0) 
            ? `🎉 You Win! Score: ${score}/${questions.length}` 
            : `😔 Game Over! Score: ${score}/${questions.length}`;

        quizContainer.innerHTML = `
            <div class="end-screen">
                <h2 class="quiz-title">${message}</h2>
                <button class="answer-btn" onclick="window.location.reload()">Play Again</button>
                <a href="index.html" class="answer-btn" style="background-color: #79BBE7; color: #FFFFFF; margin-top: 10px; text-decoration: none;">Go Home</a>
            </div>
        `;
        quizContainer.style.textAlign = 'center';
        
        if(mascot) mascot.style.opacity = '0';
        
        if (mouseMoveListenerAttached) {
            document.removeEventListener('mousemove', followMouse);
            mouseMoveListenerAttached = false;
        }
    }

    const offset_X = 10; 
    const offset_Y = 10;
    
    function followMouse(event) {
        if (mascot) {
            const newX = event.clientX + offset_X; 
            const newY = event.clientY + offset_Y;
            mascot.style.transform = `translate(${newX}px, ${newY}px)`;
        }
    }

    function setupMascotHover() {
        document.querySelectorAll('.answer-btn').forEach(button => {
            button.removeEventListener('mouseenter', handleMouseEnter);
            button.removeEventListener('mouseleave', handleMouseLeave);
        });
        
        document.querySelectorAll('.answer-btn').forEach(button => {
            button.addEventListener('mouseenter', handleMouseEnter);
            button.addEventListener('mouseleave', handleMouseLeave);
        });
    }

    function handleMouseEnter() {
        if (mascot) {
            if (!mouseMoveListenerAttached) {
                document.addEventListener('mousemove', followMouse);
                mouseMoveListenerAttached = true;
            }
            mascot.style.opacity = '1';
        }
    }

    function handleMouseLeave(event) {
         function handleMouseLeave(event) {
        if (mascot) {
    document.addEventListener('mousemove', followMouse);
    mouseMoveListenerAttached = true;
    mascot.style.opacity = '1'; 
}
    }
    }

    shuffleArray(questions);
    
    updateLives();
    showQuestion();
});