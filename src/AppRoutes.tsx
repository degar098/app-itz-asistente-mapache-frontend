import { Navigate, Route, Routes } from 'react-router';
import Layout from './layouts/Layout';
import HomePage from './pages/HomePage';
import AuthCallBackPage from './pages/AuthCallBackPage';
import { QueryClientProvider } from '@tanstack/react-query';
import queryClient from './queryClient';
import UserProfilePage from './pages/UserProfilePage';
import TareasPage from './pages/TareasPage';
import PomodoroPage from './pages/PomodoroPage';
import ProtectedRoute from './auth/ProtectedRoute';


const AppRoutes = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route path="/" element={<Layout showHero={true}><HomePage /></Layout>} />
        <Route path='/auth-callback' element={<AuthCallBackPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/user-profile" element={<Layout><UserProfilePage /></Layout>} />
          <Route path="/tareas" element={<Layout><TareasPage /></Layout>} />
          <Route path="/pomodoro" element={<Layout><PomodoroPage/></Layout>} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </QueryClientProvider>
  );
};

export default AppRoutes;