// main.jsx
import React from "react";               // Import React (needed for JSX in some setups)
import ReactDOM from "react-dom/client"; // React 18 method for rendering
import App from "./App";                 // Import your App component
import "./index.css";                     // Optional: import CSS

// Get the root element from HTML
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the App component
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
