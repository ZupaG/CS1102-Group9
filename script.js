let currentQuestionIndex = 0;
let timer;
let selectedOption = null;
let is5050Used = false;
let timeLeft = 30; 
let isAudienceUsed = false;
let isCallUsed = false;

function handleChoice(index) {
    if (document.getElementById(`opt${index}`).style.visibility === "hidden") {
        return;
    }
    selectedOption = index; 
    
    
    document.getElementById('speech-bubble').innerText = "Are you certain?";
    
    
    document.getElementById('confirm-box').style.display = 'block';
}

function confirmAnswer(isYes) {
    if (!isYes) {
        // If they say "No", hide the box and let them pick again
        document.getElementById('confirm-box').style.display = 'none';
        document.getElementById('speech-bubble').innerText = "Take your time...";
        return;
    }

    // If "Yes", start your 1.5s reveal logic and flashing animation!
    document.getElementById('confirm-box').style.display = 'none';
    processReveal(); 
}


const questions = [
    {
        question: "In Credit Risk, what is a 'Black Box' model?",
        options: ["A: Clear logic", "B: Uninterpretable model", "C: A type of bank vault", "D: Manual data entry"],
        answer: 1 // B is correct
    },
    {
        question: "What is 'Concept Drift' in the context of credit models?",
        options: ["A: Data being stolen by hackers", "B: Accuracy drop due to changing economic environments", "C: Moving data from one server to another", "D: A type of marketing strategy"],
        answer: 1 // B is correct
    },
    {
        question: "Which traditional statistical method is known for high interpretability and regulatory favor?",
        options: ["A: Neural Networks", "B: XGBoost", "C: Logistic Regression", "D: Random Forest"],
        answer: 2 // C is correct
    },
    {
        question: "What does the term 'Data Leakage' refer to?",
        options: ["A: Intentional sharing of data with partners", "B: Accidentally using future information to train a model", "C: Deleting old customer records", "D: Encrypting sensitive data"],
        answer: 1 // B is correct
    },
    {
        question: "Which explainability technique provides 'actionable advice' (e.g., 'If you increase income by 30%') to rejected applicants?",
        options: ["A: SHAP", "B: Feature Importance", "C: Counterfactual Explanations", "D: LIME"],
        answer: 2 // C is correct
    },
    {
        question: "What is the primary difference between Feature Attribution and Feature Importance?",
        options: ["A: Importance is for individuals; Attribution is for the whole model", "B: Attribution is for individuals; Importance is for the whole model", "C: There is no difference", "D: Importance only works for linear models"],
        answer: 1 // B is correct
    },
    {
        question: "According to the document, which model type offers the highest predictive power but lowest innate interpretability?",
        options: ["A: Logistic Regression", "B: Tree-Ensembles", "C: Neural Networks", "D: Linear Regression"],
        answer: 2 // C is correct
    },
    {
        question: "What is a limitation of the LIME explainability method?",
        options: ["A: It is only for tree models", "B: It is very slow", "C: It can be unstable and yield inconsistent results", "D: It requires a PhD to use"],
        answer: 2 // C is correct
    },
    {
        question: "Which privacy attack involves reconstructing training data from a model's output?",
        options: ["A: Model inversion attack", "B: Membership inference attack", "C: Phishing attack", "D: Concept drift attack"],
        answer: 0 // A is correct
    },
    {
        question: "Under the GDPR, what is the 'Right to Interpretation' (or Right to Know)?",
        options: ["A: Right to see the CEO's salary", "B: Right to meaningful information about the logic of automated decisions", "C: Right to change your name in the system", "D: Right to a lower interest rate"],
        answer: 1 // B is correct
    },
    {
        question: "The 2019 Apple Card controversy was primarily about which issue?",
        options: ["A: High interest rates", "B: Alleged gender discrimination in credit limits", "C: Slow app performance", "D: Data leakage to social media"],
        answer: 1 // B is correct
    },
    {
        question: "What is 'Alternative Data' in modern credit modeling?",
        options: ["A: Only income and debt", "B: Utility payments, social media, and digital footprints", "C: Data that is incorrect", "D: Competitor bank data"],
        answer: 1 // B is correct
    },
    {
        question: "Which method is described as the 'most comprehensive' for tree models but slow with many features?",
        options: ["A: LIME", "B: SHAP", "C: Integrated Gradients", "D: Permutation Importance"],
        answer: 1 // B is correct
    },
    {
        question: "In the Ally Financial case (2013), what was the outcome of the CFPB investigation?",
        options: ["A: No fines were issued", "B: Ally was ordered to pay $90M in restitution and penalties", "C: The bank was closed down", "D: The model was deleted"],
        answer: 1 // B is correct
    },
    {
        question: "What is 'Differential Privacy'?",
        options: ["A: Sharing data with everyone", "B: Adding calibration noise during training to protect individuals", "C: A type of firewall", "D: Only allowing managers to see data"],
        answer: 1 // B is correct
    },
    {
        question: "Which 'drift' is caused by sudden crises like a pandemic?",
        options: ["A: Gradual drift", "B: Cyclical drift", "C: Sudden drift", "D: Random drift"],
        answer: 2 // C is correct
    }
];

