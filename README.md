# 🌍 WanderMate — Your Smart Travel Companion

> Plan your journey, explore your destination, and travel with confidence — all from one lightweight web application.


## 📌 About the Project

**WanderMate** is a front-end travel companion designed to bring important travel-planning information together in one place.

The application supports both:

* ✈️ **International Travel**
* 🇮🇳 **India State-to-State Travel**

Users can select their destination and travel dates, then explore destination-specific information such as weather, currency, attractions, maps, laws, emergency information, local guide resources, and translation support.

---

## ✨ Key Features

### ✈️ International & India Travel Modes

Choose between:

* **International Travel**

  * Home country
  * Destination country
  * Destination city

* **India State-to-State Travel**

  * Home state
  * Destination state
  * Destination city

The application changes the relevant inputs and information according to the selected travel mode.

### 🌦️ Date-Based Weather Forecast

Get weather information for the selected destination and travel dates, including:

* Daily weather
* Maximum and minimum temperature
* Precipitation probability
* Wind speed

### 💱 Currency & Money Calculator

For international trips, WanderMate provides a currency conversion tool with:

* Amount conversion
* Source and destination currencies
* Exchange-rate information
* Currency swap functionality
* Rate-date information
* A disclaimer explaining that actual bank/card/cash-exchange rates may differ

### 🗺️ Interactive Destination Map

The application uses destination coordinates to display an interactive map with the selected destination marked on the map.

### 🏛️ Tourist Attractions

WanderMate searches for destination-related attractions and landmarks and displays useful information about places to explore.

### ⚖️ Laws & Rules

Destination-specific laws and travel rules are presented to help travelers understand important local requirements.

### 🚨 Emergency & Safety Information

The application provides emergency-related information such as police, ambulance, fire, and tourist-help contacts for supported destinations.

### 🗣️ Quick Travel Translator

The translator supports:

* Source-language selection
* Destination-language selection
* Text input
* Browser-based speech recognition
* Voice-to-text input
* Translation output

This makes the feature useful when travelers need quick translations while communicating in another language.

### 👥 Local Guide Support

WanderMate provides a local-guide section that directs users toward relevant local tour-guide resources rather than displaying synthetic guide profiles.

---

## 🧠 How WanderMate Works

```text
Choose Travel Mode
        ↓
Select Destination & Travel Dates
        ↓
Explore Destination
        ↓
Fetch Destination Data
        ↓
View Weather, Currency, Maps,
Attractions, Laws & Safety
        ↓
Use Translator & Travel Resources
```

---

## 🛠️ Technology Stack

| Technology                     | Purpose                                                         |
| ------------------------------ | --------------------------------------------------------------- |
| **HTML5**                      | Page structure, forms and semantic content                      |
| **CSS3**                       | Responsive layout, cards, grids and visual styling              |
| **JavaScript**                 | Application logic, API calls, dynamic UI and state handling     |
| **Browser Speech Recognition** | Voice-to-text input for the translator                          |
| **Leaflet**                    | Interactive destination maps                                    |
| **Public APIs**                | Weather, exchange rates, geocoding, attractions and translation |

The project is built as a lightweight front-end application without a heavy JavaScript framework.

---

## 🔌 External Services & APIs

WanderMate currently integrates with several public services:

* **Nominatim / OpenStreetMap** — destination geocoding and coordinates
* **ExchangeRate API** — currency exchange-rate data
* **Open-Meteo** — date-based weather forecast
* **OpenStreetMap + Leaflet** — interactive maps
* **Wikipedia API** — tourist attractions and landmark information
* **MyMemory Translation API** — text translation
* **Browser SpeechRecognition API** — voice-to-text input

API responses are handled in JavaScript and rendered dynamically inside the interface.

---

## 📂 Project Structure

```text
Wander_Mate/
│
├── index.html     # Main application structure and UI
├── style.css      # Responsive styling and visual design
├── script.js      # Application logic, API integration and interactions
└── README.md      # Project documentation
```

---

## 🚀 Run the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/DivyamSonii/Wander_Mate.git
```

### 2. Open the project

```bash
cd Wander_Mate
```

### 3. Run the website

Because this is a front-end project, you can open `index.html` directly in a browser.

For the best development experience, use a local development server such as **VS Code Live Server**.

---

## 🌐 Live Demo

**WanderMate:**
https://divyamsonii.github.io/Wander_Mate/

**GitHub Repository:**
https://github.com/DivyamSonii/Wander_Mate

---

## 🎯 Project Goals

WanderMate aims to:

* Reduce the need to switch between multiple travel websites
* Make destination planning simpler
* Provide travel information in a single interface
* Support both international and domestic Indian travel
* Help travelers understand weather, currency, attractions, laws and safety information
* Reduce language barriers through translation and voice input

---

## 🔮 Future Scope

Potential future improvements include:

* 🏨 Hotel search and booking
* 👤 Verified local tourist-guide discovery
* 🧭 More advanced itinerary planning
* 📱 Progressive Web App / mobile experience
* 🔔 Travel alerts and notifications
* 🤖 AI-assisted travel recommendations
* ⭐ User reviews and destination ratings
* 🗺️ More advanced route and trip planning

---

## 👨‍💻 Team

**WanderMate Project Team**

* Divyam Soni
* Bhavya Sehgal
* Aakarsh
* Sujal Bhardwaj

---

## 📄 Project Status

**Current status:** Front-end project / working prototype
WanderMate is designed as a lightweight travel-planning interface and can be extended with additional booking, recommendation, and personalization capabilities.

---

## 🙌 Feedback
Suggestions and feedback are welcome.
If you find an issue or have an idea for improving WanderMate, feel free to open an issue in the repository.

**Explore the world with confidence. 🌍**
