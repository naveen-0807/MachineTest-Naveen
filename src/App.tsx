import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import type { AppDispatch } from './redux/store';
import { listenAuthState } from './redux/thunks/authThunks';

// Pages
import Login from './pages/Login';
import Otp from './pages/Otp';
import Registration from './pages/Registration';
import Home from './pages/Home';

// Routes
import ProtectedRoute from './routes/ProtectedRoute';
import PublicRoute from './routes/PublicRoute';

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
  const unsubscribe = dispatch(listenAuthState());

  return () => {
    if (unsubscribe) unsubscribe();
  };
}, [dispatch]);

  return (
  <>
    <Toaster position="top-center" />
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/otp" element={<Otp />} />
        <Route
          path="/register"
          element={
            <ProtectedRoute requireRegistration={false}>
              <Registration />
            </ProtectedRoute>
          }
        />
        <Route
          path="/"
          element={
            <ProtectedRoute requireRegistration={true}>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  </>
);
}

export default App;
