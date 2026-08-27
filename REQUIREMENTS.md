# Frontend Technical Requirements

This section outlines the technical stack and dependencies required to run the frontend application for the Inventory Management System.

## Programming Language
*   JavaScript (ES6+)
*   HTML5
*   CSS3

## Core Technologies & Frameworks
*   **React**: A JavaScript library for building user interfaces.
*   **Create React App**: A comfortable environment for learning React, and is the best way to start building a new single-page application in React.
*   **React Router Dom**: For declarative routing in React applications.

## Key Dependencies
*   `react`: The core React library.
*   `react-dom`: Entry point to the DOM for React.
*   `react-scripts`: Scripts and configuration used by Create React App.
*   `react-router-dom`: For client-side routing.
*   `axios`: Promise-based HTTP client for the browser and Node.js (for making API calls).

## Development Dependencies
*   None specifically for Create React App beyond what's included by default.

## Setup Instructions
1.  Ensure Node.js and npm (Node Package Manager) or yarn are installed.
2.  Clone the project repository.
3.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
4.  Install dependencies using npm or yarn:
    ```bash
    npm install
    # or
    yarn install
    ```
5.  Create a `.env` file in the `frontend` directory based on a `.env.example` (if provided) and configure your backend API URL.
6.  Start the development server:
    ```bash
    npm start
    ```
    This will usually open the application in your browser at `http://localhost:3000`.