function startQuiz() {
    document.getElementById('home-page').style.display = 'none';
    document.getElementById('quiz-page').style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    const q = questions[currentQuestionIndex];
    document.getElementById('question-text').innerText = q.question;
    document.getElementById('opt0').innerText = q.options[0];
    document.getElementById('opt1').innerText = q.options[1];
    document.getElementById('opt2').innerText = q.options[2];
    document.getElementById('opt3').innerText = q.options[3];
    for (let i = 0; i < 4; i++) {
        document.getElementById(`opt${i}`).style.visibility = "visible";
        document.getElementById(`opt${i}`).disabled = false; // Just in case you disabled them
    }

    resetTimer();

}

function resetTimer() {
    clearInterval(timer); // Now this works because 'timer' is declared above
    timeLeft = 30;
    
    // 2. Updated to match the new ID 'timer-text'
    const textElement = document.getElementById('timer-text');
    if (textElement) textElement.innerText = timeLeft;
    
    // Reset the circle color and position immediately
    const progressElement = document.getElementById('progress-bar');
    if (progressElement) {
        progressElement.style.strokeDashoffset = 0;
        progressElement.style.stroke = "#edb110";
    }

    timer = setInterval(() => {
        timeLeft--;
        updateTimerUI();

        if (timeLeft <= 0) {
            clearInterval(timer);
            // Check if questionFailed is defined in your script
            if (typeof questionFailed === "function") {
                questionFailed("Time is up!");
            }
        }
    }, 1000);
}

function processReveal() {
    // Stop the timer as soon as they confirm
    clearInterval(timer);

    document.getElementById('speech-bubble').innerText = "Let's see...";
    
    // 1. Add the flashing class for tension
    document.body.classList.add('flashing');

    // 2. The 1.5 second "Millionaire Pause"
    setTimeout(() => {
        document.body.classList.remove('flashing');
        revealAnswer();
    }, 1500);
}

function revealAnswer() {
    const correctIdx = questions[currentQuestionIndex].answer;
    const selectedBtn = document.getElementById(`opt${selectedOption}`);

    if (selectedOption === correctIdx) {
        // SUCCESS LOGIC
        selectedBtn.classList.add('correct'); // Turns green
        document.getElementById('speech-bubble').innerText = "Congratulations! That's correct.";
        
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                resetOptionStyles();
                loadQuestion();
            } else {
                document.getElementById('speech-bubble').innerText = "Incredible! You've mastered Explainable AI.";
            }
        }, 2000);
    } else {
        // FAILURE LOGIC
        selectedBtn.classList.add('wrong'); // Turns red
        document.getElementById(`opt${correctIdx}`).classList.add('correct'); // Highlight the right one
        document.getElementById('speech-bubble').innerText = "What a shame... incorrect.";
        
        setTimeout(() => {
            alert("Game Over! Try studying the explainability techniques again.");
            location.reload(); // Restarts the game
        }, 2000);
    }
}

function resetOptionStyles() {
    for (let i = 0; i < 4; i++) {
        document.getElementById(`opt${i}`).classList.remove('correct', 'wrong');
    }
}

function questionFailed(reason) {
    document.getElementById('speech-bubble').innerText = reason;
    alert("Question Failed: " + reason);
    location.reload();
}

