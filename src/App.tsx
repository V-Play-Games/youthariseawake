import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { MainLayout } from './components/layout/MainLayout';
import { ScrollManager } from './components/layout/ScrollManager';
import { HomePage } from './pages/HomePage';
import { ConferencePage } from './pages/ConferencePage';
import { DebatePage } from './pages/DebatePage';
import { DignitariesPage } from './pages/DignitariesPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/conference" element={<ConferencePage />} />
            <Route path="/debate" element={<DebatePage />} />
            <Route path="/dignitaries" element={<DignitariesPage />} />
            <Route path="/contact" element={<ContactPage />} />

            {/* Compatibility redirects from legacy static HTML filenames */}
            <Route path="/index.html" element={<Navigate to="/" replace />} />
            <Route
              path="/conference.html"
              element={<Navigate to="/conference" replace />}
            />
            <Route
              path="/debate.html"
              element={<Navigate to="/debate" replace />}
            />
            <Route
              path="/dignitaries.html"
              element={<Navigate to="/dignitaries" replace />}
            />
            <Route
              path="/contact.html"
              element={<Navigate to="/contact" replace />}
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}
