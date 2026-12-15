
const quizBoard =
    document.getElementById("quiz-board");

const quizResult =
    document.getElementById("quiz-result");

const quizQuestion =
    document.getElementById("quiz-question");

const quizOptions =
    document.getElementById("quiz-options");

const quizQuestionCount =
    document.getElementById("quiz-question-count");

const quizLiveScore =
    document.getElementById("quiz-live-score");

const quizProgressTrack =
    document.getElementById("quiz-progress-track");

const quizProgressFill =
    document.getElementById("quiz-progress-fill");

const quizFeedback =
    document.getElementById("quiz-feedback");

const quizFeedbackIcon =
    document.getElementById("quiz-feedback-icon");

const quizFeedbackText =
    document.getElementById("quiz-feedback-text");

const quizNextButton =
    document.getElementById("quiz-next");

const quizNextLabel =
    document.getElementById("quiz-next-label");

const quizRestartButton =
    document.getElementById("quiz-restart");

const quizFinalScore =
    document.getElementById("quiz-final-score");

const quizResultStars =
    document.getElementById("quiz-result-stars");

const quizResultMessage =
    document.getElementById("quiz-result-message");

const quizResultTitle =
    document.getElementById("quiz-result-title");

let quizQueue = [];
let quizCurrentIndex = 0;
let quizScore = 0;
let quizSelectedAnswer = null;
let quizFinished = false;

function quizText(key) {
    return translations[currentLanguage][key];
}

function getQuizFood(foodId) {
    return foods.find(food => food.id === foodId)
        || quizExtraFoods[foodId];
}

