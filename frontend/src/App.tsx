import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SearchDirectory from "./pages/SearchDirectory";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./components/ProtectedRoute";
import Index from "./pages/Index";
import OtpVerificationPage from "./pages/OtpVerificationPage";
import ProfileForm from "./pages/ProfileForm";
import { useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import SearchPage from "./pages/SearchPage";


const App = () => {
  const { logout } = useAuth();

  useEffect(() => {
    const handleAuthError = () => {
      logout();
    };

    window.addEventListener("auth-error", handleAuthError);

    return () => {
      window.removeEventListener("auth-error", handleAuthError);
    };
  }, [logout]);

  return (
    <Routes>
      <Route element={<ProtectedRoute />}>
        <Route path="/home" element={<HomePage />} />
      </Route>
      <Route path="/profile-form" element={<ProfileForm />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<Index />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/otp-verification" element={<OtpVerificationPage />} />
      <Route path="/search" element={<SearchPage />} />
      <Route path="/search" element={<SearchDirectory />} />



      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;