function updateTimerUI() {
    const textElement = document.getElementById('timer-text');
    const progressElement = document.getElementById('progress-bar');
    
    // Ensure textElement exists before updating
    if (textElement) textElement.innerText = timeLeft;

    if (progressElement) {
        const offset = 220 - (timeLeft / 30) * 220;
        progressElement.style.strokeDashoffset = offset;

        if (timeLeft <= 10) {
            progressElement.style.stroke = "#ff4500";
        } else {
            progressElement.style.stroke = "#edb110";
        }
    }
}


function use5050() {
    if (is5050Used) return; // Prevent using it twice
    
    const correctAnswerIndex = questions[currentQuestionIndex].answer;
    let choicesToRemove = [];

    // 1. Find all incorrect indices
    for (let i = 0; i < 4; i++) {
        if (i !== correctAnswerIndex) {
            choicesToRemove.push(i);
        }
    }

    // 2. Randomly shuffle the incorrect indices
    choicesToRemove.sort(() => Math.random() - 0.5);

    // 3. Pick the first two from the shuffled list and hide them
    for (let i = 0; i < 2; i++) {
        const indexToHide = choicesToRemove[i];
        const btn = document.getElementById(`opt${indexToHide}`);
        btn.style.visibility = "hidden"; // Using hidden keeps the layout stable
    }

    // 4. Mark as used and disable the lifeline button
    is5050Used = true;
    document.getElementById('lifeline-5050').style.opacity = "0.3";
    document.getElementById('lifeline-5050').style.pointerEvents = "none";
}

function openHelp(type) {
    if (type === 1) { // 📊 Audience Poll
        if (isAudienceUsed) return;
        
        // 1. Mark as used and disable the button (Using your preferred logic)
        isAudienceUsed = true;
        const audienceBtn = document.querySelector('button[onclick="openHelp(1)"]'); 
        // Note: It's safer to give the button an id="lifeline-audience"
        if (audienceBtn) {
            audienceBtn.style.opacity = "0.3";
            audienceBtn.style.pointerEvents = "none";
            audienceBtn.style.cursor = "not-allowed";
        }

        // 2. Show the modal and start the voting sequence
        document.getElementById('audience-modal').style.display = 'flex';
        
        // Reset bars to 0 first
        for(let i=0; i<4; i++) {
            document.getElementById(`bar${i}`).style.width = "0%";
            document.getElementById(`percent${i}`).innerText = "Voting...";
        }

        // 3. The "Waiting for Audience" delay
        setTimeout(() => {
            generatePollData();
        }, 2000);
    }
    else if (type === 2) { // 📞 Call-a-Friend
        if (isCallUsed) return;
        
        // 1. Lock and Dim the 📞 button (Using your preferred logic)
        isCallUsed = true;
        const callBtn = document.querySelector('button[onclick="openHelp(2)"]'); 
        if (callBtn) {
            callBtn.style.opacity = "0.3";
            callBtn.style.pointerEvents = "none";
        }

        // 2. Open the Modal
        document.getElementById('call-modal').style.display = 'flex';
        const chatWindow = document.getElementById('chat-window');
        chatWindow.innerHTML = ""; // Clear any previous call
        document.querySelector('.call-content h2').innerText = "Connecting to AI Expert...";

        // 3. Start the Cascading Dialogue Sequence
        startChatSequence();
    }
}

function generatePollData() {
    const correctIdx = questions[currentQuestionIndex].answer;
    let votes = [0, 0, 0, 0];
    
    // Logic: Correct answer gets 50-75%, others split the rest
    votes[correctIdx] = Math.floor(Math.random() * 25) + 50;
    let remaining = 100 - votes[correctIdx];

    for (let i = 0; i < 4; i++) {
        if (i !== correctIdx) {
            let share = Math.floor(Math.random() * remaining);
            votes[i] = share;
            remaining -= share;
        }
    }
    // Add leftover to any wrong answer that is still 0
    votes[votes.findIndex((v, i) => i !== correctIdx)] += remaining;

    // 3. Apply the data (CSS transition handles the "growth" animation)
    for (let i = 0; i < 4; i++) {
        const bar = document.getElementById(`bar${i}`);
        const percentText = document.getElementById(`percent${i}`);
        
        bar.style.width = votes[i] + "%";
        percentText.innerText = votes[i] + "%";
    }
}

function closeAudience() {
    document.getElementById('audience-modal').style.display = 'none';
}




