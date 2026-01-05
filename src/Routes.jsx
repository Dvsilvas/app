import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import SubscriptionPlans from './pages/subscription-plans';
import MainDashboard from './pages/main-dashboard';
import Login from './pages/login';
import AccountSettings from './pages/account-settings';
import ReflectionHistory from './pages/reflection-history';
import ReflectionResponse from './pages/reflection-response';
import Register from './pages/register';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Login />} />
        <Route path="/subscription-plans" element={<SubscriptionPlans />} />
        <Route path="/main-dashboard" element={<MainDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account-settings" element={<AccountSettings />} />
        <Route path="/reflection-history" element={<ReflectionHistory />} />
        <Route path="/reflection-response" element={<ReflectionResponse />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
