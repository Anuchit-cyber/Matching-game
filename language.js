document.addEventListener('DOMContentLoaded', () => {
    
    const questions = [
        {
            question: "Choose the correct word: “A ___ is red.”",
            answers: ["Dog", "Apple", "Book", "Fish"],
            correct: "Apple"
        },
        {
            question: "Which one is a noun?",
            answers: ["Run", "Happy", "Cat", "Quickly"],
            correct: "Cat"
        },
        {
            question: "What is the opposite of “hot”?",
            answers: ["Cold", "Warm", "Cool", "Fire"],
            correct: "Cold"
        },
        {
            question: "Which word is a verb?",
            answers: ["Jump", "Table", "Blue", "Pencil"],
            correct: "Jump"
        },
        {
            question: "What is the plural of “child”?",
            answers: ["Childs", "Childer", "Children", "Childes"],
            correct: "Children"
        },
        {
            question: "Choose the correct sentence.",
            answers: ["She play football.", "She plays football.", "She playing football.", "She played footballs."],
            correct: "She plays football."
        },
        {
            question: "What color is the sky?",
            answers: ["Green", "Blue", "Red", "Purple"],
            correct: "Blue"
        },
        {
            question: "Which one is an animal?",
            answers: ["Apple", "Chair", "Dog", "Pencil"],
            correct: "Dog"
        },
        {
            question: "What is the first letter of the alphabet?",
            answers: ["Z", "C", "A", "B"],
            correct: "A"
        },
        {
            question: "Which one is a question word?",
            answers: ["Cat", "Run", "Who", "Happy"],
            correct: "Who"
        },
        
        {
            question: "The sun ___ brightly today.",
            answers: ["shine", "shining", "shines", "shined"],
            correct: "shines"
        },
        {
            question: "Complete the proverb: \"An apple a day keeps the ___ away.\"",
            answers: ["teacher", "farmer", "doctor", "baker"],
            correct: "doctor"
        },
        {
            question: "Which sentence uses the past tense correctly?",
            answers: ["I walk to school yesterday.", "She gone home.", "We ate pizza last night.", "They singing now."],
            correct: "We ate pizza last night."
        },
        {
            question: "What is the superlative of \"big\"?",
            answers: ["bigger", "biggest", "bigness", "more big"],
            correct: "biggest"
        },
        {
            question: "Identify the adjective in the sentence: \"The slow turtle crossed the road.\"",
            answers: ["turtle", "crossed", "road", "slow"],
            correct: "slow"
        },
        {
            question: "Choose the correct preposition: \"The book is ___ the table.\"",
            answers: ["at", "in", "on", "to"],
            correct: "on"
        },
        {
            question: "The opposite of \"day\" is...",
            answers: ["morning", "night", "afternoon", "week"],
            correct: "night"
        },
        {
            question: "Which word is a synonym for \"large\"?",
            answers: ["small", "fast", "huge", "quiet"],
            correct: "huge"
        },
        {
            question: "How do you write the contraction for \"do not\"?",
            answers: ["do'nt", "don't", "does'nt", "donot"],
            correct: "don't"
        },
        {
            question: "What is the past tense of \"go\"?",
            answers: ["goed", "going", "gone", "went"],
            correct: "went"
        },
        {
            question: "Choose the correct article: \"I saw ___ amazing movie.\"",
            answers: ["a", "an", "the", "no article"],
            correct: "an"
        },
        {
            question: "Which punctuation mark is used to show ownership (e.g., John's car)?",
            answers: ["Comma", "Period", "Apostrophe", "Question mark"],
            correct: "Apostrophe"
        },
        {
            question: "What is the feminine form of \"actor\"?",
            answers: ["actrice", "actress", "actora", "actorn"],
            correct: "actress"
        },
        {
            question: "Which word describes a sound?",
            answers: ["heavy", "smooth", "loud", "square"],
            correct: "loud"
        },
        {
            question: "She ___ coffee every morning.",
            answers: ["drink", "drinking", "drinks", "drank"],
            correct: "drinks"
        },
        {
            question: "The plural of \"mouse\" is...",
            answers: ["mouses", "mouse", "mice", "mooses"],
            correct: "mice"
        },
        {
            question: "Which word is a conjunction (joining word)?",
            answers: ["Under", "Slowly", "But", "She"],
            correct: "But"
        },
        {
            question: "The opposite of \"full\" is...",
            answers: ["complete", "wide", "empty", "tight"],
            correct: "empty"
        },
        {
            question: "The teacher gave ___ student a star.",
            answers: ["our", "their", "each", "those"],
            correct: "each"
        },
        {
            question: "How many letters are in the word 'Elephant'?",
            answers: ["6", "7", "8", "9"],
            correct: "8"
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
            [array[i], array[j]] = [array[j], array[i]];
        }
    }
 
    function showQuestion() {
        if (currentQuestionIndex >= questions.length || lives <= 0) {
            endGame();
            return;
        }

        const q = questions[currentQuestionIndex];
        
        quizTitleElement.textContent = `Quiz:Vocabulary&Grammar(Question ${currentQuestionIndex + 1}/${questions.length})`;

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
        if (mascot) {
    document.addEventListener('mousemove', followMouse);
    mouseMoveListenerAttached = true;
    mascot.style.opacity = '1'; 
}
    }

    shuffleArray(questions);
    
    updateLives();
    showQuestion();
});