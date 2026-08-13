import { Routes, Route, Navigate } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import DashboardLayout from './layouts/DashboardLayout.jsx';

import Landing from './pages/Landing/Landing.jsx';
import Login from './pages/Auth/Login.jsx';
import Register from './pages/Auth/Register.jsx';
import Onboarding from './pages/Onboarding/Onboarding.jsx';

import DashboardOverview from './pages/Dashboard/Overview.jsx';
import DashboardMenus from './pages/Dashboard/Menus.jsx';
import MenuBuilder from './pages/Dashboard/MenuBuilder.jsx';
import DashboardStub from './pages/Dashboard/Stub.jsx';

import PublicMenu from './pages/PublicMenu/PublicMenu.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Landing />} />
      </Route>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/onboarding" element={<Onboarding />} />

      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<DashboardOverview />} />
        <Route path="menus" element={<DashboardMenus />} />
        <Route path="menus/:id" element={<MenuBuilder />} />
        <Route path="branches" element={<DashboardStub title="Branches" />} />
        <Route path="staff" element={<DashboardStub title="Staff" />} />
        <Route path="qr" element={<DashboardStub title="QR Codes" />} />
        <Route path="analytics" element={<DashboardStub title="Analytics" />} />
        <Route path="subscription" element={<DashboardStub title="Subscription" />} />
        <Route path="settings" element={<DashboardStub title="Settings" />} />
      </Route>

      <Route path="/menu/:businessSlug/:menuSlug" element={<PublicMenu />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
