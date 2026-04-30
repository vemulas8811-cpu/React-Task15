import { BrowserRouter } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";

import AuthProvider from "./context/AuthContext.jsx";
import CartProvider from "./context/CartContext.jsx";
import DarkModeProvider from "./context/DarkModeContext.jsx";

import "./App.css";

const App = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <DarkModeProvider>
            <div className="app-container">
              <Navbar />

              <main className="main-content">
                <AppRoutes />
              </main>

              <Footer />
            </div>
          </DarkModeProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
