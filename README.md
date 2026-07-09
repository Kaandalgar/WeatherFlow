# WeatherFlow

WeatherFlow is a responsive full-stack weather dashboard built with **React**, **Vite**, **ASP.NET Core Web API**, and the **Open-Meteo API**.

The application allows users to search for real-time weather data by city, view current weather conditions, check hourly and 7-day forecasts, save favorite cities, and access recent searches locally in the browser.

---

## 🚀 Features

- Search real-time weather data by city
- View current weather conditions
- Hourly forecast section
- 7-day forecast section
- Favorite cities support
- Recent searches support
- Dark / light theme toggle
- Responsive mobile-friendly design
- ASP.NET Core Web API backend
- Open-Meteo API integration
- Swagger API documentation

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- JavaScript
- CSS Modules
- localStorage
- Lucide React Icons

### Backend

- ASP.NET Core Web API
- C#
- HttpClient
- Swagger / OpenAPI
- Open-Meteo API

---

## 📸 Screenshots

### Desktop Weather View

![Weather Ankara Light](screenshots/weather-ankara-light.png)

### Dark Mode

![Weather Ankara Dark](screenshots/weather-ankara-dark.png)

### Mobile View

![Mobile Dark Ankara](screenshots/mobile-dark-ankara.png)

### Swagger API Endpoint

![Swagger Weather Endpoint](screenshots/swagger-weather-endpoint.png)

---

## 📁 Project Structure

```text
WeatherFlow/
│
├── frontend/
│   └── weather-dashboard-frontend/
│       ├── public/
│       ├── src/
│       │   ├── components/
│       │   ├── data/
│       │   ├── hooks/
│       │   ├── pages/
│       │   ├── services/
│       │   ├── styles/
│       │   └── utils/
│       ├── package.json
│       ├── vite.config.js
│       └── .env.example
│
├── backend/
│   └── WeatherFlow.Api/
│       ├── Controllers/
│       ├── Models/
│       ├── Services/
│       ├── Program.cs
│       └── appsettings.json
│
├── screenshots/
│   ├── weather-ankara-light.png
│   ├── weather-ankara-dark.png
│   ├── mobile-dark-ankara.png
│   └── swagger-weather-endpoint.png
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Kaandalgar/WeatherFlow.git
cd WeatherFlow
```

---

## Backend Setup

Go to the backend project folder:

```bash
cd backend/WeatherFlow.Api
```

Run the ASP.NET Core Web API project using Visual Studio or the terminal:

```bash
dotnet run
```

The backend will run on a local HTTPS port such as:

```text
https://localhost:7212
```

Swagger documentation can be accessed from:

```text
https://localhost:7212/swagger
```

Example API request:

```text
GET /api/weather?city=Ankara
```

---

## Frontend Setup

Go to the frontend project folder:

```bash
cd frontend/weather-dashboard-frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file from the example file:

```bash
copy .env.example .env
```

The `.env` file should contain:

```env
VITE_API_BASE_URL=https://localhost:7212
```

Start the frontend development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔄 API Flow

```text
React Frontend
      ↓
ASP.NET Core Web API
      ↓
Open-Meteo API
```

The React frontend sends city search requests to the ASP.NET Core Web API.  
The backend calls the Open-Meteo API, formats the response, and sends clean weather data back to the frontend.

---

## 💾 Local Storage Usage

Favorite cities and recent searches are stored in the browser using `localStorage`.

---


## 👨‍💻 Author

**Kaandalgar**

GitHub: [Kaandalgar](https://github.com/Kaandalgar)

---

## 📌 Project Status

The first version of WeatherFlow is completed with real-time weather data, a React frontend, an ASP.NET Core Web API backend, responsive UI, dark/light mode, and local browser storage for favorites and recent searches.
