
const foodGroups = [
    {
        id: "fruits",
        name: {
            kn: "ಹಣ್ಣುಗಳು",
            en: "Fruits"
        },
        illustration: "apple",
        color: "#FFE4D9"
    },
    {
        id: "vegetables",
        name: {
            kn: "ತರಕಾರಿಗಳು",
            en: "Vegetables"
        },
        illustration: "carrot",
        color: "#E1EED3"
    },
    {
        id: "cereals",
        name: {
            kn: "ಧಾನ್ಯಗಳು",
            en: "Cereals"
        },
        illustration: "wheat",
        color: "#FFF0C8"
    },
    {
        id: "pulses",
        name: {
            kn: "ಬೇಳೆಕಾಳುಗಳು",
            en: "Pulses"
        },
        illustration: "toor",
        color: "#EADFF7"
    },
    {
        id: "dairy",
        name: {
            kn: "ಹಾಲಿನ ಉತ್ಪನ್ನಗಳು",
            en: "Milk & Dairy"
        },
        illustration: "milk",
        color: "#DCECF8"
    }
];

const foods = [
    {
        id: "apple",
        group: "fruits",
        name: {
            kn: "ಸೇಬು",
            en: "Apple"
        },
        benefit: {
            kn: "ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಸಹಕಾರಿ.",
            en: "Helps healthy digestion."
        },
        color: "#FFE4D9"
    },
    {
        id: "banana",
        group: "fruits",
        name: {
            kn: "ಬಾಳೆಹಣ್ಣು",
            en: "Banana"
        },
        benefit: {
            kn: "ದೇಹಕ್ಕೆ ಶಕ್ತಿ ನೀಡುತ್ತದೆ.",
            en: "Gives us energy."
        },
        color: "#FFF0C0"
    },
    {
        id: "mango",
        group: "fruits",
        name: {
            kn: "ಮಾವಿನಹಣ್ಣು",
            en: "Mango"
        },
        benefit: {
            kn: "ಕಣ್ಣಿನ ಆರೋಗ್ಯಕ್ಕೆ ಸಹಕಾರಿ.",
            en: "Supports healthy eyes."
        },
        color: "#FFE7B3"
    },
    {
        id: "orange",
        group: "fruits",
        name: {
            kn: "ಕಿತ್ತಳೆ",
            en: "Orange"
        },
        benefit: {
            kn: "ರೋಗನಿರೋಧಕ ಶಕ್ತಿಗೆ ಸಹಕಾರಿ.",
            en: "Supports our immune system."
        },
        color: "#FFDFC0"
    },

    {
        id: "carrot",
        group: "vegetables",
        name: {
            kn: "ಕ್ಯಾರೆಟ್",
            en: "Carrot"
        },
        benefit: {
            kn: "ಕಣ್ಣಿನ ಆರೋಗ್ಯಕ್ಕೆ ಸಹಕಾರಿ.",
            en: "Supports healthy eyes."
        },
        color: "#FFE5CA"
    },
    {
        id: "tomato",
        group: "vegetables",
        name: {
            kn: "ಟೊಮೇಟೊ",
            en: "Tomato"
        },
        benefit: {
            kn: "ವಿಟಮಿನ್ ಸಿ ಒದಗಿಸುತ್ತದೆ.",
            en: "Provides vitamin C."
        },
        color: "#FFE0DC"
    },
    {
        id: "spinach",
        group: "vegetables",
        name: {
            kn: "ಪಾಲಕ್ ಸೊಪ್ಪು",
            en: "Spinach"
        },
        benefit: {
            kn: "ದೇಹಕ್ಕೆ ಕಬ್ಬಿಣಾಂಶ ಒದಗಿಸುತ್ತದೆ.",
            en: "Provides iron to our body."
        },
        color: "#E1EED3"
    },
    {
        id: "beetroot",
        group: "vegetables",
        name: {
            kn: "ಬೀಟ್‌ರೂಟ್",
            en: "Beetroot"
        },
        benefit: {
            kn: "ಜೀರ್ಣಕ್ರಿಯೆಗೆ ಸಹಕಾರಿ.",
            en: "Helps healthy digestion."
        },
        color: "#F1DFEE"
    },

    {
        id: "rice",
        group: "cereals",
        name: {
            kn: "ಅಕ್ಕಿ",
            en: "Rice"
        },
        benefit: {
            kn: "ಆಟವಾಡಲು ಶಕ್ತಿ ನೀಡುತ್ತದೆ.",
            en: "Gives energy to play."
        },
        color: "#F1E9D7"
    },
    {
        id: "ragi",
        group: "cereals",
        name: {
            kn: "ರಾಗಿ",
            en: "Ragi"
        },
        benefit: {
            kn: "ಮೂಳೆಗಳ ಆರೋಗ್ಯಕ್ಕೆ ಸಹಕಾರಿ.",
            en: "Supports healthy bones."
        },
        color: "#EBDDD1"
    },
    {
        id: "wheat",
        group: "cereals",
        name: {
            kn: "ಗೋಧಿ",
            en: "Wheat"
        },
        benefit: {
            kn: "ದೇಹಕ್ಕೆ ಶಕ್ತಿ ನೀಡುತ್ತದೆ.",
            en: "Gives us energy."
        },
        color: "#FFF0C8"
    },
    {
        id: "jowar",
        group: "cereals",
        name: {
            kn: "ಜೋಳ",
            en: "Jowar"
        },
        benefit: {
            kn: "ಶಕ್ತಿ ಮತ್ತು ನಾರಿನಾಂಶ ನೀಡುತ್ತದೆ.",
            en: "Provides energy and fibre."
        },
        color: "#F0E8CD"
    },

    {
        id: "toor",
        group: "pulses",
        name: {
            kn: "ತೊಗರಿಬೇಳೆ",
            en: "Toor Dal"
        },
        benefit: {
            kn: "ದೇಹದ ಬೆಳವಣಿಗೆಗೆ ಸಹಕಾರಿ.",
            en: "Helps our body grow."
        },
        color: "#FFF1C8"
    },
    {
        id: "moong",
        group: "pulses",
        name: {
            kn: "ಹೆಸರುಬೇಳೆ",
            en: "Moong Dal"
        },
        benefit: {
            kn: "ಪ್ರೋಟೀನ್ ಒದಗಿಸುತ್ತದೆ.",
            en: "Provides protein."
        },
        color: "#E6EDCF"
    },
    {
        id: "chickpeas",
        group: "pulses",
        name: {
            kn: "ಕಡಲೆಕಾಳು",
            en: "Chickpeas"
        },
        benefit: {
            kn: "ಸ್ನಾಯುಗಳ ಬೆಳವಣಿಗೆಗೆ ಸಹಕಾರಿ.",
            en: "Supports muscle growth."
        },
        color: "#F4E4CB"
    },
    {
        id: "peas",
        group: "pulses",
        name: {
            kn: "ಹಸಿರು ಬಟಾಣಿ",
            en: "Green Peas"
        },
        benefit: {
            kn: "ಪ್ರೋಟೀನ್ ಮತ್ತು ನಾರಿನಾಂಶ ನೀಡುತ್ತದೆ.",
            en: "Provides protein and fibre."
        },
        color: "#E0EFD4"
    },

    {
        id: "milk",
        group: "dairy",
        name: {
            kn: "ಹಾಲು",
            en: "Milk"
        },
        benefit: {
            kn: "ಮೂಳೆ ಮತ್ತು ಹಲ್ಲುಗಳ ಆರೋಗ್ಯಕ್ಕೆ ಸಹಕಾರಿ.",
            en: "Supports healthy bones and teeth."
        },
        color: "#DCECF8"
    },
    {
        id: "curd",
        group: "dairy",
        name: {
            kn: "ಮೊಸರು",
            en: "Curd"
        },
        benefit: {
            kn: "ಪ್ರೋಟೀನ್ ಮತ್ತು ಕ್ಯಾಲ್ಸಿಯಂ ನೀಡುತ್ತದೆ.",
            en: "Provides protein and calcium."
        },
        color: "#E4EDF8"
    },
    {
        id: "paneer",
        group: "dairy",
        name: {
            kn: "ಪನೀರ್",
            en: "Paneer"
        },
        benefit: {
            kn: "ದೇಹದ ಬೆಳವಣಿಗೆಗೆ ಸಹಕಾರಿ.",
            en: "Helps our body grow."
        },
        color: "#F2EBDD"
    },
    {
        id: "buttermilk",
        group: "dairy",
        name: {
            kn: "ಮಜ್ಜಿಗೆ",
            en: "Buttermilk"
        },
        benefit: {
            kn: "ದೇಹಕ್ಕೆ ದ್ರವಾಂಶ ಒದಗಿಸುತ್ತದೆ.",
            en: "Helps keep our body hydrated."
        },
        color: "#DFF0EA"
    }
];
