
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

        chooseFoodGroup: "ಆಹಾರ ಗುಂಪನ್ನು ಆರಿಸಿ"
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

        chooseFoodGroup: "Choose a Food Group"
    }
};

const availableModules = new Set([
    "food"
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

            button.classList.toggle("active", isActive);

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
