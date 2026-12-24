import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/AppShell';
import { CustomCursor } from './components/CustomCursor';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { UploadMaterials } from './pages/UploadMaterials';
import { Summaries } from './pages/Summaries';
import { Flashcards } from './pages/Flashcards';
import { Quiz } from './pages/Quiz';
import { StudySchedule } from './pages/StudySchedule';
import { Analytics } from './pages/Analytics';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <CustomCursor />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />

            <Route element={<AppShell />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/materials" element={<UploadMaterials />} />
              <Route path="/summaries" element={<Summaries />} />
              <Route path="/flashcards" element={<Flashcards />} />
              <Route path="/quizzes" element={<Quiz />} />
              <Route path="/schedule" element={<StudySchedule />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
