const kannadaAppreciations = [
    "ಶಭಾಷ್!",
    "ಭೇಷ್!",
    "ಅದ್ಭುತ!",
    "ವಾಹ್! ಸರಿಯಾದ ಉತ್ತರ!",
    "ಸೂಪರ್!"
];

const translations = {
    kn: {
        brand: "ಪುಟ್ಟ ಪೋಷಣಾ",
        brandSub: "Putta Poshana",

        heroTitle: "ಆಟವಾಡೋಣ, ಆರೋಗ್ಯವಾಗಿರೋಣ!",
        heroDescription: "ಆಟಗಳ ಮೂಲಕ ಆಹಾರದ ಬಗ್ಗೆ ತಿಳಿಯೋಣ.",

        activityTitle: "ಏನು ಮಾಡೋಣ?",

        foodTitle: "ಆಹಾರ ಗುಂಪುಗಳು",
        foodDescription: "ಆಹಾರದ ಬಗ್ಗೆ ತಿಳಿಯೋಣ",

        gameTitle: "ಆರೋಗ್ಯಕರ ಆಹಾರದ ಆಟ",
        gameDescription: "ಸರಿಯಾದ ಬುಟ್ಟಿಯನ್ನು ಆರಿಸೋಣ",

        plateTitle: "ನನ್ನ ಸಮತೋಲಿತ ಊಟ",
        plateDescription: "ನಮ್ಮ ಊಟದ ತಟ್ಟೆಯನ್ನು ತುಂಬಿಸೋಣ",

        quizTitle: "ಮೋಜಿನ ರಸಪ್ರಶ್ನೆ",
        quizDescription: "ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸೋಣ",

        parentsTitle: "ಪೋಷಕರು ಮತ್ತು ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯರು",
        parentsDescription: "ಮಕ್ಕಳ ಆಹಾರ ಮತ್ತು ಆರೋಗ್ಯದ ಮಾರ್ಗದರ್ಶನ",

        footer: "ಪುಟ್ಟ ಪೋಷಣಾ • ಮಕ್ಕಳ ಆರೋಗ್ಯಕ್ಕಾಗಿ",

        comingSoon: "ಈ ವಿಭಾಗದ ಅಭಿವೃದ್ಧಿ ಇನ್ನೂ ಪೂರ್ಣಗೊಂಡಿಲ್ಲ.",

        home: "ಮುಖಪುಟ",
        backHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",

        foodPageDescription: "ಆಹಾರದ ಬಗ್ಗೆ ತಿಳಿಯೋಣ!",
        chooseFoodGroup: "ಆಹಾರ ಗುಂಪನ್ನು ಆರಿಸಿ",

        gameInstructions: "ಆಹಾರವನ್ನು ಸರಿಯಾದ ಬುಟ್ಟಿಗೆ ಹಾಕಿ ಅಥವಾ ಬುಟ್ಟಿಯನ್ನು ಒತ್ತಿ.",

        chooseBasket: "ಸರಿಯಾದ ಬುಟ್ಟಿಯನ್ನು ಆರಿಸಿ",

        healthyFood: "ಆರೋಗ್ಯಕರ ಆಹಾರ",
        junkFood: "ಜಂಕ್ ಫುಡ್",

        round: "ಸುತ್ತು",

        get veryGood() {
            const index = Math.floor(
                Math.random() * kannadaAppreciations.length
            );

            return kannadaAppreciations[index];
        },

        tryAgain: "ಮತ್ತೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸಿ!",

        gameCompleted: "ಶಭಾಷ್! ಆಟವನ್ನು ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ!",
        starsEarned: "ನಕ್ಷತ್ರಗಳು",
        playAgain: "ಮತ್ತೆ ಆಟವಾಡಿ",

        gameProgress: "ಆಟದ ಪ್ರಗತಿ",

        plateInstructions: "ಪ್ರತಿ ಆಹಾರ ಗುಂಪಿನಿಂದ ಒಂದೊಂದು ಆಹಾರವನ್ನು ಆರಿಸಿ.",

        fillPlate: "ತಟ್ಟೆಯನ್ನು ತುಂಬಿಸಿ",

        chooseOneFood: "ಒಂದು ಆಹಾರವನ್ನು ಆರಿಸಿ",

        plateProgress: "ತಟ್ಟೆಯ ಪ್ರಗತಿ",

        emptySlot: "ಖಾಲಿ",

        plateEmptyMessage: "ಆಹಾರವನ್ನು ಆರಿಸಿ ತಟ್ಟೆಗೆ ಸೇರಿಸಿ.",

        foodAdded: "ಚೆನ್ನಾಗಿದೆ! ಉಳಿದ ಆಹಾರ ಗುಂಪುಗಳನ್ನೂ ಆರಿಸಿ.",

        plateComplete: "ಶಭಾಷ್! ನಿಮ್ಮ ತಟ್ಟೆ ಪೂರ್ಣವಾಗಿದೆ!",

        resetPlate: "ಮತ್ತೆ ಪ್ರಾರಂಭಿಸಿ",

        quizInstructions: "ಚಿತ್ರಗಳನ್ನು ನೋಡಿ ಸರಿಯಾದ ಉತ್ತರವನ್ನು ಆರಿಸಿ.",

        question: "ಪ್ರಶ್ನೆ",

        quizProgress: "ರಸಪ್ರಶ್ನೆಯ ಪ್ರಗತಿ",

        tapCorrectPicture: "ಸರಿಯಾದ ಚಿತ್ರವನ್ನು ಒತ್ತಿ.",

        correctAnswer: "ಸರಿಯಾದ ಉತ್ತರ",

        incorrectAnswer: "ತಪ್ಪಾದ ಉತ್ತರ",

        goodTry: "ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಸರಿಯಾದ ಉತ್ತರವನ್ನು ನೋಡಿ.",

        nextQuestion: "ಮುಂದಿನ ಪ್ರಶ್ನೆ",

        seeResults: "ಫಲಿತಾಂಶ ನೋಡಿ",

        quizCompleted: "ರಸಪ್ರಶ್ನೆ ಪೂರ್ಣಗೊಂಡಿದೆ!",

        yourScore: "ನಿಮ್ಮ ಅಂಕ",

        quizPerfect: "ಅದ್ಭುತ! ಎಲ್ಲಾ ಉತ್ತರಗಳು ಸರಿಯಾಗಿವೆ!",

        quizGreat: "ಶಭಾಷ್! ಇನ್ನಷ್ಟು ಕಲಿಯೋಣ!",

        quizGood: "ಒಳ್ಳೆಯ ಪ್ರಯತ್ನ! ಇನ್ನಷ್ಟು ಅಭ್ಯಾಸ ಮಾಡೋಣ!",

        quizKeepLearning: "ಚೆನ್ನಾಗಿ ಪ್ರಯತ್ನಿಸಿದ್ದೀರಿ! ಮತ್ತೆ ಕಲಿಯೋಣ, ಆಟವಾಡೋಣ!"
    },

    en: {
        brand: "Putta Poshana",
        brandSub: "ಪುಟ್ಟ ಪೋಷಣಾ",

        heroTitle: "Let's Play, Let's Eat Healthy!",
        heroDescription: "Learn about food through fun activities.",

        activityTitle: "Let's Explore",

        foodTitle: "Food Groups",
        foodDescription: "Learn about different foods",

        gameTitle: "Healthy vs Junk Food",
        gameDescription: "Choose the right basket",

        plateTitle: "My Balanced Plate",
        plateDescription: "Build your healthy meal",

        quizTitle: "Fun Quiz",
        quizDescription: "Let's answer some questions",

        parentsTitle: "Parents & Anganwadi Workers",
        parentsDescription: "Food and health guidance for children",

        footer: "Putta Poshana • For healthier children",

        comingSoon: "This module is still under development.",

        home: "Home",
        backHome: "Back to Home",

        foodPageDescription: "Let's learn about our food!",
        chooseFoodGroup: "Choose a Food Group",

        gameInstructions: "Drag the food into the right basket or tap the basket.",

        chooseBasket: "Choose the right basket",

        healthyFood: "Healthy Food",
        junkFood: "Junk Food",

        round: "Round",
        veryGood: "Very Good!",
        tryAgain: "Try Again!",

        gameCompleted: "Well Done!",
        starsEarned: "Stars Earned",
        playAgain: "Play Again",

        gameProgress: "Game progress",

        plateInstructions: "Choose one food from each food group.",

        fillPlate: "Fill Your Plate",

        chooseOneFood: "Choose one food",

        plateProgress: "Plate progress",

        emptySlot: "Empty",

        plateEmptyMessage: "Choose a food to add it to your plate.",

        foodAdded: "Great! Choose foods from the remaining groups.",

        plateComplete: "Very Good! Your plate is complete!",

        resetPlate: "Start Again",

        quizInstructions: "Look at the pictures and choose the correct answer.",

        question: "Question",

        quizProgress: "Quiz progress",

        tapCorrectPicture: "Tap the correct picture.",

        correctAnswer: "Correct answer",

        incorrectAnswer: "Incorrect answer",

        goodTry: "Good Try! Look at the correct answer.",

        nextQuestion: "Next Question",

        seeResults: "See Results",

        quizCompleted: "Quiz Completed!",

        yourScore: "Your Score",

        quizPerfect: "Excellent! You got every answer right!",

        quizGreat: "Great job! Keep learning!",

        quizGood: "Good effort! Keep practising!",

        quizKeepLearning: "Well tried! Let's learn and play again!"
    }
};

