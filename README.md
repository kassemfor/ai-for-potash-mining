# AI for Potash Mining - Industry Insights POC

This project is a proof-of-concept web application designed to showcase the diverse capabilities of AI, powered by the Google Gemini API, within the potash mining industry. It provides an interactive chat interface where users can explore different operational modules, from market analysis to predictive maintenance and sustainability.

![AI for Potash Mining Screenshot](https://storage.googleapis.com/aistudio-ux-team-public/app-creator/showcase/potash-mining-screenshot.png)

---

## ✨ Features

The application is divided into several specialized modules, each demonstrating a unique AI-driven use case:

- **📈 Market Analysis**: Get real-time, data-driven insights on global potash market trends, pricing, and geopolitical factors, with answers grounded in up-to-date Google Search results.
- ** geologist who analyzes uploaded geological images (e.g., core samples, seismic maps) to identify ore grades and anomalies.
- **🛡️ Safety Compliance**: An AI safety officer that provides information on safety protocols and regulations, ensuring answers are based on the latest standards via web search.
- **🔧 Predictive Maintenance**: An interactive equipment simulator allows users to input dynamic sensor data (vibration, temperature). The AI analyzes this data and uses JSON mode to generate structured, actionable maintenance alerts.
- **📊 Operations Dashboard**: Upload CSV files with production data. The AI acts as a data analyst, summarizing KPIs and generating markdown tables that can be copied for reporting.
- **🌱 Sustainability & Environmental**: Analyze environmental metrics from uploaded CSV data. The AI summarizes sustainability KPIs and provides data-driven suggestions for improvement.
- **📄 CSV Templates**: Download pre-formatted CSV templates for the Dashboard and Sustainability modules to guide data input.

---

## 🚀 Technology Stack

- **Frontend**: [React 19](https://react.dev/) with TypeScript
- **AI/LLM**: [Google Gemini API (`@google/genai`)](https://ai.google.dev/sdks)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) (via CDN)
- **UI Components**: [Lucide React](https://lucide.dev/) for icons
- **Environment**: Built to run in a modern web environment like Google AI Studio.

---

## 🛠️ Getting Started

This application is designed to run in an environment where the Google Gemini API key is securely managed as an environment variable.

### Prerequisites

- A valid Google Gemini API Key.

### Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-potash-mining-poc.git
    cd ai-potash-mining-poc
    ```

2.  **Set up Environment Variables:**
    The application expects the API key to be available as `process.env.API_KEY`. When deploying or running locally, ensure this variable is set. For local development, you can create a `.env` file in the project root:
    ```
    # .env
    API_KEY="YOUR_GOOGLE_GEMINI_API_KEY"
    ```
    > **Note**: This project's `.gitignore` file is configured to ignore `.env` files, preventing you from accidentally committing your API key.

3.  **Run the Application:**
    Open the `index.html` file in your browser. For the best experience and to handle environment variables correctly, it's recommended to serve the files using a local web server.

---

## 📁 Project Structure

The project is organized into a logical and scalable structure:

```
/
├── components/         # Reusable React components
│   ├── CategorySelector.tsx
│   ├── ChatWindow.tsx
│   ├── EquipmentSimulator.tsx
│   ├── Header.tsx
│   ├── Icons.tsx
│   ├── InputBar.tsx
│   ├── MaintenanceAlertCard.tsx
│   ├── Message.tsx
│   ├── TemplateDownloader.tsx
│   └── ...
├── services/           # Modules for external API interactions
│   └── geminiService.ts # Handles all communication with the Gemini API
├── templates/          # Downloadable CSV template files
│   ├── production_data.csv
│   └── sustainability_metrics.csv
├── App.tsx             # Main application component, manages state
├── constants.tsx       # App-wide constants (categories, prompts)
├── index.html          # The main HTML entry point
├── index.tsx           # React root renderer
├── types.ts            # TypeScript type definitions
├── README.md           # This file
└── ...
```

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.
