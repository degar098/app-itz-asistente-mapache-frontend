const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

// El español es la base: los demás archivos usan su tipo, así que si falta un texto no compila.
export const es = {
    nav: {
        tareas: 'Tareas',
        pomodoro: 'Pomodoro',
        estadisticas: 'Estadísticas',
        perfil: 'Perfil',
        iniciarSesion: 'Iniciar sesión',
        cerrarSesion: 'Cerrar sesión',
        salirDemo: 'Salir de la demo',
        abrirMenu: 'Abrir menú',
        bienvenida: 'Te damos la bienvenida',
        modoClaro: 'Cambiar a modo claro',
        modoOscuro: 'Cambiar a modo oscuro',
        idioma: 'Idioma',
        codigo: 'Código en GitHub'
    },
    demo: {
        aviso: 'Estás en la demo: los datos son de ejemplo y se borran al cerrar la pestaña.',
        crearCuenta: 'Crear mi cuenta',
        usuario: 'Mapache de prueba',
        categorias: ['Escuela', 'Proyecto', 'Personal'],
        tareas: [
            'Estudiar para el examen de redes',
            'Terminar el diagrama de la base de datos',
            'Leer el capítulo 4 de sistemas operativos',
            'Comprar libretas',
            'Entregar el reporte de laboratorio'
        ]
    },
    inicio: {
        titulo: 'Estudia acompañado de un mapache muy aplicado',
        texto: 'Anota tus tareas, trabaja en bloques de 25 minutos y mira cómo crece tu racha. El mapache reacciona a lo que haces.',
        probarDemo: 'Probar demo',
        irATareas: 'Ir a mis tareas',
        sinCuenta: 'La demo no necesita cuenta.',
        comoFunciona: 'Cómo funciona la técnica Pomodoro',
        pasos: [
            { titulo: 'Escoge una tarea', texto: 'Una sola. Las demás te esperan en la lista.' },
            { titulo: 'Trabaja 25 minutos', texto: 'El mapache lee contigo y no levanta la vista del libro.' },
            { titulo: 'Descansa 5', texto: 'Si él puede soltar el libro, tú también.' },
            { titulo: 'Cada cuatro, descansa 15', texto: 'La aplicación lleva la cuenta y te avisa.' }
        ],
        rachaTitulo: 'Vuelve mañana, que se pone triste',
        rachaTexto:
            'Cada día con al menos un pomodoro suma a tu racha. Si la pierdes, uno solo basta para ponerlo de buenas.'
    },
    mapache: {
        normal: 'Mapache tranquilo',
        concentrado: 'Mapache leyendo concentrado',
        dormido: 'Mapache dormido',
        feliz: 'Mapache celebrando',
        triste: 'Mapache triste',
        pausado: 'Mapache esperando con un tomate',
        biblioteca:
            'Un mapache lee en su biblioteca, junto a una ventana, un globo terráqueo y una lámpara verde'
    },
    pomodoro: {
        titulo: 'Temporizador Pomodoro',
        tipoSesion: 'Tipo de sesión',
        modos: {
            'trabajo': 'Trabajo',
            'descanso corto': 'Descanso corto',
            'descanso largo': 'Descanso largo'
        },
        frases: {
            hoy: '¿En qué trabajamos hoy?',
            leyendo: 'Shhh… estamos leyendo.',
            descansando: 'Descansa. Yo te despierto.',
            pausado: 'Te cuido el tomate. ¿Seguimos?',
            terminoTrabajo: '¡Bien hecho! Te toca descansar.',
            terminoDescanso: 'Listo el descanso. ¿Va otro?',
            respiro: '¿Un respiro?',
            rachaRota: 'Se nos fue la racha. ¿Empezamos otra?'
        },
        tarea: 'Tarea',
        sinTarea: 'Sin tarea',
        iniciar: 'Iniciar',
        iniciando: 'Iniciando…',
        iniciarDescanso: 'Iniciar descanso',
        pausar: 'Pausar',
        continuar: 'Continuar',
        cancelar: 'Cancelar',
        avisarme: 'Avisarme cuando termine',
        ciclo: 'Ciclo actual',
        progreso: (n: number) => `${n} de 4 pomodoros para el descanso largo.`,
        cicloCompleto: 'Cuatro de cuatro: toca el descanso largo.',
        racha: (n: number) => `Llevas ${plural(n, 'día', 'días seguidos')} estudiando.`,
        sinRacha: 'Termina un pomodoro para empezar tu racha.',
        ultimas: 'Últimas sesiones',
        sinSesiones: 'Aquí aparecerán tus sesiones.',
        cargando: 'Cargando…',
        sesion: (modo: string, minutos: number) => `${modo}, ${minutos} min`,
        estatus: {
            activo: 'En curso',
            pausado: 'En pausa',
            completado: 'Completada',
            cancelado: 'Cancelada'
        },
        quedan: (reloj: string) => `Pomodoro, quedan ${reloj}`,
        enPausa: 'en pausa'
    },
    avisos: {
        trabajoTitulo: '¡Pomodoro terminado!',
        trabajoTexto: 'El mapache dice que te ganaste un descanso.',
        descansoTitulo: 'Se acabó el descanso',
        descansoTexto: 'El mapache ya abrió su libro. ¿Seguimos?'
    },
    tareas: {
        titulo: 'Mis tareas',
        cargando: 'Cargando tareas…',
        reintentar: 'Intentar de nuevo',
        terminadas: 'Terminadas',
        vacio: 'Agrega tu primera tarea para empezar.',
        todoListo: 'No te queda nada pendiente aquí.',
        pomodoros: (n: number) => plural(n, 'pomodoro', 'pomodoros'),
        completar: (t: string) => `Marcar "${t}" como completada`,
        reabrir: (t: string) => `Marcar "${t}" como pendiente`,
        categoriaDe: (t: string) => `Categoría de "${t}"`,
        subir: (t: string) => `Subir "${t}"`,
        bajar: (t: string) => `Bajar "${t}"`,
        enfocar: 'Hacer un pomodoro',
        enfocarEn: (t: string) => `Hacer un pomodoro de "${t}"`,
        eliminar: 'Eliminar',
        eliminarTarea: (t: string) => `Eliminar "${t}"`,
        eliminada: 'Tarea eliminada',
        nueva: 'Nueva tarea',
        queHacer: '¿Qué tienes que hacer?',
        agregar: 'Agregar tarea',
        guardando: 'Guardando…',
        agregarImagen: 'Agregar imagen',
        faltaTitulo: 'Escribe qué tienes que hacer',
        imagenGrande: 'La imagen no puede pesar más de 5 MB'
    },
    categorias: {
        categoria: 'Categoría',
        ninguna: 'Sin categoría',
        todas: 'Todas',
        nueva: 'Nueva categoría',
        nombre: 'Nombre',
        color: 'Color',
        colores: ['Azul', 'Verde', 'Naranja', 'Rosa', 'Morado', 'Gris'],
        crear: 'Crear categoría',
        eliminar: 'Eliminar categoría',
        confirmar: (c: string) => `¿Eliminar la categoría "${c}"? Sus tareas se conservan.`,
        eliminada: 'Categoría eliminada'
    },
    estadisticas: {
        cargando: 'Cargando estadísticas…',
        periodo: 'Periodo',
        ultimosDias: (n: number) => `Últimos ${n} días`,
        racha: (n: number) => `${plural(n, 'día', 'días')} de racha`,
        sinRacha: 'Sin racha por ahora',
        resumen: (dias: number, n: number, tiempo: string) =>
            `En los últimos ${dias} días terminaste ${plural(n, 'pomodoro', 'pomodoros')}: ${tiempo} de estudio.`,
        sinPomodoros: (dias: number) => `No hay pomodoros terminados en los últimos ${dias} días.`,
        porDia: 'Minutos de estudio por día',
        porTarea: 'Tareas con más pomodoros',
        verTabla: 'Ver como tabla',
        dia: 'Día',
        pomodoros: 'Pomodoros',
        tiempo: 'Tiempo',
        horas: 'h',
        minutos: 'min',
        // En chino y japonés va vacío: 2小时5分钟
        espacio: ' '
    },
    perfil: {
        titulo: 'Perfil',
        descripcion: 'Consulta y cambia la información de tu perfil aquí',
        cargando: 'Cargando perfil…',
        correo: 'Correo',
        nombre: 'Nombre',
        escribeNombre: 'Escribe tu nombre',
        control: 'Número de control',
        escribeControl: 'Escribe tu número de control',
        guardar: 'Guardar cambios',
        guardado: 'Perfil actualizado',
        nombreCorto: 'El nombre debe tener al menos 2 caracteres',
        controlInvalido: 'El número de control debe tener 8 dígitos',
        preparando: 'Preparando tu escritorio…'
    },
    errores: {
        cargarTareas: 'No se pudieron cargar tus tareas.',
        crearTarea: 'No se pudo crear la tarea.',
        actualizarTarea: 'No se pudo actualizar la tarea.',
        eliminarTarea: 'No se pudo eliminar la tarea.',
        guardarOrden: 'No se pudo guardar el orden.',
        cargarCategorias: 'No se pudieron cargar las categorías.',
        crearCategoria: 'No se pudo crear la categoría.',
        eliminarCategoria: 'No se pudo eliminar la categoría.',
        iniciarSesion: 'No se pudo iniciar el pomodoro.',
        actualizarSesion: 'No se pudo actualizar el pomodoro.',
        cargarHistorial: 'No se pudo cargar el historial. Recarga la página para intentarlo de nuevo.',
        cargarEstadisticas: 'No se pudieron cargar tus estadísticas.',
        crearUsuario: 'No se pudo crear el usuario.',
        cargarPerfil: 'No se pudo cargar tu perfil. Recarga la página para intentarlo de nuevo.',
        actualizarPerfil: 'No se pudo actualizar el perfil.'
    }
};

export type Textos = typeof es;