const availableModules = new Set([
    "food",
    "game",
    "plate",
    "quiz",
    "parents"
]);

function getSavedLanguage() {
    try {
        const saved = localStorage.getItem(
            "putta-poshana-language"
        );

        return saved === "en" ? "en" : "kn";
    } catch {
        return "kn";
    }
}

let currentLanguage = getSavedLanguage();

function updatePageTitle(language) {
    const page = document.body.dataset.page;

    if (page === "food") {
        document.title = language === "kn"
            ? "ಆಹಾರ ಗುಂಪುಗಳು | ಪುಟ್ಟ ಪೋಷಣಾ"
            : "Food Groups | Putta Poshana";

        return;
    }

    if (page === "game") {
        document.title = language === "kn"
            ? "ಆರೋಗ್ಯಕರ ಆಹಾರದ ಆಟ | ಪುಟ್ಟ ಪೋಷಣಾ"
            : "Healthy vs Junk Food | Putta Poshana";

        return;
    }

    if (page === "plate") {
        document.title = language === "kn"
            ? "ನನ್ನ ಸಮತೋಲಿತ ಊಟ | ಪುಟ್ಟ ಪೋಷಣಾ"
            : "My Balanced Plate | Putta Poshana";

        return;
    }

    if (page === "quiz") {
        document.title = language === "kn"
            ? "ಮೋಜಿನ ರಸಪ್ರಶ್ನೆ | ಪುಟ್ಟ ಪೋಷಣಾ"
            : "Fun Quiz | Putta Poshana";

        return;
    }

    document.title = language === "kn"
        ? "ಪುಟ್ಟ ಪೋಷಣಾ | Putta Poshana"
        : "Putta Poshana | ಪುಟ್ಟ ಪೋಷಣಾ";
}

