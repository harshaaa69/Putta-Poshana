
function parentsSetText(id, value) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = value;
    }
}

function parentsCheckIcon() {
    return `
        <svg viewBox="0 0 24 24"
             aria-hidden="true">

            <path d="M5 12L10 17L19 7"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="3"
                  stroke-linecap="round"
                  stroke-linejoin="round"/>

        </svg>
    `;
}

function renderDietTable(content) {
    const tableHead =
        document.getElementById("diet-table-head");

    const tableBody =
        document.getElementById("diet-table-body");

    const mobileDiet =
        document.getElementById("diet-mobile");

    tableHead.innerHTML = `
        <tr>
            ${content.tableHeaders.map(header => `
                <th scope="col">${header}</th>
            `).join("")}
        </tr>
    `;

    tableBody.innerHTML = content.weeklyDiet.map(
        day => `
            <tr>

                <th scope="row">
                    ${day[0]}
                </th>

                ${day.slice(1).map(meal => `
                    <td>${meal}</td>
                `).join("")}

            </tr>
        `
    ).join("");

    mobileDiet.innerHTML = content.weeklyDiet.map(
        day => `
            <article class="diet-day-card">

                <h3>${day[0]}</h3>

                <dl class="diet-day-meals">

                    ${day.slice(1).map(
                        (meal, index) => `
                            <div class="diet-meal">

                                <dt>
                                    ${content.tableHeaders[index + 1]}
                                </dt>

                                <dd>${meal}</dd>

                            </div>
                        `
                    ).join("")}

                </dl>

            </article>
        `
    ).join("");
}

function renderNutritionCards(content) {
    const nutritionGrid =
        document.getElementById("nutrition-grid");

    nutritionGrid.innerHTML =
        content.nutritionTips.map(tip => `
            <article class="nutrition-card">

                <img
                    src="../assets/images/foods/${tip.image}.webp"
                    class="nutrition-image"
                    alt=""
                    width="384"
                    height="384"
                    decoding="async"
                    loading="lazy"
                >

                <h3>${tip.title}</h3>

                <p>${tip.description}</p>

            </article>
        `).join("");
}

function renderCaregiverHabits(content) {
    const habitsList =
        document.getElementById("caregiver-habits");

    habitsList.innerHTML =
        content.habits.map(habit => `
            <li>

                <span class="habit-check">
                    ${parentsCheckIcon()}
                </span>

                <span>${habit}</span>

            </li>
        `).join("");
}

function renderMedicalGuidance(content) {
    parentsSetText(
        "doctor-title",
        content.doctorTitle
    );

    parentsSetText(
        "consultation-title",
        content.consultationTitle
    );

    parentsSetText(
        "emergency-title",
        content.emergencyTitle
    );

    const consultationList =
        document.getElementById("consultation-signs");

    const emergencyList =
        document.getElementById("emergency-signs");

    consultationList.innerHTML =
        content.consultationSigns.map(sign => `
            <li>${sign}</li>
        `).join("");

    emergencyList.innerHTML =
        content.emergencySigns.map(sign => `
            <li>${sign}</li>
        `).join("");

    parentsSetText(
        "emergency-note",
        content.emergencyNote
    );

    parentsSetText(
        "parents-disclaimer",
        content.disclaimer
    );
}

function renderParentsReferences(content) {
    parentsSetText(
        "references-title",
        content.referencesTitle
    );

    const referencesList =
        document.getElementById("parents-references");

    referencesList.innerHTML =
        parentsReferences.map(reference => `
            <li>

                <a href="${reference.url}"
                   target="_blank"
                   rel="noopener noreferrer">

                    ${reference.title}

                </a>

            </li>
        `).join("");
}

function renderParentsPage() {
    const language =
        currentLanguage === "en" ? "en" : "kn";

    const content = parentsContent[language];

    parentsSetText(
        "parents-age-label",
        content.ageLabel
    );

    parentsSetText(
        "parents-title",
        content.title
    );

    parentsSetText(
        "parents-description",
        content.description
    );

    parentsSetText(
        "diet-title",
        content.dietTitle
    );

    parentsSetText(
        "diet-description",
        content.dietDescription
    );

    parentsSetText(
        "diet-note",
        content.dietNote
    );

    parentsSetText(
        "nutrition-title",
        content.nutritionTitle
    );

    parentsSetText(
        "habits-title",
        content.habitsTitle
    );

    parentsSetText(
        "parents-back-home",
        content.backHome
    );

    renderDietTable(content);
    renderNutritionCards(content);
    renderCaregiverHabits(content);
    renderMedicalGuidance(content);
    renderParentsReferences(content);

    document.title =
        `${content.title} | Putta Poshana`;
}

document.addEventListener(
    "languageChanged",
    renderParentsPage
);

renderParentsPage();
