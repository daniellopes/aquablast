// Use the globally loaded React from CDN
// We still need these imports for TypeScript
import * as React from 'react'
import * as ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
// Import SVG icons virtual module
import 'virtual:svg-icons-register'

// Initialize the application
const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("Root element not found");

// Use appropriate createRoot method
// @ts-expect-error - We know the global ReactDOM is available
const createRoot = ReactDOM.createRoot || window.ReactDOM?.createRoot;
const root = createRoot(rootElement);

root.render(
  React.createElement(React.StrictMode, null,
    React.createElement(App)
  )
);
