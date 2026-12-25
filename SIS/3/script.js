const questions = [
    {
        question: "What are the main ingredients in a cappuccino?",
        options: [
            "Espresso, steamed milk, and milk foam",
            "Espresso and chocolate",
            "Coffee and whipped cream",
            "Espresso and ice"
        ],
        answer: 0
    },
    {
        question: "Which coffee has equal parts espresso, steamed milk, and milk foam?",
        options: [
            "Americano",
            "Cappuccino",
            "Espresso",
            "Macchiato"
        ],
        answer: 1
    },
    {
        question: "What is an Americano?",
        options: [
            "Espresso with hot water",
            "Espresso with chocolate",
            "Coffee with cold milk",
            "Espresso with whipped cream"
        ],
        answer: 0
    },
    {
        question: "Which coffee is served in a small cup and has a strong flavor?",
        options: [
            "Latte",
            "Mocha",
            "Espresso",
            "Frappuccino"
        ],
        answer: 2
    },
    {
        question: "Which coffee contains chocolate?",
        options: [
            "Americano",
            "Macchiato",
            "Flat White",
            "Mocha"
        ],
        answer: 3
    }
];

const questionBox = document.getElementById("questions");
const result = document.getElementById("result");
const reset = document.getElementById("reset");
const score = document.getElementById("score");
const message = document.getElementById("message");

function showQuestions() {
    questionBox.innerHTML = "";
    questions.forEach(function(item, index) {
        let html = `
            <div class="card bg-danger-subtle p-3 mb-4 rounded-4">
                <h5 class="bg-white p-3 rounded-3">
                    Question ${index + 1}. ${item.question}
                </h5>
        `;
        item.options.forEach(function(option, i) {
            html += `
                <div class="form-check bg-white p-3 mb-2 rounded-3">
                    <input class="form-check-input ms-1"
                           type="radio"
                           name="q${index}"
                           value="${i}"
                           id="q${index}_${i}">
                    <label class="form-check-label ms-2"
                           for="q${index}_${i}">
                        ${option}
                    </label>
                </div>
            `;
        });
        html += `</div>`;
        questionBox.innerHTML += html;
    });
}

// Calculate result
result.addEventListener("click", function() {
    let points = 0;

    questions.forEach(function(item, index) {
        const answer = document.querySelector(
            'input[name="q' + index + '"]:checked'
        );
        if (answer && Number(answer.value) === item.answer) {
            points++;
        }
    });
    score.textContent = "Your Score: " + points + "/" + questions.length;
    if (points === questions.length) {
        message.textContent = "Perfect! You are a coffee expert!";
    } else if (points >= 3) {
        message.textContent = "Great job! You know coffee well!";
    } else {
        message.textContent = "Keep learning about coffee!";
    }
});

// Reset quiz
reset.addEventListener("click", function() {
    showQuestions();
    score.textContent = "Your Score: -/5";
    message.textContent = "Good luck!";
});

showQuestions();
