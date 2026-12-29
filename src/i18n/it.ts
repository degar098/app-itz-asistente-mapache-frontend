import type { Textos } from './es';

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export const it: Textos = {
    nav: {
        tareas: 'Attività',
        pomodoro: 'Pomodoro',
        estadisticas: 'Statistiche',
        perfil: 'Profilo',
        iniciarSesion: 'Accedi',
        cerrarSesion: 'Esci',
        salirDemo: 'Esci dalla demo',
        abrirMenu: 'Apri il menu',
        bienvenida: 'Ti diamo il benvenuto',
        modoClaro: 'Passa alla modalità chiara',
        modoOscuro: 'Passa alla modalità scura',
        idioma: 'Lingua',
        codigo: 'Codice su GitHub'
    },
    demo: {
        aviso: 'Sei nella demo: i dati sono di esempio e si cancellano quando chiudi la scheda.',
        crearCuenta: 'Crea il mio account',
        usuario: 'Procione di prova',
        categorias: ['Studio', 'Progetto', 'Personale'],
        tareas: [
            'Studiare per l’esame di reti',
            'Finire il diagramma del database',
            'Leggere il capitolo 4 di sistemi operativi',
            'Comprare i quaderni',
            'Consegnare la relazione di laboratorio'
        ]
    },
    inicio: {
        titulo: 'Studia in compagnia di un procione molto diligente',
        texto: 'Annota le tue attività, lavora in blocchi da 25 minuti e guarda crescere la tua serie. Il procione reagisce a quello che fai.',
        probarDemo: 'Prova la demo',
        irATareas: 'Vai alle mie attività',
        sinCuenta: 'Per la demo non serve un account.',
        comoFunciona: 'Come funziona la tecnica del pomodoro',
        pasos: [
            { titulo: 'Scegli un’attività', texto: 'Una sola. Le altre ti aspettano nella lista.' },
            { titulo: 'Lavora 25 minuti', texto: 'Il procione legge con te e non alza gli occhi dal libro.' },
            { titulo: 'Riposa 5 minuti', texto: 'Se può posare il libro lui, puoi farlo anche tu.' },
            { titulo: 'Ogni quattro, riposa 15', texto: 'L’app tiene il conto e ti avvisa.' }
        ],
        rachaTitulo: 'Torna domani, altrimenti diventa triste',
        rachaTexto:
            'Ogni giorno con almeno un pomodoro allunga la tua serie. Se la perdi, ne basta uno per tirarlo su di morale.'
    },
    mapache: {
        normal: 'Procione tranquillo',
        concentrado: 'Procione concentrato nella lettura',
        dormido: 'Procione addormentato',
        feliz: 'Procione che festeggia',
        triste: 'Procione triste',
        pausado: 'Procione che aspetta con un pomodoro',
        biblioteca: 'Un procione legge nella sua biblioteca, accanto a una finestra, un mappamondo e una lampada verde'
    },
    pomodoro: {
        titulo: 'Timer pomodoro',
        tipoSesion: 'Tipo di sessione',
        modos: {
            'trabajo': 'Lavoro',
            'descanso corto': 'Pausa breve',
            'descanso largo': 'Pausa lunga'
        },
        frases: {
            hoy: 'A cosa lavoriamo oggi?',
            leyendo: 'Shhh… stiamo leggendo.',
            descansando: 'Riposati. Ti sveglio io.',
            pausado: 'Ti tengo d’occhio il pomodoro. Continuiamo?',
            terminoTrabajo: 'Ben fatto! È ora di riposare.',
            terminoDescanso: 'La pausa è finita. Ne facciamo un altro?',
            respiro: 'Ci prendiamo una pausa?',
            rachaRota: 'Abbiamo perso la serie. Ne iniziamo un’altra?'
        },
        tarea: 'Attività',
        sinTarea: 'Nessuna attività',
        iniciar: 'Avvia',
        iniciando: 'Avvio…',
        iniciarDescanso: 'Avvia la pausa',
        pausar: 'Metti in pausa',
        continuar: 'Riprendi',
        cancelar: 'Annulla',
        avisarme: 'Avvisami quando finisce',
        ciclo: 'Ciclo attuale',
        progreso: (n) => `${plural(n, 'pomodoro', 'pomodori')} su 4 per la pausa lunga.`,
        cicloCompleto: 'Quattro su quattro: tocca alla pausa lunga.',
        racha: (n) => `Studi da ${plural(n, 'giorno', 'giorni di fila')}.`,
        sinRacha: 'Finisci un pomodoro per iniziare la tua serie.',
        ultimas: 'Ultime sessioni',
        sinSesiones: 'Qui compariranno le tue sessioni.',
        cargando: 'Caricamento…',
        sesion: (modo, minutos) => `${modo}, ${minutos} min`,
        estatus: {
            activo: 'In corso',
            pausado: 'In pausa',
            completado: 'Completata',
            cancelado: 'Annullata'
        },
        quedan: (reloj) => `Pomodoro, mancano ${reloj}`,
        enPausa: 'in pausa'
    },
    avisos: {
        trabajoTitulo: 'Pomodoro finito!',
        trabajoTexto: 'Il procione dice che ti sei guadagnato una pausa.',
        descansoTitulo: 'La pausa è finita',
        descansoTexto: 'Il procione ha già aperto il libro. Continuiamo?'
    },
    tareas: {
        titulo: 'Le mie attività',
        cargando: 'Caricamento delle attività…',
        reintentar: 'Riprova',
        terminadas: 'Completate',
        vacio: 'Aggiungi la tua prima attività per iniziare.',
        todoListo: 'Qui non resta niente da fare.',
        pomodoros: (n) => plural(n, 'pomodoro', 'pomodori'),
        completar: (t) => `Segna "${t}" come completata`,
        reabrir: (t) => `Segna "${t}" come da fare`,
        categoriaDe: (t) => `Categoria di "${t}"`,
        subir: (t) => `Sposta su "${t}"`,
        bajar: (t) => `Sposta giù "${t}"`,
        enfocar: 'Fai un pomodoro',
        enfocarEn: (t) => `Fai un pomodoro su "${t}"`,
        eliminar: 'Elimina',
        eliminarTarea: (t) => `Elimina "${t}"`,
        eliminada: 'Attività eliminata',
        nueva: 'Nuova attività',
        queHacer: 'Che cosa devi fare?',
        agregar: 'Aggiungi attività',
        guardando: 'Salvataggio…',
        agregarImagen: 'Aggiungi immagine',
        faltaTitulo: 'Scrivi che cosa devi fare',
        imagenGrande: 'L’immagine non può superare i 5 MB'
    },
    categorias: {
        categoria: 'Categoria',
        ninguna: 'Senza categoria',
        todas: 'Tutte',
        nueva: 'Nuova categoria',
        nombre: 'Nome',
        color: 'Colore',
        colores: ['Blu', 'Verde', 'Arancione', 'Rosa', 'Viola', 'Grigio'],
        crear: 'Crea categoria',
        eliminar: 'Elimina categoria',
        confirmar: (c) => `Eliminare la categoria "${c}"? Le sue attività restano.`,
        eliminada: 'Categoria eliminata'
    },
    estadisticas: {
        cargando: 'Caricamento delle statistiche…',
        periodo: 'Periodo',
        ultimosDias: (n) => `Ultimi ${n} giorni`,
        racha: (n) => (n === 1 ? '1 giorno di serie' : `${n} giorni di fila`),
        sinRacha: 'Nessuna serie per ora',
        resumen: (dias, n, tiempo) =>
            `Negli ultimi ${dias} giorni hai finito ${plural(n, 'pomodoro', 'pomodori')}: ${tiempo} di studio.`,
        sinPomodoros: (dias) => `Nessun pomodoro finito negli ultimi ${dias} giorni.`,
        porDia: 'Minuti di studio al giorno',
        porTarea: 'Attività con più pomodori',
        verTabla: 'Vedi come tabella',
        dia: 'Giorno',
        pomodoros: 'Pomodori',
        tiempo: 'Tempo',
        horas: 'h',
        minutos: 'min',
        espacio: ' '
    },
    perfil: {
        titulo: 'Profilo',
        descripcion: 'Consulta e modifica qui le informazioni del tuo profilo',
        cargando: 'Caricamento del profilo…',
        correo: 'Email',
        nombre: 'Nome',
        escribeNombre: 'Scrivi il tuo nome',
        control: 'Numero di matricola',
        escribeControl: 'Scrivi il tuo numero di matricola',
        guardar: 'Salva le modifiche',
        guardado: 'Profilo aggiornato',
        nombreCorto: 'Il nome deve avere almeno 2 caratteri',
        controlInvalido: 'Il numero di matricola deve avere 8 cifre',
        preparando: 'Prepariamo la tua scrivania…'
    },
    errores: {
        cargarTareas: 'Impossibile caricare le tue attività.',
        crearTarea: 'Impossibile creare l’attività.',
        actualizarTarea: 'Impossibile aggiornare l’attività.',
        eliminarTarea: 'Impossibile eliminare l’attività.',
        guardarOrden: 'Impossibile salvare l’ordine.',
        cargarCategorias: 'Impossibile caricare le categorie.',
        crearCategoria: 'Impossibile creare la categoria.',
        eliminarCategoria: 'Impossibile eliminare la categoria.',
        iniciarSesion: 'Impossibile avviare il pomodoro.',
        actualizarSesion: 'Impossibile aggiornare il pomodoro.',
        cargarHistorial: 'Impossibile caricare la cronologia. Ricarica la pagina per riprovare.',
        cargarEstadisticas: 'Impossibile caricare le tue statistiche.',
        crearUsuario: 'Impossibile creare l’utente.',
        cargarPerfil: 'Impossibile caricare il tuo profilo. Ricarica la pagina per riprovare.',
        actualizarPerfil: 'Impossibile aggiornare il profilo.'
    }
};
