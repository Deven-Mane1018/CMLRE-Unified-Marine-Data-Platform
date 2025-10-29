# AI-Driven Unified Data Platform for CMLRE

**Project by: Nandini Tapdiya**

## 1. Project Overview

This project is an advanced, AI-driven Unified Data Platform designed for the **Centre for Marine Living Resources and Ecology (CMLRE)**, an office under India's Ministry of Earth Sciences. It serves as a sophisticated, web-based prototype that addresses the critical need for a centralized system to manage and analyze vast, multidisciplinary marine datasets.

The platform integrates heterogeneous data from oceanography, fisheries, and molecular biodiversity into a single, intuitive interface. It leverages **Generative AI and Machine Learning Models** to provide deep insights, generate reports, and offer a real-time, holistic view of India's marine ecosystem. The user interface is modern, sleek, and built with advanced web development technologies to ensure a responsive, high-performance user experience.

### Key Features:

*   **Unified Dashboard:** A central hub providing a high-level overview of active datasets, running models, generated reports, and system status.
*   **Specialized Data Views:** Dedicated sections for Oceanography, Fisheries, and Molecular Data, each with relevant metrics, visualizations, and AI-generated insights.
*   **Interactive Visualizations:** Live maps, dynamic charts, and data tables that allow for intuitive exploration of complex datasets.
*   **Database Management View:** A detailed view of the underlying database architecture, including a schema explorer, a live query monitor, and performance charts.
*   **Integrated Generative AI:** A built-in AI Chat Assistant, powered by the **Google Gemini API**, to answer user queries, summarize data, and provide scientific insights in natural language.
*   **Interactive Modals:** Clickable summary cards and buttons open detailed modals for viewing active datasets, running models, system status, uploading data, and generating reports.
*   **Modern & Responsive UI:** A sleek, dark-themed interface built with a professional design language, ensuring usability across different devices.

## 2. Technologies Used

This project is built using a modern, robust technology stack to deliver a feature-rich and performant application.

*   **Frontend Framework:** React 19
*   **Language:** TypeScript
*   **Styling:** Tailwind CSS for a utility-first, responsive design.
*   **Generative AI:** Google Gemini API (`@google/genai`) for the AI Chat Assistant and insight generation.
*   **Data Visualization:**
    *   **Recharts:** For creating beautiful, interactive, and composable charts.
    *   **Custom SVG Components:** For specialized maps like the Live Expedition Tracker and Fleet Distribution Map.
*   **Icons:** Lucide React for a clean, consistent, and extensive icon library.
*   **Markdown Rendering:** React Markdown to properly format the AI assistant's responses.
*   **Module Management:** ES Modules with Import Maps for efficient, browser-native module loading without a build step.

## 3. Installation and Usage

This project is designed to run directly in a modern web browser without any complex build process.

### Prerequisites

*   A modern web browser (e.g., Google Chrome, Firefox, Microsoft Edge).
*   A valid **Google Gemini API Key**.

### Setup Instructions

1.  **Download the Project Files:**
    *   Ensure all the provided files (`index.html`, `index.tsx`, `App.tsx`, etc.) are in the same directory structure.

2.  **Set Up Your API Key:**
    *   The application is configured to use the Gemini API. You must have an API key available in the environment where you run the application. For local development or in a secure environment, you can create a `.env` file in the root directory and add your key:
        ```
        API_KEY=YOUR_GEMINI_API_KEY
        ```
    *   **Note:** In a production environment or a hosted platform like AI Studio, this key should be configured as a secret environment variable.

3.  **Run the Application:**
    *   Simply open the `index.html` file in your web browser. The application will load and be ready to use. There is no `npm install` or build step required.

### How to Use the Platform

*   **Navigation:** Use the sidebar on the left to switch between the main views: Dashboard, Oceanography, Fisheries, Molecular Data, and Database.
*   **Interactive Dashboard:** Click on the summary cards ("Active Datasets," "Models Running," etc.) to open modals with more detailed information.
*   **AI Assistant:** Click the chat icon in the bottom-right corner to open the AI assistant. Ask questions related to marine data (e.g., "Summarize the latest tuna catch data" or "What is eDNA?").
*   **Quick Actions:** Use the "Upload Data" and "New Report" buttons in the sidebar to open modals for performing these actions.
*   **Settings:** Access application settings by clicking the user profile icon in the header and selecting "Settings."
