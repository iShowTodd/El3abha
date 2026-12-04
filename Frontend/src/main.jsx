import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AlertProvider } from "./Context/Alert/AlertProvider.jsx";
import { AuthProvider } from "./Context/Auth/AuthProvider.jsx";
import { FavoritesProvider } from "./Context/Favorites/FavoritesProvider.jsx";
import { BookingProvider } from "./Context/Booking/BookingProvider.jsx";
import { OwnerDataProvider } from "./Context/Owner/OwnerData.jsx";
import "./index.css";
import App from "./App.jsx";
import { ToastProvider } from "./Pages/Owner/components/ui.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AlertProvider>
        <AuthProvider>
          <FavoritesProvider>
            <BookingProvider>
              <OwnerDataProvider>
                <ToastProvider>
                  <App />
                </ToastProvider>
              </OwnerDataProvider>
            </BookingProvider>
          </FavoritesProvider>
        </AuthProvider>
      </AlertProvider>
    </BrowserRouter>
  </StrictMode>,
);
