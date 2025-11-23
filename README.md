🌍 World Time Viewer
🎬 Video Demo

https://youtu.be/T5KtO80NFj4?si=M0TvYRBMIc8T2LW6

📌 Description

World Time Viewer is a web application that allows users to select a continent → country → city and instantly view the current local time for that location.
The project was built as my final submission for CS50x, combining backend and frontend development techniques to create a clean, interactive, and functional experience.

The application uses the World Time API to fetch real-time data and a structured JSON dataset containing all continents, regions, and cities supported by the API.

The goal of this project was to build something useful, simple to use, and visually polished while demonstrating skills in Flask, API consumption, and modern web development.

🎯 Features

🌎 Select a continent, country, and city

⏱ Fetches live time from an online API

💡 Clean and modern UI

🌙 Built-in Dark Mode

⚡ Fast and responsive (runs on localhost without deployment)

📁 Includes a structured JSON file for regions and cities

🧩 Demonstrates API usage, JSON parsing, JavaScript fetch requests, and Flask routing

🛠️ Technologies Used
Technology	Purpose
Python	Backend logic
Flask	Web server + routing
HTML / CSS	Interface layout & styling
JavaScript	Fetch API & dynamic UI updates
JSON	Storing continent/country/city structure
World Time API	Real-time time source
📂 File Structure
project/
│
├── app.py                 # Main Flask application
├── regions.json           # JSON file containing continents/countries/cities
│
├── static/
│   ├── styles.css         # Application styling (supports dark mode)
│   └── script.js          # Handles UI logic and API calls
│
└── templates/
    └── index.html         # Main UI page

🧠 How It Works

User selects a continent from a dropdown

The app loads all countries in that continent

After choosing a country, the cities appear

When the user selects a city, JavaScript sends a request to:

https://worldtimeapi.org/api/timezone/<continent>/<city>


The API returns JSON containing the current time

The UI updates instantly and displays the time beautifully

🧩 Design Decisions

I chose Flask to keep the project lightweight and easy to run locally.

Instead of fetching the API’s entire timezone list every time, I built a clean JSON structure that improves speed and ensures a better user experience.

JavaScript’s fetch() handles asynchronous requests without reloading the page.

Dark Mode enhances usability for late-night users.

The UI was intentionally kept simple and intuitive.

🚀 Future Improvements

Add search functionality

Auto-refresh time every second

Add support for displaying UTC differences

Allow users to save favorite cities

Multi-language support (Arabic + English)

📜 Conclusion

This project was an excellent opportunity to combine multiple CS50x concepts in a single real-world application: APIs, JSON, Flask, JavaScript, and clean project structure.
I designed it to be simple, intuitive, and genuinely useful for anyone who needs quick access to world time zones.
