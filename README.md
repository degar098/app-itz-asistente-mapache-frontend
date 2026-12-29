# Asistente Mapache · Frontend

Aplicación web de productividad para estudiantes: organiza tus tareas y tus sesiones de estudio con la técnica Pomodoro.

**API:** [degar098/app-itz-asistente-mapache-backend](https://github.com/degar098/app-itz-asistente-mapache-backend)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Auth0](https://img.shields.io/badge/Auth0-EB5424?logo=auth0&logoColor=white)

## Funcionalidades

- **Inicio de sesión con Auth0** y rutas protegidas para las secciones privadas.
- **Tareas:** crear (con imagen opcional), marcar como completadas y eliminar.
- **Temporizador Pomodoro** con tres modos: trabajo (25 min), descanso corto (5 min) y descanso largo (15 min).
- **Historial** con las últimas sesiones y su estado.
- **Perfil de usuario** con nombre y número de control.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Interfaz | React 19, TypeScript, React Router |
| Estilos | Tailwind CSS 4, shadcn/ui |
| Datos del servidor | TanStack Query |
| Formularios y validación | React Hook Form, Zod |
| Autenticación | Auth0 |
| Notificaciones | Sonner |
| Herramientas | Vite, ESLint, Prettier |

## Estructura

```
src/
├── api/          # Hooks para consumir la API (tareas, sesiones, usuario)
├── auth/         # Proveedor de Auth0 y rutas protegidas
├── components/   # Encabezado, navegación y componentes de interfaz
├── forms/        # Formularios de tareas y de perfil
├── layouts/      # Estructura general de las páginas
├── pages/        # Inicio, tareas, Pomodoro y perfil
└── AppRoutes.tsx # Rutas públicas y protegidas
```

## Ejecutar en local

Requisitos: Node.js 22 o superior, una aplicación SPA en Auth0 y la [API](https://github.com/degar098/app-itz-asistente-mapache-backend) en ejecución.

```bash
git clone https://github.com/degar098/app-itz-asistente-mapache-frontend.git
cd app-itz-asistente-mapache-frontend
npm install
```

Copia `.env.example` como `.env` y completa los valores:

| Variable | Descripción |
| --- | --- |
| `VITE_API_BASE_URL` | URL del backend |
| `VITE_AUTH0_DOMAIN` | Dominio del tenant de Auth0 |
| `VITE_AUTH0_CLIENT_ID` | Client ID de la aplicación SPA |
| `VITE_AUTH0_CALLBACK_URL` | URL de retorno, registrada también en Auth0 |
| `VITE_AUTH0_AUDIENCE` | Identificador de la API en Auth0 |

```bash
npm run dev       # servidor de desarrollo en http://localhost:5173
npm run build     # compilación para producción
npm run preview   # vista previa de la compilación
npm run lint      # revisión de código con ESLint
```

### HTTPS local (opcional)

Si en la raíz existen `mymapacheasistent-privateKey.key` y `mymapacheasistent.crt`, el servidor de desarrollo usa HTTPS. Ambos archivos están excluidos del repositorio.

## Autor

**Edgar De León Ortega** · Ingeniería en Sistemas Computacionales, Instituto Tecnológico de Zacatecas
[GitHub](https://github.com/degar098)
