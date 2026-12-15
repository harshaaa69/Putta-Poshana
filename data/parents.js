
const parentsContent = {
    kn: {
        title: "ಪೋಷಕರು ಮತ್ತು ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯರು",

        description:
            "ಮಕ್ಕಳ ಪೌಷ್ಟಿಕ ಆಹಾರ, ಆರೋಗ್ಯ ಮತ್ತು ಬೆಳವಣಿಗೆಗಾಗಿ ಸರಳ ಮಾರ್ಗದರ್ಶನ.",

        ageLabel: "3 ರಿಂದ 6 ವರ್ಷದ ಮಕ್ಕಳು",

        dietTitle: "ವಾರದ ಮಾದರಿ ಆಹಾರ ಪಟ್ಟಿ",

        dietDescription:
            "ಸ್ಥಳೀಯವಾಗಿ ದೊರೆಯುವ ಆಹಾರ ಪದಾರ್ಥಗಳನ್ನು ಬಳಸಿ ತಯಾರಿಸಬಹುದಾದ ಊಟದ ಮಾದರಿ.",

        tableHeaders: [
            "ದಿನ",
            "ಬೆಳಗಿನ ಉಪಾಹಾರ",
            "ಮಧ್ಯ ಬೆಳಗಿನ ತಿಂಡಿ",
            "ಮಧ್ಯಾಹ್ನದ ಊಟ",
            "ಸಂಜೆಯ ತಿಂಡಿ",
            "ರಾತ್ರಿಯ ಊಟ"
        ],

        weeklyDiet: [
            [
                "ಸೋಮವಾರ",
                "ಇಡ್ಲಿ, ಸಾಂಬಾರ್",
                "ಬಾಳೆಹಣ್ಣು",
                "ಅನ್ನ, ಬೇಳೆ, ಬೀನ್ಸ್ ಪಲ್ಯ",
                "ಮೊಸರು",
                "ತರಕಾರಿ ಖಿಚಡಿ"
            ],
            [
                "ಮಂಗಳವಾರ",
                "ಹಾಲಿನೊಂದಿಗೆ ರಾಗಿ ಗಂಜಿ",
                "ಮೃದುವಾಗಿ ತಯಾರಿಸಿದ ಸೇಬು",
                "ಅನ್ನ, ಸಾಂಬಾರ್, ಸೊಪ್ಪು",
                "ಬೇಯಿಸಿ ಮೆತ್ತಗೆ ಮಾಡಿದ ಕಡಲೆ",
                "ಚಪಾತಿ, ತರಕಾರಿ ಪಲ್ಯ, ಮೊಸರು"
            ],
            [
                "ಬುಧವಾರ",
                "ತರಕಾರಿ ಉಪ್ಪಿಟ್ಟು, ಮೊಸರು",
                "ಪಪ್ಪಾಯಿ",
                "ಅನ್ನ, ಬೇಳೆ, ಕ್ಯಾರೆಟ್ ಪಲ್ಯ",
                "ಹಾಲು",
                "ದೋಸೆ, ಸಾಂಬಾರ್"
            ],
            [
                "ಗುರುವಾರ",
                "ದೋಸೆ, ಸಾಂಬಾರ್",
                "ಬಾಳೆಹಣ್ಣು",
                "ಅನ್ನ, ಸೊಪ್ಪು, ಬೇಳೆ",
                "ಬೇಯಿಸಿದ ಸಿಹಿಗೆಣಸು",
                "ತರಕಾರಿ ಪಲಾವ್, ಮೊಸರು"
            ],
            [
                "ಶುಕ್ರವಾರ",
                "ತರಕಾರಿ ಅವಲಕ್ಕಿ, ಮೊಸರು",
                "ಕಿತ್ತಳೆ ಹಣ್ಣು",
                "ರಾಗಿ ಮುದ್ದೆ, ಸಾಂಬಾರ್, ಪಲ್ಯ",
                "ಹಾಲು",
                "ಅನ್ನ, ಹೆಸರುಬೇಳೆ, ತರಕಾರಿ"
            ],
            [
                "ಶನಿವಾರ",
                "ಇಡ್ಲಿ, ಸಾಂಬಾರ್",
                "ಋತುಮಾನಕ್ಕೆ ತಕ್ಕ ಹಣ್ಣು",
                "ತರಕಾರಿ ಖಿಚಡಿ, ಮೊಸರು",
                "ಬೇಯಿಸಿ ಮೆತ್ತಗೆ ಮಾಡಿದ ಕಡಲೆ",
                "ಚಪಾತಿ, ಬೇಳೆ, ತರಕಾರಿ"
            ],
            [
                "ಭಾನುವಾರ",
                "ರಾಗಿ ದೋಸೆ, ಸಾಂಬಾರ್",
                "ಮಾವಿನಹಣ್ಣು ಅಥವಾ ಋತುಮಾನದ ಹಣ್ಣು",
                "ಅನ್ನ, ಬೇಳೆ, ತರಕಾರಿ, ಮೊಸರು",
                "ಹಾಲು",
                "ಚಪಾತಿ, ತರಕಾರಿ ಪಲ್ಯ"
            ]
        ],

        dietNote:
            "ಇದು ಮಾದರಿ ಆಹಾರ ಪಟ್ಟಿ ಮಾತ್ರ. ಮಗುವಿನ ವಯಸ್ಸು, ಹಸಿವು, ಬೆಳವಣಿಗೆ, ಆಹಾರ ಅಲರ್ಜಿ ಮತ್ತು ಆರೋಗ್ಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಆಹಾರವನ್ನು ಬದಲಾಯಿಸಿ.",

        nutritionTitle: "ದೈನಂದಿನ ಆರೋಗ್ಯಕರ ಅಭ್ಯಾಸಗಳು",

        nutritionTips: [
            {
                image: "apple",
                title: "ಹಣ್ಣುಗಳು ಮತ್ತು ತರಕಾರಿಗಳು",
                description:
                    "ಪ್ರತಿದಿನ ವಿವಿಧ ಹಣ್ಣುಗಳು ಮತ್ತು ತರಕಾರಿಗಳನ್ನು ನೀಡಿ."
            },
            {
                image: "toor",
                title: "ಪ್ರೋಟೀನ್ ಆಹಾರ",
                description:
                    "ಬೇಳೆ, ಕಾಳು, ಹಾಲು, ಮೊಸರು ಮತ್ತು ಕುಟುಂಬದ ಆಹಾರ ಪದ್ಧತಿಗೆ ಅನುಗುಣವಾಗಿ ಮೊಟ್ಟೆಯನ್ನು ನೀಡಬಹುದು."
            },
            {
                image: "ragi",
                title: "ಶಕ್ತಿಗಾಗಿ ಧಾನ್ಯಗಳು",
                description:
                    "ಅನ್ನ, ರಾಗಿ, ಗೋಧಿ ಮತ್ತು ಇತರ ಧಾನ್ಯಗಳನ್ನು ಊಟದಲ್ಲಿ ಸೇರಿಸಿ."
            },
            {
                image: "milk",
                title: "ಮೂಳೆಗಳ ಆರೋಗ್ಯ",
                description:
                    "ಮಗುವಿಗೆ ಹೊಂದುವ ಹಾಲು ಮತ್ತು ಹಾಲಿನ ಉತ್ಪನ್ನಗಳನ್ನು ಆಹಾರದಲ್ಲಿ ಸೇರಿಸಿ."
            }
        ],

        habitsTitle: "ಪೋಷಕರು ಗಮನಿಸಬೇಕಾದ ವಿಷಯಗಳು",

        habits: [
            "ಮಗುವಿಗೆ ದಿನವಿಡೀ ಸುರಕ್ಷಿತ ಕುಡಿಯುವ ನೀರು ನೀಡಿ.",
            "ಊಟಕ್ಕೂ ಮೊದಲು ಮತ್ತು ಶೌಚಾಲಯದ ಬಳಕೆಯ ನಂತರ ಕೈ ತೊಳೆಯಲು ಕಲಿಸಿ.",
            "ಮಗುವಿಗೆ ಬಲವಂತವಾಗಿ ಆಹಾರ ತಿನ್ನಿಸಬೇಡಿ.",
            "ಚಿಪ್ಸ್, ಸಿಹಿ ಪಾನೀಯ ಮತ್ತು ಹೆಚ್ಚು ಸಕ್ಕರೆ ಇರುವ ಆಹಾರವನ್ನು ಮಿತಿಗೊಳಿಸಿ.",
            "ಆಹಾರವನ್ನು ಮೃದುವಾಗಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಗಾತ್ರದಲ್ಲಿ ತಯಾರಿಸಿ. ಮಗು ಕುಳಿತು ತಿನ್ನುವಾಗ ಜೊತೆಯಲ್ಲಿರಿ.",
            "ಚಿಕ್ಕ ಮಕ್ಕಳಿಗೆ ಇಡೀ ಬೀಜಗಳು, ಗಟ್ಟಿಯಾದ ಮಿಠಾಯಿ ಮತ್ತು ಪಾಪ್‌ಕಾರ್ನ್ ನೀಡಬೇಡಿ.",
            "ಪ್ರತಿದಿನ ಆಟವಾಡಲು ಮತ್ತು ಸಾಕಷ್ಟು ನಿದ್ರೆ ಮಾಡಲು ಅವಕಾಶ ನೀಡಿ.",
            "ಅಂಗನವಾಡಿ ಅಥವಾ ಆರೋಗ್ಯ ಕೇಂದ್ರದಲ್ಲಿ ಮಗುವಿನ ಬೆಳವಣಿಗೆಯನ್ನು ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ."
        ],

        doctorTitle: "ವೈದ್ಯರನ್ನು ಯಾವಾಗ ಭೇಟಿ ಮಾಡಬೇಕು?",

        consultationTitle: "ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ ಅಗತ್ಯ",

        consultationSigns: [
            "ಮಗುವಿನ ತೂಕ ಹೆಚ್ಚಾಗದಿರುವುದು ಅಥವಾ ಕಡಿಮೆಯಾಗುವುದು.",
            "ದೀರ್ಘಕಾಲ ಹಸಿವು ಕಡಿಮೆಯಾಗಿರುವುದು.",
            "ಆಗಾಗ್ಗೆ ಅನಾರೋಗ್ಯಕ್ಕೆ ಒಳಗಾಗುವುದು.",
            "ನಿರಂತರ ಆಯಾಸ ಅಥವಾ ಅತಿಯಾದ ನಿಶ್ಯಕ್ತಿ.",
            "ವಯಸ್ಸಿಗೆ ಅನುಗುಣವಾಗಿ ಬೆಳವಣಿಗೆ ಕಾಣಿಸದಿರುವುದು."
        ],

        emergencyTitle: "ತಕ್ಷಣ ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ",

        emergencySigns: [
            "ಉಸಿರಾಡಲು ತೀವ್ರ ತೊಂದರೆ.",
            "ನೀರು ಕುಡಿಯಲು ಅಥವಾ ನುಂಗಲು ಸಾಧ್ಯವಾಗದಿರುವುದು.",
            "ಕುಡಿದ ಅಥವಾ ತಿಂದ ಎಲ್ಲವನ್ನೂ ವಾಂತಿ ಮಾಡುವುದು.",
            "ಸೆಳೆತ ಅಥವಾ ಫಿಟ್ಸ್ ಬರುವುದು.",
            "ಪ್ರಜ್ಞೆ ತಪ್ಪುವುದು ಅಥವಾ ಎಚ್ಚರಿಸಲು ಕಷ್ಟವಾಗುವುದು."
        ],

        emergencyNote:
            "ಈ ಲಕ್ಷಣಗಳಲ್ಲಿ ಯಾವುದಾದರೂ ಕಂಡುಬಂದರೆ ವಿಳಂಬ ಮಾಡದೆ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ವೈದ್ಯಕೀಯ ನೆರವು ಪಡೆಯಿರಿ.",

        disclaimer:
            "ಈ ಮಾಹಿತಿ ಆರೋಗ್ಯ ಶಿಕ್ಷಣಕ್ಕಾಗಿ ಮಾತ್ರ. ಇದು ವೈದ್ಯರ ಸಲಹೆ ಅಥವಾ ಚಿಕಿತ್ಸೆಗೆ ಪರ್ಯಾಯವಲ್ಲ.",

        referencesTitle: "ಆಧಾರ ಗ್ರಂಥಗಳು ಮತ್ತು ಮಾರ್ಗಸೂಚಿಗಳು",

        backHome: "ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ"
    },

    en: {
        title: "Parents & Anganwadi Workers",

        description:
            "Simple guidance for children's nutrition, health and growth.",

        ageLabel: "Children aged 3–6 years",

        dietTitle: "Sample Weekly Diet Chart",

        dietDescription:
            "A sample meal plan using familiar and locally available foods.",

        tableHeaders: [
            "Day",
            "Breakfast",
            "Mid-morning",
            "Lunch",
            "Evening Snack",
            "Dinner"
        ],

        weeklyDiet: [
            [
                "Monday",
                "Idli, sambar",
                "Banana",
                "Rice, dal, beans curry",
                "Curd",
                "Vegetable khichdi"
            ],
            [
                "Tuesday",
                "Ragi porridge with milk",
                "Soft prepared apple",
                "Rice, sambar, greens",
                "Soft mashed chickpeas",
                "Chapati, vegetable curry, curd"
            ],
            [
                "Wednesday",
                "Vegetable upma, curd",
                "Papaya",
                "Rice, dal, carrot curry",
                "Milk",
                "Dosa, sambar"
            ],
            [
                "Thursday",
                "Dosa, sambar",
                "Banana",
                "Rice, greens, dal",
                "Steamed sweet potato",
                "Vegetable pulao, curd"
            ],
            [
                "Friday",
                "Vegetable poha, curd",
                "Orange",
                "Ragi mudde, sambar, vegetables",
                "Milk",
                "Rice, moong dal, vegetables"
            ],
            [
                "Saturday",
                "Idli, sambar",
                "Seasonal fruit",
                "Vegetable khichdi, curd",
                "Soft mashed chickpeas",
                "Chapati, dal, vegetables"
            ],
            [
                "Sunday",
                "Ragi dosa, sambar",
                "Mango or seasonal fruit",
                "Rice, dal, vegetables, curd",
                "Milk",
                "Chapati, vegetable curry"
            ]
        ],

        dietNote:
            "This is an illustrative meal plan. Adjust foods according to the child's age, appetite, growth, allergies and health needs.",

        nutritionTitle: "Daily Healthy Food Habits",

        nutritionTips: [
            {
                image: "apple",
                title: "Fruits and Vegetables",
                description:
                    "Offer a variety of fruits and vegetables every day."
            },
            {
                image: "toor",
                title: "Protein-rich Foods",
                description:
                    "Include pulses, legumes, milk, curd and eggs where appropriate for the family's food preferences."
            },
            {
                image: "ragi",
                title: "Grains for Energy",
                description:
                    "Include rice, ragi, wheat and other grains in meals."
            },
            {
                image: "milk",
                title: "Bone Health",
                description:
                    "Include milk and milk products suitable for the child."
            }
        ],

        habitsTitle: "Important Tips for Caregivers",

        habits: [
            "Offer safe drinking water throughout the day.",
            "Teach handwashing before meals and after using the toilet.",
            "Do not force the child to eat.",
            "Limit chips, sugary drinks and foods high in added sugar.",
            "Prepare food in safe sizes and textures. Supervise children while they sit and eat.",
            "Avoid whole nuts, hard candy and popcorn for younger children.",
            "Encourage daily active play and adequate sleep.",
            "Monitor the child's growth regularly at an Anganwadi or health centre."
        ],

        doctorTitle: "When Should You Consult a Doctor?",

        consultationTitle: "Arrange a Medical Check-up",

        consultationSigns: [
            "Poor weight gain or unexplained weight loss.",
            "Persistent loss of appetite.",
            "Frequent illnesses.",
            "Persistent tiredness or weakness.",
            "Concerns about age-appropriate growth."
        ],

        emergencyTitle: "Seek Immediate Medical Attention",

        emergencySigns: [
            "Severe difficulty breathing.",
            "Inability to drink or swallow.",
            "Vomiting everything consumed.",
            "Seizures or convulsions.",
            "Unconsciousness or difficulty waking the child."
        ],

        emergencyNote:
            "If any of these warning signs occur, seek medical care at the nearest hospital without delay.",

        disclaimer:
            "This information is for health education only. It does not replace professional medical advice or treatment.",

        referencesTitle: "References and Guidelines",

        backHome: "Back to Home"
    }
};

const parentsReferences = [
    {
        title: "ICMR-NIN: Dietary Guidelines for Indians (2024)",
        url: "https://nin.res.in/dietaryguidelines/pdfjs/locale/DGI_2024.pdf"
    },
    {
        title: "WHO: Integrated Management of Childhood Illness",
        url: "https://www.who.int/publications/i/item/WHO-MCA-19.02"
    },
    {
        title: "CDC: Prevention of Choking Hazards",
        url: "https://www.cdc.gov/infant-toddler-nutrition/foods-and-drinks/choking-hazards.html"
    }
];
