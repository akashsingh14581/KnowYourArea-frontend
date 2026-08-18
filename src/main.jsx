
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";
import { ThemeProvider } from "./context/ThemeContext";
import "./index.css"        // base variables + animations
import "./styles/Navbar.css"   // navbar + drawer
import "./styles/Landing.css"  // hero, features, etc
import "./styles/Sidebar.css"  // map sidebar
import "./styles/CreateShop.css" // create shop form
import "./styles/LoginRegister.css"
import "./styles/AddCategory.css"
import "./styles/Auth.css"
import "./styles/InfoPages.css"
import "./index.css";
import "leaflet/dist/leaflet.css";
import "leaflet-routing-machine/dist/leaflet-routing-machine.css";
import App from "./App.jsx";
import store from "./store/store";

createRoot(document.getElementById("root")).render(
   <Provider store={store}>
   <ThemeProvider>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "#1e1b2e",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
          },
          success: { iconTheme: { primary: "#22c55e", secondary: "#fff" } },
          error:   { iconTheme: { primary: "#ef4444", secondary: "#fff" } },
        }}
      />
    </BrowserRouter>
    </ThemeProvider>
    </Provider>
);
