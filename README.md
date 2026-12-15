
# Putta Poshana (ಪುಟ್ಟ ಪೋಷಣಾ)

A bilingual Progressive Web App (PWA) for nutrition
education, designed for children aged 3–6 years,
parents and Anganwadi workers.

## Live Application

[Launch Putta Poshana](https://harshaaa69.github.io/Putta-Poshana/)

## Overview

Putta Poshana helps young children understand food groups,
healthy food choices and balanced nutrition through
picture-based learning and interactive activities.

The application supports Kannada and English, mobile
installation and offline access after successful initial
caching.

## Objectives

- Promote healthy food habits among young children.
- Introduce different food groups through visual learning.
- Help children understand balanced nutrition.
- Make nutrition education interactive and accessible.
- Provide nutritional guidance to parents and Anganwadi workers.
- Enable access in areas with limited internet connectivity.

## Core Modules

### 1. Food Groups Corner

- Five food groups
- Twenty food items
- Picture-based food identification
- Simple nutritional benefits in Kannada and English

### 2. Healthy vs Junk Food Game

- Interactive food sorting
- Drag-and-drop and tap-based interaction
- Star-based rewards
- Instant bilingual feedback
- Randomised food items

### 3. My Balanced Plate

- Interactive balanced meal activity
- Food selection from five food groups
- Progress tracking
- Completion feedback and reset functionality

### 4. Fun Quiz

- Ten picture-based questions
- Randomised questions and answer positions
- Instant answer feedback
- Bilingual appreciation messages
- Final score and replay functionality

### 5. Parents & Anganwadi Worker Corner

- Sample seven-day diet chart for children aged 3–6
- Daily nutrition and healthy food guidance
- Caregiver recommendations
- Medical consultation and emergency warning signs
- Responsive and print-friendly diet chart

## Progressive Web App (PWA)

Putta Poshana includes Progressive Web App functionality,
allowing installation on compatible smartphones and
desktop browsers.

### PWA Features

- Web App Manifest
- Service Worker registration
- Cache API integration
- Offline application architecture
- Standalone application display
- Installable application icons
- Version-based cache management
- HTTPS-enabled deployment

The service worker pre-caches 61 application resource
URLs, including HTML pages, stylesheets, JavaScript files,
local data, food images and application icons.

An initial internet connection and successful caching are
required for offline access.

External reference websites require internet connectivity.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| Vanilla JavaScript | Application logic and interactions |
| JavaScript Data Files | Local educational content |
| WebP | Optimised image assets |
| Local Storage | Language preference |
| Web App Manifest | PWA configuration |
| Service Worker | Offline resource management |
| Cache API | Local resource caching |
| Git | Version control |
| GitHub | Source code management |
| GitHub Pages | Application hosting |

## Application Architecture

    User
      |
      v
    Bilingual Web Interface
      |
      v
    JavaScript Application Logic
      |
      +----------------------+
      |                      |
      v                      v
    Local Data          Service Worker
                             |
                      +------+------+
                      |             |
                      v             v
                  Cache API    GitHub Pages

## Project Structure

    Putta-Poshana/
    ├── assets/
    │   ├── icons/
    │   │   ├── icon-192.png
    │   │   ├── icon-512.png
    │   │   └── icon-maskable.png
    │   └── images/
    │       ├── foods/
    │       └── home/
    ├── css/
    │   ├── style.css
    │   ├── home.css
    │   ├── food-groups.css
    │   ├── food-game.css
    │   ├── balanced-plate.css
    │   ├── quiz.css
    │   └── parents.css
    ├── data/
    │   ├── foods.js
    │   ├── quiz.js
    │   └── parents.js
    ├── js/
    │   ├── app.js
    │   ├── food-illustrations.js
    │   ├── food-groups.js
    │   ├── food-game.js
    │   ├── balanced-plate.js
    │   ├── quiz.js
    │   ├── parents.js
    │   └── pwa.js
    ├── pages/
    │   ├── food-groups.html
    │   ├── food-game.html
    │   ├── balanced-plate.html
    │   ├── quiz.html
    │   └── parents.html
    ├── favicon.svg
    ├── manifest.json
    ├── service-worker.js
    ├── index.html
    ├── README.md
    ├── .nojekyll
    └── .gitignore

## Running Locally

### Prerequisites

- Git
- Python 3
- A modern web browser

### Clone the Repository

    git clone https://github.com/harshaaa69/Putta-Poshana.git

### Navigate to the Project

    cd Putta-Poshana

### Start the Local Server

    python3 -m http.server 8000

### Open the Application

    http://localhost:8000

No additional packages, API keys, database or backend
services are required.

## Installing the Application

### Android

1. Open the live application in Google Chrome.
2. Open the browser menu.
3. Select Install App or Add to Home Screen, if available.
4. Confirm installation.
5. Launch Putta Poshana from the home screen.

### iPhone and iPad

1. Open the live application in Safari.
2. Tap the Share button.
3. Select Add to Home Screen.
4. Enable Open as Web App, if available.
5. Tap Add.

### Desktop

1. Open the application in a supported browser.
2. Select the application installation option, if available.
3. Confirm installation.

Installation options may vary depending on the browser
and operating system.

## Offline Functionality

The service worker caches application resources during
initial installation.

After successful caching, the application is designed
to provide offline access to:

- Food Groups Corner
- Healthy vs Junk Food Game
- My Balanced Plate
- Fun Quiz
- Parents & Anganwadi Worker Corner
- Kannada and English language switching
- Locally stored images and educational content

If browser storage is cleared, an internet connection
is required to cache the application again.

## Language Support

- Kannada
- English

The selected language preference is stored locally
in the browser using Local Storage.

## Image Assets

The application contains 31 locally stored WebP images:

- 25 food images
- 6 homepage illustrations

The food images are AI-generated photographic-style
educational illustrations.

The application also includes three PNG icons for
PWA installation and an SVG favicon.

## Privacy

Putta Poshana does not require user accounts or collect
personal information through its application code.

Game rewards and quiz scores are maintained temporarily
during the current activity. Individual results are not
stored in a central database or transmitted to an
application backend.

## Deployment

The application is hosted using GitHub Pages.

- Deployment branch: main
- Publishing directory: root
- Hosting protocol: HTTPS
- Build process: Not required

Updates pushed to the publishing branch trigger
GitHub Pages redeployment.

## Cache Version Management

When modifying application files, update the cache
version in service-worker.js.

For example:

    const CACHE_VERSION = "v2";

New application files must also be added to the
APP_FILES cache list.

Users may need to close and reopen the application
for a newly installed service worker to activate.

## Disclaimer

The nutritional content is provided for educational
purposes. The weekly diet chart is illustrative and
does not replace individual medical or dietary advice.

Professional review of the nutritional guidance is
recommended before formal community implementation.
