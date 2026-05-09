import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useStore } from './store/useStore';
import { useEffect } from 'react';
import HomePage from './pages/HomePage';
import RecordPage from './pages/RecordPage';
import InsightsPage from './pages/InsightsPage';
import HistoryPage from './pages/HistoryPage';
import SettingsPage from './pages/SettingsPage';
import AuthPage from './pages/AuthPage';
import Onboarding from './components/Onboarding';

export default function App() {
  const { user, checkAuth, showOnboarding } = useStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  if (showOnboarding) {
    return <Onboarding />;
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#FAF8F5] text-[#2D2A26]">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/record" element={<RecordPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