function setLanguage(language) {
    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    document.documentElement.lang = language;

    updatePageTitle(language);

    document.querySelectorAll("[data-i18n]")
        .forEach(element => {
            const key = element.dataset.i18n;

            if (translations[language][key] !== undefined) {
                element.textContent =
                    translations[language][key];
            }
        });

    document.querySelectorAll("[data-i18n-label]")
        .forEach(element => {
            const key = element.dataset.i18nLabel;

            if (translations[language][key] !== undefined) {
                element.setAttribute(
                    "aria-label",
                    translations[language][key]
                );
            }
        });

    document.querySelectorAll("[data-lang]")
        .forEach(button => {
            const isActive =
                button.dataset.lang === language;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );
        });

    const status =
        document.getElementById("module-status");

    if (status && !status.hidden) {
        status.textContent =
            translations[language].comingSoon;
    }

    try {
        localStorage.setItem(
            "putta-poshana-language",
            language
        );
    } catch {
        // Language switching works without storage.
    }

    document.dispatchEvent(
        new CustomEvent("languageChanged", {
            detail: { language }
        })
    );
}

document.querySelectorAll("[data-lang]")
    .forEach(button => {
        button.addEventListener("click", () => {
            setLanguage(button.dataset.lang);
        });
    });

document.querySelectorAll("[data-module]")
    .forEach(link => {
        link.addEventListener("click", event => {
            const moduleName = link.dataset.module;

            if (availableModules.has(moduleName)) {
                return;
            }

            event.preventDefault();

            const status =
                document.getElementById("module-status");

            if (status) {
                status.textContent =
                    translations[currentLanguage].comingSoon;

                status.hidden = false;

                status.scrollIntoView({
                    block: "nearest",
                    behavior: "instant"
                });
            }
        });
    });

window.addEventListener("pageshow", () => {
    setLanguage(getSavedLanguage());
});

setLanguage(currentLanguage);