# Asistente Mapache · Frontend

Aplicación web de productividad para estudiantes: tareas, técnica Pomodoro y un mapache en pixel art que reacciona a tu constancia.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/inicio-oscuro.webp">
  <img src="docs/inicio.webp" alt="Portada con el mapache leyendo en su biblioteca">
</picture>

**API:** [degar098/app-itz-asistente-mapache-backend](https://github.com/degar098/app-itz-asistente-mapache-backend)

![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)
![Auth0](https://img.shields.io/badge/Auth0-EB5424?logo=auth0&logoColor=white)

## Funcionalidades

- **Demo sin cuenta:** el botón "Probar demo" abre la aplicación con datos de ejemplo que viven solo en el navegador.
- **Un mapache con estados de ánimo:** lee mientras trabajas, duerme en los descansos, celebra al terminar y se pone triste si pierdes la racha.
- **Temporizador Pomodoro** ligado a una tarea. Sigue contando al cambiar de página, conserva el tiempo al recargar, avisa con sonido y notificación, y propone el descanso que sigue.
- **Tareas** con categorías de color, imagen opcional y orden personalizado, arrastrando o con botones.
- **Estadísticas:** racha, minutos de estudio por día y tareas con más pomodoros.
- **Modo claro y oscuro:** en la portada sale el sol o la luna según el modo, y la lámpara se enciende de noche.
- **7 idiomas:** español, inglés, alemán, francés, italiano, chino y japonés. Toma el del navegador y se puede cambiar en el encabezado.
- **Diseño adaptable** a celular y navegación con teclado.
- **Inicio de sesión con Auth0** y rutas protegidas.

| Pomodoro | Tareas | Estadísticas |
| --- | --- | --- |
| ![Temporizador con el mapache leyendo](docs/pomodoro.webp) | ![Lista de tareas](docs/tareas.webp) | ![Estadísticas en modo oscuro](docs/estadisticas.webp) |

![La biblioteca pasa del día a la noche al cambiar de modo](docs/dia-y-noche.gif)

## Detalles técnicos

- **Reloj exacto en segundo plano:** guarda la hora en que termina la sesión en vez de restar segundos, y usa un Web Worker porque el navegador frena los temporizadores de las pestañas ocultas.
- **Ilustraciones dibujadas con código:** el mapache y su biblioteca son cuadrículas de pixeles que se convierten en SVG animado, sin archivos de imagen. Las animaciones respetan la preferencia de movimiento reducido.
- **Traducciones sin dependencias:** el español define el tipo y los otros seis idiomas lo cumplen, así que si falta un texto el proyecto no compila.
- **Demo intercambiable:** todas las peticiones pasan por un solo hook, `useApi`, que en modo demo responde con datos locales.
- **Cambios inmediatos:** al completar u ordenar tareas, la interfaz se actualiza al instante y se revierte si el servidor falla.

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
├── api/          # Hooks para consumir la API (tareas, categorías, sesiones, usuario)
├── auth/         # Sesión de Auth0, modo demo y rutas protegidas
├── components/   # Mapache, gráfica, navegación y componentes de interfaz
├── context/      # Temporizador Pomodoro compartido entre páginas
├── demo/         # Datos y respuestas locales de la demo
├── forms/        # Formularios de tareas y de perfil
├── i18n/         # Textos en los 7 idiomas
├── layouts/      # Estructura general de las páginas
├── lib/          # Estadísticas, avisos y dibujo del mapache
├── pages/        # Inicio, tareas, Pomodoro, estadísticas y perfil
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