function shuffleQuizItems(items) {
    const shuffled = [...items];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [shuffled[i], shuffled[j]] =
            [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

function quizStarIcon(earned = true) {
    return `
        <svg viewBox="0 0 32 32"
             aria-hidden="true">

            <path d="M16 2L20 11L30 12
                     L23 19L25 29L16 24
                     L7 29L9 19L2 12L12 11Z"
                  fill="${earned ? "#F4BD4D" : "#E5E8DF"}"
                  stroke="${earned ? "#D99B32" : "#C5CCBF"}"
                  stroke-width="1.5"/>

        </svg>
    `;
}

function quizCheckIcon() {
    return `
        <svg viewBox="0 0 24 24"
             aria-hidden="true">

            <path d="M5 12L10 17L19 7"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  fill="none"/>

        </svg>
    `;
}

function quizWrongIcon() {
    return `
        <svg viewBox="0 0 24 24"
             aria-hidden="true">

            <path d="M6 6L18 18M18 6L6 18"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  fill="none"/>

        </svg>
    `;
}

function prepareQuizQuestions() {
    return shuffleQuizItems(quizQuestions).map(
        question => ({
            ...question,
            options: shuffleQuizItems(
                question.options
            )
        })
    );
}

function updateQuizProgress() {
    const total = quizQueue.length;

    const answeredCount =
        quizCurrentIndex +
        (quizSelectedAnswer !== null ? 1 : 0);

    quizQuestionCount.textContent =
        `${quizText("question")} ` +
        `${Math.min(quizCurrentIndex + 1, total)} / ${total}`;

    quizLiveScore.textContent =
        `${quizScore} / ${total}`;

    quizProgressTrack.setAttribute(
        "aria-valuemax",
        String(total)
    );

    quizProgressTrack.setAttribute(
        "aria-valuenow",
        String(answeredCount)
    );

    quizProgressTrack.setAttribute(
        "aria-label",
        quizText("quizProgress")
    );

    quizProgressFill.style.width =
        total
            ? `${answeredCount / total * 100}%`
            : "0%";
}

function renderQuizOptions() {
    const question = quizQueue[quizCurrentIndex];

    if (!question) {
        return;
    }

    const answered =
        quizSelectedAnswer !== null;

    quizOptions.innerHTML = question.options.map(
        (foodId, index) => {
            const food = getQuizFood(foodId);

            const correct =
                foodId === question.answer;

            const selected =
                foodId === quizSelectedAnswer;

            let stateClass = "";
            let indicator = "";

            if (answered) {
                if (correct) {
                    stateClass = "correct";
                    indicator = quizCheckIcon();

                } else if (selected) {
                    stateClass = "incorrect";
                    indicator = quizWrongIcon();

                } else {
                    stateClass = "unselected";
                }
            }

            let accessibleLabel =
                food.name[currentLanguage];

            if (answered && correct) {
                accessibleLabel +=
                    `, ${quizText("correctAnswer")}`;

            } else if (answered && selected) {
                accessibleLabel +=
                    `, ${quizText("incorrectAnswer")}`;
            }

            return `
                <button
                    type="button"
                    class="quiz-option ${stateClass}"
                    data-quiz-answer="${foodId}"
                    aria-label="${accessibleLabel}"
                    ${answered ? "disabled" : ""}
                    style="
                        --option-color: ${food.color};
                        animation-delay: ${index * 40}ms;
                    "
                >

                    ${indicator ? `
                        <span class="quiz-option-indicator">
                            ${indicator}
                        </span>
                    ` : ""}

                    <span class="quiz-option-art">
                        ${renderFoodIllustration(foodId)}
                    </span>

                    <span class="quiz-option-name">
                        ${food.name[currentLanguage]}
                    </span>

                </button>
            `;
        }
    ).join("");
}

function updateQuizFeedback() {
    quizFeedback.className = "quiz-feedback";

    if (quizSelectedAnswer === null) {
        quizFeedbackIcon.innerHTML = "";

        quizFeedbackText.textContent =
            quizText("tapCorrectPicture");

        quizNextButton.hidden = true;

        return;
    }

    const question = quizQueue[quizCurrentIndex];

    const isCorrect =
        quizSelectedAnswer === question.answer;

    quizFeedback.classList.add(
        isCorrect ? "correct" : "incorrect"
    );

    quizFeedbackIcon.innerHTML =
        isCorrect ? quizStarIcon() : "";

    quizFeedbackText.textContent =
        isCorrect
            ? quizText("veryGood")
            : quizText("goodTry");

    const lastQuestion =
        quizCurrentIndex === quizQueue.length - 1;

    quizNextLabel.textContent =
        lastQuestion
            ? quizText("seeResults")
            : quizText("nextQuestion");

    quizNextButton.hidden = false;
}

function renderQuizQuestion(moveFocus = false) {
    const question = quizQueue[quizCurrentIndex];

    if (!question) {
        return;
    }

    quizQuestion.textContent =
        question.question[currentLanguage];

    renderQuizOptions();
    updateQuizProgress();
    updateQuizFeedback();

    if (moveFocus) {
        quizQuestion.focus({
            preventScroll: true
        });
    }
}

function selectQuizAnswer(foodId) {
    if (
        quizFinished ||
        quizSelectedAnswer !== null
    ) {
        return;
    }

    const question = quizQueue[quizCurrentIndex];

    if (
        !question ||
        !question.options.includes(foodId)
    ) {
        return;
    }

    quizSelectedAnswer = foodId;

    if (foodId === question.answer) {
        quizScore += 1;
    }

    renderQuizOptions();
    updateQuizProgress();
    updateQuizFeedback();

    quizNextButton.focus({
        preventScroll: true
    });
}

function getQuizResultMessage() {
    const percentage =
        quizScore / quizQueue.length * 100;

    if (percentage === 100) {
        return quizText("quizPerfect");
    }

    if (percentage >= 70) {
        return quizText("quizGreat");
    }

    if (percentage >= 40) {
        return quizText("quizGood");
    }

    return quizText("quizKeepLearning");
}

function updateQuizResult() {
    quizFinalScore.textContent =
        `${quizScore} / ${quizQueue.length}`;

    quizResultMessage.textContent =
        getQuizResultMessage();
}

function showQuizResult() {
    quizFinished = true;

    quizBoard.hidden = true;
    quizResult.hidden = false;

    quizResultStars.innerHTML = Array.from(
        { length: quizQueue.length },
        (_, index) => quizStarIcon(
            index < quizScore
        )
    ).join("");

    updateQuizResult();

    quizResultTitle.focus();
}

function nextQuizQuestion() {
    if (
        quizSelectedAnswer === null ||
        quizFinished
    ) {
        return;
    }

    if (quizCurrentIndex >= quizQueue.length - 1) {
        showQuizResult();
        return;
    }

    quizCurrentIndex += 1;
    quizSelectedAnswer = null;

    renderQuizQuestion(true);
}

function startQuiz(moveFocus = false) {
    quizQueue = prepareQuizQuestions();

    quizCurrentIndex = 0;
    quizScore = 0;
    quizSelectedAnswer = null;
    quizFinished = false;

    quizResult.hidden = true;
    quizBoard.hidden = false;

    quizResultStars.innerHTML = "";

    renderQuizQuestion(moveFocus);
}

quizOptions.addEventListener("click", event => {
    const button = event.target.closest(
        "[data-quiz-answer]"
    );

    if (!button || button.disabled) {
        return;
    }

    selectQuizAnswer(
        button.dataset.quizAnswer
    );
});

quizNextButton.addEventListener(
    "click",
    nextQuizQuestion
);

quizRestartButton.addEventListener(
    "click",
    () => startQuiz(true)
);

document.addEventListener(
    "languageChanged",
    () => {
        if (quizFinished) {
            updateQuizResult();
        } else {
            renderQuizQuestion();
        }
    }
);

startQuiz();
