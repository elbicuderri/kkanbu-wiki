import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import SpaceHomePage from './pages/SpaceHomePage';
import ProfileViewPage from './pages/ProfileViewPage';
import ProfileEditPage from './pages/ProfileEditPage';
import WriteYedamPage from './pages/WriteYedamPage';
import { useAppStore } from './store/appStore';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const joined = useAppStore((s) => s.joined);
  if (!joined) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/space/:spaceId"
          element={<ProtectedRoute><SpaceHomePage /></ProtectedRoute>}
        />
        <Route
          path="/space/:spaceId/profile/:userId"
          element={<ProtectedRoute><ProfileViewPage /></ProtectedRoute>}
        />
        <Route
          path="/space/:spaceId/profile/:userId/edit"
          element={<ProtectedRoute><ProfileEditPage /></ProtectedRoute>}
        />
        <Route
          path="/space/:spaceId/profile/:userId/yedam"
          element={<ProtectedRoute><WriteYedamPage /></ProtectedRoute>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
