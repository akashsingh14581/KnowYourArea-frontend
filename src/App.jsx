import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";

import { fetchCurrentUser } from "./store/slices/authSlice";

import MapView        from "./pages/MapView";
import CreateShop     from "./pages/CreateShop";
import EditShop       from "./pages/EditShop";
import LandingPage    from "./pages/LandingPage";
import LoginRegister  from "./pages/Auth/LoginRegister";
import Navbar         from "./components/layout/Navbar";
import Footer         from "./components/layout/Footer";
import AddCategory    from "./pages/AddCategory";
import ProtectedRoute from "./pages/ProtectedRoute";
import OwnerDashboard from "./pages/OwnerDashboard";

// ── NEW ──────────────────────────────────────────────────
import ForgotPassword from "./pages/Auth/ForgotPassword";
import ResetPassword  from "./pages/Auth/ResetPassword";
import VerifyEmail    from "./pages/Auth/VerifyEmail";

// ── Static info pages ───────────────────────────────────
import About         from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Contact       from "./pages/Contact";
import TermsConditions from "./pages/TermsConditions";

// Pages jahan Navbar/Footer NAHI chahiye
const NO_LAYOUT_ROUTES = [
  "/login",
  "/forgot-password",  // ← NEW
  "/reset-password",   // ← NEW
  "/verify-email",     // ← NEW
];

function Layout({ children }) {
  const { pathname } = useLocation();
  const showLayout = !NO_LAYOUT_ROUTES.some((route) =>
    pathname.startsWith(route)
  );
  return (
    <>
      {showLayout && <Navbar />}
      {children}
      {showLayout && <Footer />}
    </>
  );
}

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  return (
    <Layout>
      <Routes>
        {/* ── Public ──────────────────────────────────── */}
        <Route path="/"      element={<LandingPage />} />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/map"   element={<MapView />} /> {/* ✅ ab login zaroori nahi — sirf browse karne ke liye */}

        {/* ── NEW: Auth flow routes ────────────────────── */}
        <Route path="/forgot-password"       element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/verify-email/:token"   element={<VerifyEmail />} />

        {/* ── Static info pages ───────────────────────── */}
        <Route path="/about"   element={<About />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms"   element={<TermsConditions />} />

        {/* ── Protected — sirf ye actions login maangte hain ── */}
        <Route path="/create-shop" element={
          <ProtectedRoute><CreateShop /></ProtectedRoute>
        } />
        <Route path="/edit-shop/:shopId" element={
          <ProtectedRoute><EditShop /></ProtectedRoute>
        } />
        <Route path="/admin/add-category" element={
          <ProtectedRoute><AddCategory /></ProtectedRoute>
        } />
        <Route path="/dashboard" element={
          <ProtectedRoute><OwnerDashboard /></ProtectedRoute>
        } />
      </Routes>
    </Layout>
  );
}

export default App;
