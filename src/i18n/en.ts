import type { Textos } from './es';

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export const en: Textos = {
    nav: {
        tareas: 'Tasks',
        pomodoro: 'Pomodoro',
        estadisticas: 'Stats',
        perfil: 'Profile',
        iniciarSesion: 'Log in',
        cerrarSesion: 'Log out',
        salirDemo: 'Exit demo',
        abrirMenu: 'Open menu',
        bienvenida: 'Welcome',
        modoClaro: 'Switch to light mode',
        modoOscuro: 'Switch to dark mode',
        idioma: 'Language',
        codigo: 'Code on GitHub'
    },
    demo: {
        aviso: 'You are in the demo: this is sample data and it is erased when you close the tab.',
        crearCuenta: 'Create my account',
        usuario: 'Demo raccoon',
        categorias: ['School', 'Project', 'Personal'],
        tareas: [
            'Study for the networking exam',
            'Finish the database diagram',
            'Read chapter 4 of operating systems',
            'Buy notebooks',
            'Hand in the lab report'
        ]
    },
    inicio: {
        titulo: 'Study alongside a very diligent raccoon',
        texto: 'Write down your tasks, work in 25-minute blocks and watch your streak grow. The raccoon reacts to what you do.',
        probarDemo: 'Try the demo',
        irATareas: 'Go to my tasks',
        sinCuenta: 'No account needed for the demo.',
        comoFunciona: 'How the Pomodoro technique works',
        pasos: [
            { titulo: 'Pick a task', texto: 'Just one. The rest can wait on the list.' },
            { titulo: 'Work for 25 minutes', texto: 'The raccoon reads with you and never looks up from the book.' },
            { titulo: 'Rest for 5', texto: 'If he can put the book down, so can you.' },
            { titulo: 'Every four, rest for 15', texto: 'The app keeps count and lets you know.' }
        ],
        rachaTitulo: 'Come back tomorrow or he gets sad',
        rachaTexto:
            'Every day with at least one pomodoro adds to your streak. If you lose it, a single one is enough to cheer him up.'
    },
    mapache: {
        normal: 'Calm raccoon',
        concentrado: 'Raccoon focused on reading',
        dormido: 'Sleeping raccoon',
        feliz: 'Raccoon celebrating',
        triste: 'Sad raccoon',
        pausado: 'Raccoon waiting with a tomato',
        biblioteca: 'A raccoon reads in his library, next to a window, a globe and a green lamp'
    },
    pomodoro: {
        titulo: 'Pomodoro timer',
        tipoSesion: 'Session type',
        modos: {
            'trabajo': 'Work',
            'descanso corto': 'Short break',
            'descanso largo': 'Long break'
        },
        frases: {
            hoy: 'What are we working on today?',
            leyendo: 'Shhh… we are reading.',
            descansando: 'Get some rest. I will wake you up.',
            pausado: 'I am watching your tomato. Shall we go on?',
            terminoTrabajo: 'Well done! Time for a break.',
            terminoDescanso: 'Break is over. Another one?',
            respiro: 'Need a breather?',
            rachaRota: 'We lost our streak. Start a new one?'
        },
        tarea: 'Task',
        sinTarea: 'No task',
        iniciar: 'Start',
        iniciando: 'Starting…',
        iniciarDescanso: 'Start break',
        pausar: 'Pause',
        continuar: 'Resume',
        cancelar: 'Cancel',
        avisarme: 'Notify me when it ends',
        ciclo: 'Current cycle',
        progreso: (n) => `${n} of 4 pomodoros until the long break.`,
        cicloCompleto: 'Four out of four: time for the long break.',
        racha: (n) => (n === 1 ? 'You studied 1 day so far.' : `You have studied ${n} days in a row.`),
        sinRacha: 'Finish a pomodoro to start your streak.',
        ultimas: 'Latest sessions',
        sinSesiones: 'Your sessions will show up here.',
        cargando: 'Loading…',
        sesion: (modo, minutos) => `${modo}, ${minutos} min`,
        estatus: {
            activo: 'In progress',
            pausado: 'Paused',
            completado: 'Completed',
            cancelado: 'Canceled'
        },
        quedan: (reloj) => `Pomodoro, ${reloj} left`,
        enPausa: 'paused'
    },
    avisos: {
        trabajoTitulo: 'Pomodoro finished!',
        trabajoTexto: 'The raccoon says you earned a break.',
        descansoTitulo: 'Break is over',
        descansoTexto: 'The raccoon has opened his book. Shall we go on?'
    },
    tareas: {
        titulo: 'My tasks',
        cargando: 'Loading tasks…',
        reintentar: 'Try again',
        terminadas: 'Done',
        vacio: 'Add your first task to get started.',
        todoListo: 'Nothing left to do here.',
        pomodoros: (n) => plural(n, 'pomodoro', 'pomodoros'),
        completar: (t) => `Mark "${t}" as done`,
        reabrir: (t) => `Mark "${t}" as pending`,
        categoriaDe: (t) => `Category of "${t}"`,
        subir: (t) => `Move "${t}" up`,
        bajar: (t) => `Move "${t}" down`,
        enfocar: 'Do a pomodoro',
        enfocarEn: (t) => `Do a pomodoro on "${t}"`,
        eliminar: 'Delete',
        eliminarTarea: (t) => `Delete "${t}"`,
        eliminada: 'Task deleted',
        nueva: 'New task',
        queHacer: 'What do you have to do?',
        agregar: 'Add task',
        guardando: 'Saving…',
        agregarImagen: 'Add image',
        faltaTitulo: 'Write what you have to do',
        imagenGrande: 'The image cannot be larger than 5 MB'
    },
    categorias: {
        categoria: 'Category',
        ninguna: 'No category',
        todas: 'All',
        nueva: 'New category',
        nombre: 'Name',
        color: 'Color',
        colores: ['Blue', 'Green', 'Orange', 'Pink', 'Purple', 'Gray'],
        crear: 'Create category',
        eliminar: 'Delete category',
        confirmar: (c) => `Delete the category "${c}"? Its tasks are kept.`,
        eliminada: 'Category deleted'
    },
    estadisticas: {
        cargando: 'Loading stats…',
        periodo: 'Period',
        ultimosDias: (n) => `Last ${n} days`,
        racha: (n) => `${n}-day streak`,
        sinRacha: 'No streak for now',
        resumen: (dias, n, tiempo) =>
            `In the last ${dias} days you finished ${plural(n, 'pomodoro', 'pomodoros')}: ${tiempo} of study.`,
        sinPomodoros: (dias) => `No pomodoros finished in the last ${dias} days.`,
        porDia: 'Study minutes per day',
        porTarea: 'Tasks with the most pomodoros',
        verTabla: 'View as table',
        dia: 'Day',
        pomodoros: 'Pomodoros',
        tiempo: 'Time',
        horas: 'h',
        minutos: 'min',
        espacio: ' '
    },
    perfil: {
        titulo: 'Profile',
        descripcion: 'View and change your profile information here',
        cargando: 'Loading profile…',
        correo: 'Email',
        nombre: 'Name',
        escribeNombre: 'Enter your name',
        control: 'Student ID',
        escribeControl: 'Enter your student ID',
        guardar: 'Save changes',
        guardado: 'Profile updated',
        nombreCorto: 'The name must have at least 2 characters',
        controlInvalido: 'The student ID must have 8 digits',
        preparando: 'Getting your desk ready…'
    },
    errores: {
        cargarTareas: 'Your tasks could not be loaded.',
        crearTarea: 'The task could not be created.',
        actualizarTarea: 'The task could not be updated.',
        eliminarTarea: 'The task could not be deleted.',
        guardarOrden: 'The order could not be saved.',
        cargarCategorias: 'The categories could not be loaded.',
        crearCategoria: 'The category could not be created.',
        eliminarCategoria: 'The category could not be deleted.',
        iniciarSesion: 'The pomodoro could not be started.',
        actualizarSesion: 'The pomodoro could not be updated.',
        cargarHistorial: 'The history could not be loaded. Reload the page to try again.',
        cargarEstadisticas: 'Your stats could not be loaded.',
        crearUsuario: 'The user could not be created.',
        cargarPerfil: 'Your profile could not be loaded. Reload the page to try again.',
        actualizarPerfil: 'The profile could not be updated.'
    }
};
