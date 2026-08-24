import { Navigate, Routes, Route } from 'react-router-dom';
import DashboardLayout from './layouts/DashboardLayout.jsx';

import Login from './pages/Auth/Login.jsx';

import Overview from './pages/Dashboard/Overview.jsx';
import Customers from './pages/Dashboard/Customers.jsx';
import Subscriptions from './pages/Dashboard/Subscriptions.jsx';
import Plans from './pages/Dashboard/Plans.jsx';
import Organizations from './pages/Dashboard/Organizations.jsx';
import SystemAnalytics from './pages/Dashboard/SystemAnalytics.jsx';
import PlatformSettings from './pages/Dashboard/PlatformSettings.jsx';

export default function App() {
  return (
    <Routes>
      {/* Root goes straight to the admin login */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Overview />} />
        <Route path="customers" element={<Customers />} />
        <Route path="subscriptions" element={<Subscriptions />} />
        <Route path="plans" element={<Plans />} />
        <Route path="organizations" element={<Organizations />} />
        <Route path="analytics" element={<SystemAnalytics />} />
        <Route path="settings" element={<PlatformSettings />} />
      </Route>

      {/* Anything else → login */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
