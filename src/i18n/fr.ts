import type { Textos } from './es';

// En francés el 0 también va en singular
const plural = (n: number, uno: string, varios: string) => `${n} ${n < 2 ? uno : varios}`;

export const fr: Textos = {
    nav: {
        tareas: 'Tâches',
        pomodoro: 'Pomodoro',
        estadisticas: 'Statistiques',
        perfil: 'Profil',
        iniciarSesion: 'Se connecter',
        cerrarSesion: 'Se déconnecter',
        salirDemo: 'Quitter la démo',
        abrirMenu: 'Ouvrir le menu',
        bienvenida: 'Bienvenue',
        modoClaro: 'Passer en mode clair',
        modoOscuro: 'Passer en mode sombre',
        idioma: 'Langue',
        codigo: 'Code sur GitHub'
    },
    demo: {
        aviso: 'Vous êtes dans la démo : ce sont des données d’exemple, effacées à la fermeture de l’onglet.',
        crearCuenta: 'Créer mon compte',
        usuario: 'Raton laveur de démo',
        categorias: ['Études', 'Projet', 'Personnel'],
        tareas: [
            'Réviser l’examen de réseaux',
            'Terminer le schéma de la base de données',
            'Lire le chapitre 4 de systèmes d’exploitation',
            'Acheter des cahiers',
            'Rendre le compte rendu de laboratoire'
        ]
    },
    inicio: {
        titulo: 'Étudiez aux côtés d’un raton laveur très appliqué',
        texto: 'Notez vos tâches, travaillez par blocs de 25 minutes et regardez votre série grandir. Le raton laveur réagit à ce que vous faites.',
        probarDemo: 'Essayer la démo',
        irATareas: 'Voir mes tâches',
        sinCuenta: 'Aucun compte nécessaire pour la démo.',
        comoFunciona: 'Comment fonctionne la technique Pomodoro',
        pasos: [
            { titulo: 'Choisissez une tâche', texto: 'Une seule. Les autres attendent dans la liste.' },
            { titulo: 'Travaillez 25 minutes', texto: 'Le raton laveur lit avec vous, sans lever les yeux de son livre.' },
            { titulo: 'Reposez-vous 5 minutes', texto: 'S’il peut poser son livre, vous aussi.' },
            { titulo: 'Tous les quatre, 15 minutes', texto: 'L’application compte pour vous et vous prévient.' }
        ],
        rachaTitulo: 'Revenez demain, sinon il sera triste',
        rachaTexto:
            'Chaque jour avec au moins un pomodoro prolonge votre série. Si vous la perdez, un seul suffit pour lui rendre le sourire.'
    },
    mapache: {
        normal: 'Raton laveur tranquille',
        concentrado: 'Raton laveur concentré sur sa lecture',
        dormido: 'Raton laveur endormi',
        feliz: 'Raton laveur en fête',
        triste: 'Raton laveur triste',
        pausado: 'Raton laveur qui attend avec une tomate',
        biblioteca: 'Un raton laveur lit dans sa bibliothèque, près d’une fenêtre, d’un globe et d’une lampe verte'
    },
    pomodoro: {
        titulo: 'Minuteur Pomodoro',
        tipoSesion: 'Type de session',
        modos: {
            'trabajo': 'Travail',
            'descanso corto': 'Pause courte',
            'descanso largo': 'Pause longue'
        },
        frases: {
            hoy: 'Sur quoi travaillons-nous aujourd’hui ?',
            leyendo: 'Chut… nous lisons.',
            descansando: 'Reposez-vous. Je vous réveillerai.',
            pausado: 'Je surveille la tomate. On continue ?',
            terminoTrabajo: 'Bravo ! C’est l’heure de la pause.',
            terminoDescanso: 'La pause est finie. Encore un ?',
            respiro: 'Envie de souffler un peu ?',
            rachaRota: 'Nous avons perdu notre série. On recommence ?'
        },
        tarea: 'Tâche',
        sinTarea: 'Aucune tâche',
        iniciar: 'Démarrer',
        iniciando: 'Démarrage…',
        iniciarDescanso: 'Démarrer la pause',
        pausar: 'Mettre en pause',
        continuar: 'Reprendre',
        cancelar: 'Annuler',
        avisarme: 'Me prévenir à la fin',
        ciclo: 'Cycle en cours',
        progreso: (n) => `${plural(n, 'pomodoro', 'pomodoros')} sur 4 avant la pause longue.`,
        cicloCompleto: 'Quatre sur quatre : place à la pause longue.',
        racha: (n) => `Vous étudiez depuis ${plural(n, 'jour', 'jours de suite')}.`,
        sinRacha: 'Terminez un pomodoro pour lancer votre série.',
        ultimas: 'Dernières sessions',
        sinSesiones: 'Vos sessions apparaîtront ici.',
        cargando: 'Chargement…',
        sesion: (modo, minutos) => `${modo}, ${minutos} min`,
        estatus: {
            activo: 'En cours',
            pausado: 'En pause',
            completado: 'Terminée',
            cancelado: 'Annulée'
        },
        quedan: (reloj) => `Pomodoro, encore ${reloj}`,
        enPausa: 'en pause'
    },
    avisos: {
        trabajoTitulo: 'Pomodoro terminé !',
        trabajoTexto: 'Le raton laveur dit que vous avez mérité une pause.',
        descansoTitulo: 'La pause est finie',
        descansoTexto: 'Le raton laveur a déjà ouvert son livre. On continue ?'
    },
    tareas: {
        titulo: 'Mes tâches',
        cargando: 'Chargement des tâches…',
        reintentar: 'Réessayer',
        terminadas: 'Terminées',
        vacio: 'Ajoutez votre première tâche pour commencer.',
        todoListo: 'Il ne reste rien à faire ici.',
        pomodoros: (n) => plural(n, 'pomodoro', 'pomodoros'),
        completar: (t) => `Marquer « ${t} » comme terminée`,
        reabrir: (t) => `Marquer « ${t} » comme à faire`,
        categoriaDe: (t) => `Catégorie de « ${t} »`,
        subir: (t) => `Monter « ${t} »`,
        bajar: (t) => `Descendre « ${t} »`,
        enfocar: 'Faire un pomodoro',
        enfocarEn: (t) => `Faire un pomodoro sur « ${t} »`,
        eliminar: 'Supprimer',
        eliminarTarea: (t) => `Supprimer « ${t} »`,
        eliminada: 'Tâche supprimée',
        nueva: 'Nouvelle tâche',
        queHacer: 'Qu’avez-vous à faire ?',
        agregar: 'Ajouter la tâche',
        guardando: 'Enregistrement…',
        agregarImagen: 'Ajouter une image',
        faltaTitulo: 'Écrivez ce que vous avez à faire',
        imagenGrande: 'L’image ne peut pas dépasser 5 Mo'
    },
    categorias: {
        categoria: 'Catégorie',
        ninguna: 'Sans catégorie',
        todas: 'Toutes',
        nueva: 'Nouvelle catégorie',
        nombre: 'Nom',
        color: 'Couleur',
        colores: ['Bleu', 'Vert', 'Orange', 'Rose', 'Violet', 'Gris'],
        crear: 'Créer la catégorie',
        eliminar: 'Supprimer la catégorie',
        confirmar: (c) => `Supprimer la catégorie « ${c} » ? Ses tâches sont conservées.`,
        eliminada: 'Catégorie supprimée'
    },
    estadisticas: {
        cargando: 'Chargement des statistiques…',
        periodo: 'Période',
        ultimosDias: (n) => `${n} derniers jours`,
        racha: (n) => `Série de ${plural(n, 'jour', 'jours')}`,
        sinRacha: 'Pas de série pour l’instant',
        resumen: (dias, n, tiempo) =>
            `Ces ${dias} derniers jours, vous avez terminé ${plural(n, 'pomodoro', 'pomodoros')} : ${tiempo} d’étude.`,
        sinPomodoros: (dias) => `Aucun pomodoro terminé ces ${dias} derniers jours.`,
        porDia: 'Minutes d’étude par jour',
        porTarea: 'Tâches avec le plus de pomodoros',
        verTabla: 'Voir sous forme de tableau',
        dia: 'Jour',
        pomodoros: 'Pomodoros',
        tiempo: 'Temps',
        horas: 'h',
        minutos: 'min',
        espacio: ' '
    },
    perfil: {
        titulo: 'Profil',
        descripcion: 'Consultez et modifiez ici les informations de votre profil',
        cargando: 'Chargement du profil…',
        correo: 'E-mail',
        nombre: 'Nom',
        escribeNombre: 'Saisissez votre nom',
        control: 'Numéro d’étudiant',
        escribeControl: 'Saisissez votre numéro d’étudiant',
        guardar: 'Enregistrer les modifications',
        guardado: 'Profil mis à jour',
        nombreCorto: 'Le nom doit comporter au moins 2 caractères',
        controlInvalido: 'Le numéro d’étudiant doit comporter 8 chiffres',
        preparando: 'Préparation de votre bureau…'
    },
    errores: {
        cargarTareas: 'Impossible de charger vos tâches.',
        crearTarea: 'Impossible de créer la tâche.',
        actualizarTarea: 'Impossible de mettre à jour la tâche.',
        eliminarTarea: 'Impossible de supprimer la tâche.',
        guardarOrden: 'Impossible d’enregistrer l’ordre.',
        cargarCategorias: 'Impossible de charger les catégories.',
        crearCategoria: 'Impossible de créer la catégorie.',
        eliminarCategoria: 'Impossible de supprimer la catégorie.',
        iniciarSesion: 'Impossible de démarrer le pomodoro.',
        actualizarSesion: 'Impossible de mettre à jour le pomodoro.',
        cargarHistorial: 'Impossible de charger l’historique. Rechargez la page pour réessayer.',
        cargarEstadisticas: 'Impossible de charger vos statistiques.',
        crearUsuario: 'Impossible de créer l’utilisateur.',
        cargarPerfil: 'Impossible de charger votre profil. Rechargez la page pour réessayer.',
        actualizarPerfil: 'Impossible de mettre à jour le profil.'
    }
};
