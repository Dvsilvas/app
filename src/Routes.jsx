import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import FirstLoginDisclaimer from "components/FirstLoginDisclaimer";

// Pages
import NotFound from "pages/NotFound";
import SubscriptionPlans from './pages/subscription-plans';
import MainDashboard from './pages/main-dashboard';
import Login from './pages/login';
import AccountSettings from './pages/account-settings';
import ReflectionHistory from './pages/reflection-history';
import ReflectionResponse from './pages/reflection-response';
import Register from './pages/register';
import ForgotPassword from './pages/forgot-password';
import ResetPassword from './pages/reset-password';
import Admin from './pages/admin';
import PaymentSuccess from './pages/payment-success';

// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, loading, isAdmin } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/main-dashboard" replace />;
  }
  
  return children;
};

// Public Route - redirects to dashboard if already logged in
const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (isAuthenticated) {
    return <Navigate to="/main-dashboard" replace />;
  }
  
  return children;
};

const Routes = () => {
  const { showFirstLoginDisclaimer, dismissDisclaimer } = useAuth();

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <ScrollToTop />
        <FirstLoginDisclaimer 
          isVisible={showFirstLoginDisclaimer} 
          onClose={dismissDisclaimer} 
        />
        <RouterRoutes>
          {/* Public Routes */}
          <Route path="/" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><ForgotPassword /></PublicRoute>} />
          <Route path="/reset-password" element={<PublicRoute><ResetPassword /></PublicRoute>} />
          
          {/* Protected Routes */}
          <Route path="/main-dashboard" element={
            <ProtectedRoute><MainDashboard /></ProtectedRoute>
          } />
          <Route path="/subscription-plans" element={
            <ProtectedRoute><SubscriptionPlans /></ProtectedRoute>
          } />
          <Route path="/account-settings" element={
            <ProtectedRoute><AccountSettings /></ProtectedRoute>
          } />
          <Route path="/history" element={
            <ProtectedRoute><ReflectionHistory /></ProtectedRoute>
          } />
          <Route path="/reflection-history" element={
            <ProtectedRoute><ReflectionHistory /></ProtectedRoute>
          } />
          <Route path="/reflection-response" element={
            <ProtectedRoute><ReflectionResponse /></ProtectedRoute>
          } />
          <Route path="/payment-success" element={
            <ProtectedRoute><PaymentSuccess /></ProtectedRoute>
          } />
          
          {/* Admin Route */}
          <Route path="/admin" element={
            <ProtectedRoute requireAdmin><Admin /></ProtectedRoute>
          } />
          
          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
