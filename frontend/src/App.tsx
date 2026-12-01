import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardPage } from './pages/DashboardPage';
import { VoiceAssistantPage } from './pages/VoiceAssistantPage';
import { SymptomAnalysisPage } from './pages/SymptomAnalysisPage';
import { HealthNotebookPage } from './pages/HealthNotebookPage';
import { HealthProgressPage } from './pages/HealthProgressPage';
import { HabitCoachPage } from './pages/HabitCoachPage';
import { DiscoveryPage } from './pages/DiscoveryPage';
import { ProfilePrivacyPage } from './pages/ProfilePrivacyPage';

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route element={<Layout />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/voice" element={<VoiceAssistantPage />} />
              <Route path="/analysis" element={<SymptomAnalysisPage />} />
              <Route path="/notebook" element={<HealthNotebookPage />} />
              <Route path="/progress" element={<HealthProgressPage />} />
              <Route path="/habits" element={<HabitCoachPage />} />
              <Route path="/discover" element={<DiscoveryPage />} />
              <Route path="/privacy" element={<ProfilePrivacyPage />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
};

export default App;
