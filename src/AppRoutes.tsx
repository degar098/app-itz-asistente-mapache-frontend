import { Navigate, Route, Routes } from 'react-router';
import Layout from './layouts/Layout';
import HomePage from './pages/HomePage';
import AuthCallBackPage from './pages/AuthCallBackPage';
import UserProfilePage from './pages/UserProfilePage';
import TareasPage from './pages/TareasPage';
import PomodoroPage from './pages/PomodoroPage';
import EstadisticasPage from './pages/EstadisticasPage';
import ProtectedRoute from './auth/ProtectedRoute';
import PomodoroProvider from './context/PomodoroProvider';
import { Toaster } from 'sonner';
import { useTheme } from './components/theme-provider';
import { useSesion } from './auth/SesionContext';

const AppRoutes = () => {
  const { clave } = useSesion();
  const { theme } = useTheme();

  return (
    // key: al cambiar de cuenta se monta otro temporizador, si no se queda el del usuario anterior
    <PomodoroProvider key={clave} clave={clave}>
      <Routes>
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path='/auth-callback' element={<AuthCallBackPage />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/user-profile" element={<Layout><UserProfilePage /></Layout>} />
          <Route path="/tareas" element={<Layout><TareasPage /></Layout>} />
          <Route path="/pomodoro" element={<Layout><PomodoroPage/></Layout>} />
          <Route path="/estadisticas" element={<Layout><EstadisticasPage/></Layout>} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
      <Toaster theme={theme} visibleToasts={1} position='bottom-right' richColors/>
    </PomodoroProvider>
  );
};

export default AppRoutes;
