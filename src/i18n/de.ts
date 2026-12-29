import type { Textos } from './es';

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

export const de: Textos = {
    nav: {
        tareas: 'Aufgaben',
        pomodoro: 'Pomodoro',
        estadisticas: 'Statistik',
        perfil: 'Profil',
        iniciarSesion: 'Anmelden',
        cerrarSesion: 'Abmelden',
        salirDemo: 'Demo beenden',
        abrirMenu: 'Menü öffnen',
        bienvenida: 'Willkommen',
        modoClaro: 'Zum hellen Modus wechseln',
        modoOscuro: 'Zum dunklen Modus wechseln',
        idioma: 'Sprache',
        codigo: 'Code auf GitHub'
    },
    demo: {
        aviso: 'Du bist in der Demo: Das sind Beispieldaten, sie werden beim Schließen des Tabs gelöscht.',
        crearCuenta: 'Konto erstellen',
        usuario: 'Demo-Waschbär',
        categorias: ['Studium', 'Projekt', 'Privat'],
        tareas: [
            'Für die Netzwerk-Prüfung lernen',
            'Das Datenbankdiagramm fertigstellen',
            'Kapitel 4 über Betriebssysteme lesen',
            'Hefte kaufen',
            'Den Laborbericht abgeben'
        ]
    },
    inicio: {
        titulo: 'Lerne mit einem sehr fleißigen Waschbären',
        texto: 'Schreib deine Aufgaben auf, arbeite in 25-Minuten-Blöcken und sieh zu, wie deine Serie wächst. Der Waschbär reagiert auf das, was du tust.',
        probarDemo: 'Demo ausprobieren',
        irATareas: 'Zu meinen Aufgaben',
        sinCuenta: 'Für die Demo brauchst du kein Konto.',
        comoFunciona: 'So funktioniert die Pomodoro-Technik',
        pasos: [
            { titulo: 'Wähle eine Aufgabe', texto: 'Nur eine. Die anderen warten auf der Liste.' },
            { titulo: 'Arbeite 25 Minuten', texto: 'Der Waschbär liest mit und schaut nicht vom Buch auf.' },
            { titulo: 'Mach 5 Minuten Pause', texto: 'Wenn er das Buch weglegen kann, kannst du es auch.' },
            { titulo: 'Nach vier: 15 Minuten Pause', texto: 'Die App zählt mit und sagt dir Bescheid.' }
        ],
        rachaTitulo: 'Komm morgen wieder, sonst wird er traurig',
        rachaTexto:
            'Jeder Tag mit mindestens einem Pomodoro verlängert deine Serie. Reißt sie ab, reicht ein einziger, um ihn aufzumuntern.'
    },
    mapache: {
        normal: 'Ruhiger Waschbär',
        concentrado: 'Waschbär liest konzentriert',
        dormido: 'Schlafender Waschbär',
        feliz: 'Feiernder Waschbär',
        triste: 'Trauriger Waschbär',
        pausado: 'Waschbär wartet mit einer Tomate',
        biblioteca: 'Ein Waschbär liest in seiner Bibliothek neben einem Fenster, einem Globus und einer grünen Lampe'
    },
    pomodoro: {
        titulo: 'Pomodoro-Timer',
        tipoSesion: 'Art der Sitzung',
        modos: {
            'trabajo': 'Arbeit',
            'descanso corto': 'Kurze Pause',
            'descanso largo': 'Lange Pause'
        },
        frases: {
            hoy: 'Woran arbeiten wir heute?',
            leyendo: 'Pssst … wir lesen.',
            descansando: 'Ruh dich aus. Ich wecke dich.',
            pausado: 'Ich passe auf die Tomate auf. Weiter?',
            terminoTrabajo: 'Gut gemacht! Zeit für eine Pause.',
            terminoDescanso: 'Die Pause ist vorbei. Noch eine Runde?',
            respiro: 'Kurz durchatmen?',
            rachaRota: 'Unsere Serie ist gerissen. Neue starten?'
        },
        tarea: 'Aufgabe',
        sinTarea: 'Keine Aufgabe',
        iniciar: 'Starten',
        iniciando: 'Startet …',
        iniciarDescanso: 'Pause starten',
        pausar: 'Pausieren',
        continuar: 'Fortsetzen',
        cancelar: 'Abbrechen',
        avisarme: 'Am Ende benachrichtigen',
        ciclo: 'Aktueller Zyklus',
        progreso: (n) => `${n} von 4 Pomodoros bis zur langen Pause.`,
        cicloCompleto: 'Vier von vier: Zeit für die lange Pause.',
        racha: (n) => (n === 1 ? 'Du lernst seit 1 Tag.' : `Du lernst seit ${n} Tagen in Folge.`),
        sinRacha: 'Beende einen Pomodoro, um deine Serie zu starten.',
        ultimas: 'Letzte Sitzungen',
        sinSesiones: 'Hier erscheinen deine Sitzungen.',
        cargando: 'Wird geladen …',
        sesion: (modo, minutos) => `${modo}, ${minutos} Min.`,
        estatus: {
            activo: 'Läuft',
            pausado: 'Pausiert',
            completado: 'Abgeschlossen',
            cancelado: 'Abgebrochen'
        },
        quedan: (reloj) => `Pomodoro, noch ${reloj}`,
        enPausa: 'pausiert'
    },
    avisos: {
        trabajoTitulo: 'Pomodoro geschafft!',
        trabajoTexto: 'Der Waschbär sagt, du hast dir eine Pause verdient.',
        descansoTitulo: 'Die Pause ist vorbei',
        descansoTexto: 'Der Waschbär hat sein Buch schon aufgeschlagen. Weiter?'
    },
    tareas: {
        titulo: 'Meine Aufgaben',
        cargando: 'Aufgaben werden geladen …',
        reintentar: 'Erneut versuchen',
        terminadas: 'Erledigt',
        vacio: 'Füge deine erste Aufgabe hinzu, um loszulegen.',
        todoListo: 'Hier ist nichts mehr offen.',
        pomodoros: (n) => plural(n, 'Pomodoro', 'Pomodoros'),
        completar: (t) => `„${t}“ als erledigt markieren`,
        reabrir: (t) => `„${t}“ als offen markieren`,
        categoriaDe: (t) => `Kategorie von „${t}“`,
        subir: (t) => `„${t}“ nach oben verschieben`,
        bajar: (t) => `„${t}“ nach unten verschieben`,
        enfocar: 'Einen Pomodoro machen',
        enfocarEn: (t) => `Einen Pomodoro für „${t}“ machen`,
        eliminar: 'Löschen',
        eliminarTarea: (t) => `„${t}“ löschen`,
        eliminada: 'Aufgabe gelöscht',
        nueva: 'Neue Aufgabe',
        queHacer: 'Was hast du zu tun?',
        agregar: 'Aufgabe hinzufügen',
        guardando: 'Wird gespeichert …',
        agregarImagen: 'Bild hinzufügen',
        faltaTitulo: 'Schreib auf, was du zu tun hast',
        imagenGrande: 'Das Bild darf höchstens 5 MB groß sein'
    },
    categorias: {
        categoria: 'Kategorie',
        ninguna: 'Ohne Kategorie',
        todas: 'Alle',
        nueva: 'Neue Kategorie',
        nombre: 'Name',
        color: 'Farbe',
        colores: ['Blau', 'Grün', 'Orange', 'Rosa', 'Lila', 'Grau'],
        crear: 'Kategorie erstellen',
        eliminar: 'Kategorie löschen',
        confirmar: (c) => `Kategorie „${c}“ löschen? Die Aufgaben bleiben erhalten.`,
        eliminada: 'Kategorie gelöscht'
    },
    estadisticas: {
        cargando: 'Statistik wird geladen …',
        periodo: 'Zeitraum',
        ultimosDias: (n) => `Letzte ${n} Tage`,
        racha: (n) => `${plural(n, 'Tag', 'Tage')} in Folge`,
        sinRacha: 'Zurzeit keine Serie',
        resumen: (dias, n, tiempo) =>
            `In den letzten ${dias} Tagen hast du ${plural(n, 'Pomodoro', 'Pomodoros')} beendet: ${tiempo} Lernzeit.`,
        sinPomodoros: (dias) => `Keine beendeten Pomodoros in den letzten ${dias} Tagen.`,
        porDia: 'Lernminuten pro Tag',
        porTarea: 'Aufgaben mit den meisten Pomodoros',
        verTabla: 'Als Tabelle anzeigen',
        dia: 'Tag',
        pomodoros: 'Pomodoros',
        tiempo: 'Zeit',
        horas: 'Std.',
        minutos: 'Min.',
        espacio: ' '
    },
    perfil: {
        titulo: 'Profil',
        descripcion: 'Hier kannst du deine Profildaten ansehen und ändern',
        cargando: 'Profil wird geladen …',
        correo: 'E-Mail',
        nombre: 'Name',
        escribeNombre: 'Gib deinen Namen ein',
        control: 'Matrikelnummer',
        escribeControl: 'Gib deine Matrikelnummer ein',
        guardar: 'Änderungen speichern',
        guardado: 'Profil aktualisiert',
        nombreCorto: 'Der Name muss mindestens 2 Zeichen haben',
        controlInvalido: 'Die Matrikelnummer muss 8 Ziffern haben',
        preparando: 'Dein Schreibtisch wird vorbereitet …'
    },
    errores: {
        cargarTareas: 'Deine Aufgaben konnten nicht geladen werden.',
        crearTarea: 'Die Aufgabe konnte nicht erstellt werden.',
        actualizarTarea: 'Die Aufgabe konnte nicht aktualisiert werden.',
        eliminarTarea: 'Die Aufgabe konnte nicht gelöscht werden.',
        guardarOrden: 'Die Reihenfolge konnte nicht gespeichert werden.',
        cargarCategorias: 'Die Kategorien konnten nicht geladen werden.',
        crearCategoria: 'Die Kategorie konnte nicht erstellt werden.',
        eliminarCategoria: 'Die Kategorie konnte nicht gelöscht werden.',
        iniciarSesion: 'Der Pomodoro konnte nicht gestartet werden.',
        actualizarSesion: 'Der Pomodoro konnte nicht aktualisiert werden.',
        cargarHistorial: 'Der Verlauf konnte nicht geladen werden. Lade die Seite neu, um es erneut zu versuchen.',
        cargarEstadisticas: 'Deine Statistik konnte nicht geladen werden.',
        crearUsuario: 'Der Benutzer konnte nicht erstellt werden.',
        cargarPerfil: 'Dein Profil konnte nicht geladen werden. Lade die Seite neu, um es erneut zu versuchen.',
        actualizarPerfil: 'Das Profil konnte nicht aktualisiert werden.'
    }
};
