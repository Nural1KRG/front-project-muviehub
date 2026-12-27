import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { FavoritesProvider } from "./context/FavoritesContext.jsx";
import { MoviesProvider } from "./context/MoviesContext.jsx";
import "./App.css";

// BrowserRouter подключён один раз — здесь, снаружи всех провайдеров
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ThemeProvider>
      <AuthProvider>
        <FavoritesProvider>
          <MoviesProvider>
            <App />
          </MoviesProvider>
        </FavoritesProvider>
      </AuthProvider>
    </ThemeProvider>
  </BrowserRouter>
);
