document.addEventListener('DOMContentLoaded', () => {
    
    const questions = [
        {
            question: "Which animal is a reptile?",
            answers: ["Frog", "Snake", "Goldfish", "Dog"],
            correct: "Snake"
        },
        {
            question: "An elephant is a…",
            answers: ["Amphibian", "Land animal", "Water animal", "Bird"],
            correct: "Land animal"
        },
        {
            question: "A dolphin is a…",
            answers: ["Water animal", "Reptile", "Amphibian", "Bird"],
            correct: "Water animal"
        },
        {
            question: "What does a hornbill mostly eat?",
            answers: ["Fruits", "Fish", "Grass", "Meat"],
            correct: "Fruits"
        },
        {
            question: "Which animal gives birth to babies (not eggs)?",
            answers: ["Goldfish", "Snake", "Cat", "Chicken"],
            correct: "Cat"
        },
        {
            question: "Which animal can live both on land and in water?",
            answers: ["Frog", "Bird", "Crab", "Squirrel"],
            correct: "Frog"
        },
        {
            question: "Which animal has no legs?",
            answers: ["Snake", "Lizard", "Frog", "Mouse"],
            correct: "Snake"
        },
        {
            question: "Which animal is a plant-eater (herbivore)?",
            answers: ["Cow", "Tiger", "Bear", "Wolf"],
            correct: "Cow"
        },
        {
            question: "Which animal has fur on its body?",
            answers: ["Shark", "Frog", "Bear", "Snake"],
            correct: "Bear"
        },
        {
            question: "Which animal has wings but cannot fly?",
            answers: ["Sparrow", "Chicken", "Eagle", "Bat"],
            correct: "Chicken"
        },
        {
            question: "What orbits the Earth?",
            answers: ["The Sun", "Mars", "The Moon", "Venus"],
            correct: "The Moon"
        },
        {
            question: "What is H₂O commonly known as?",
            answers: ["Salt", "Sugar", "Air", "Water"],
            correct: "Water"
        },
        {
            question: "Which planet is known as the 'Red Planet'?",
            answers: ["Earth", "Mars", "Jupiter", "Saturn"],
            correct: "Mars"
        },
        {
            question: "What process do plants use to make their food?",
            answers: ["Respiration", "Digestion", "Photosynthesis", "Germination"],
            correct: "Photosynthesis"
        },
        {
            question: "The fastest animal on land is the…",
            answers: ["Lion", "Cheetah", "Gazelle", "Tiger"],
            correct: "Cheetah"
        },
        {
            question: "Which part of a plant absorbs sunlight?",
            answers: ["Roots", "Stem", "Flower", "Leaves"],
            correct: "Leaves"
        },
        {
            question: "What is the center of our solar system?",
            answers: ["Earth", "The Moon", "The Sun", "Mars"],
            correct: "The Sun"
        },
        {
            question: "Which material is a good electrical conductor?",
            answers: ["Wood", "Plastic", "Rubber", "Copper"],
            correct: "Copper"
        },
        {
            question: "What does a barometer measure?",
            answers: ["Temperature", "Wind speed", "Humidity", "Air pressure"],
            correct: "Air pressure"
        },
        {
            question: "How many bones does the human body have?",
            answers: ["100", "206", "300", "150"],
            correct: "206"
        },
        {
            question: "What gas do humans breathe out?",
            answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
            correct: "Carbon Dioxide"
        },
        {
            question: "Which state of matter has a definite shape and volume?",
            answers: ["Liquid", "Gas", "Plasma", "Solid"],
            correct: "Solid"
        },
        {
            question: "A caterpillar turns into a…",
            answers: ["Worm", "Spider", "Butterfly", "Bee"],
            correct: "Butterfly"
        },
        {
            question: "What is energy from the wind called?",
            answers: ["Solar energy", "Geothermal energy", "Kinetic energy", "Wind energy"],
            correct: "Wind energy"
        },
        {
            question: "Which of these is a mammal?",
            answers: ["Shark", "Frog", "Bat", "Lizard"],
            correct: "Bat"
        },
        {
            question: "What causes tides in the ocean?",
            answers: ["Wind", "Earthquakes", "The Moon's gravity", "Underwater volcanoes"],
            correct: "The Moon's gravity"
        },
        {
            question: "Sound travels fastest through which medium?",
            answers: ["Air", "Water", "Vacuum", "Steel"],
            correct: "Steel"
        },
        {
            question: "What is the thin layer of air around the Earth called?",
            answers: ["Hydrosphere", "Lithosphere", "Atmosphere", "Biosphere"],
            correct: "Atmosphere"
        },
        {
            question: "Which one is an amphibian?",
            answers: ["Turtle", "Salamander", "Snake", "Crocodile"],
            correct: "Salamander"
        },
        {
            question: "What is the process of water turning into vapor called?",
            answers: ["Condensation", "Melting", "Evaporation", "Freezing"],
            correct: "Evaporation"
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
        
        quizTitleElement.textContent = `Quiz: Animals (Question ${currentQuestionIndex + 1}/${questions.length})`;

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