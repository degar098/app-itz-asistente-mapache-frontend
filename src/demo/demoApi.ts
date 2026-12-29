import type { BackEndUser, Categoria, SesionPomodoro, Tarea } from '@/api/types';
import { es, type Textos } from '@/i18n/es';
import { TEXTOS } from '@/i18n/idiomas';

// Imita al backend con las mismas rutas y respuestas. Todo vive en sessionStorage, así que
// cada pestaña es una demo distinta y se borra al cerrarla.

type Datos = {
    usuario: BackEndUser;
    categorias: Categoria[];
    tareas: Tarea[];
    sesiones: SesionPomodoro[];
};

const CLAVE = 'mapache-demo-datos';
const nuevoId = () => crypto.randomUUID();

let textos: Textos['demo'] = es.demo;

function datosIniciales(): Datos {
    const categorias: Categoria[] = [
        { _id: 'c1', nombre: textos.categorias[0], color: '#3b82f6' },
        { _id: 'c2', nombre: textos.categorias[1], color: '#3f9d5a' },
        { _id: 'c3', nombre: textos.categorias[2], color: '#d9822b' }
    ];

    const hoy = new Date();
    const tarea = (n: number, categoria: string, lista = false): Tarea => ({
        _id: 't' + n,
        titulo: textos.tareas[n],
        estatus: lista ? 'completado' : 'pendiente',
        categorias_id: categoria,
        indice: n,
        creado: hoy.toISOString(),
        completado: lista ? hoy.toISOString() : null
    });
    const tareas = [
        tarea(0, 'c1'),
        tarea(1, 'c2'),
        tarea(2, 'c1'),
        tarea(3, 'c3'),
        tarea(4, 'c1', true)
    ];

    // t3 (las libretas) no está: nadie le dedica un pomodoro a comprar libretas
    const estudiadas = ['t0', 't1', 't4', 't0', 't2', 't1'];
    // De hoy hacia atrás. El 0 del octavo lugar corta la racha en 7 días.
    const porDia = [2, 4, 3, 5, 2, 4, 6, 0, 3, 2, 5, 4, 0, 0, 3, 6, 4, 2, 5, 3, 4];
    const sesiones: SesionPomodoro[] = [];
    porDia.forEach((cantidad, diasAtras) => {
        for (let i = 0; i < cantidad; i++) {
            const inicia = new Date(hoy);
            inicia.setDate(hoy.getDate() - diasAtras);
            // A las 4 pm fijas, las de hoy saldrían en el futuro si alguien abre la demo en la mañana
            if (diasAtras === 0) inicia.setTime(Math.max(inicia.setHours(0, 0, i), hoy.getTime() - (i + 1) * 30 * 60000));
            else inicia.setHours(16 + Math.floor(i / 2), (i % 2) * 30, 0, 0);
            sesiones.push({
                _id: `s${diasAtras}-${i}`,
                type: 'trabajo',
                duracion_minutos: 25,
                estatus: 'completado',
                tareas_id: estudiadas[(diasAtras + i) % estudiadas.length],
                inicia: inicia.toISOString(),
                termina: new Date(inicia.getTime() + 25 * 60000).toISOString()
            });
        }
    });

    return {
        usuario: { _id: 'u1', email: 'demo@asistentemapache.com', name: textos.usuario, controlnum: '12345678' },
        categorias,
        tareas,
        sesiones
    };
}

let datos: Datos | null = null;

function cargar(): Datos {
    if (!datos) {
        try {
            const guardados = sessionStorage.getItem(CLAVE);
            datos = guardados ? (JSON.parse(guardados) as Datos) : datosIniciales();
        } catch {
            datos = datosIniciales();
        }
    }
    return datos;
}

function guardar() {
    try {
        // imageUrl es un blob: y ya no sirve después de recargar
        sessionStorage.setItem(CLAVE, JSON.stringify(datos, (k, v) => (k === 'imageUrl' ? undefined : v)));
    } catch {
        // lleno o bloqueado, se queda en memoria
    }
}

export function reiniciarDemo(nuevos: Textos['demo']) {
    textos = nuevos;
    datos = datosIniciales();
    guardar();
}

// Al cambiar de idioma traduce solo lo que venía de ejemplo. Lo que escribió la persona se queda.
export function traducirDemo(nuevos: Textos['demo']) {
    const d = cargar();
    const idiomas = Object.values(TEXTOS).map((t) => t.demo);
    d.tareas.forEach((tarea) => {
        const n = nuevos.tareas.findIndex((_, i) => idiomas.some((t) => t.tareas[i] === tarea.titulo));
        if (n >= 0) tarea.titulo = nuevos.tareas[n];
    });
    d.categorias.forEach((categoria) => {
        const n = nuevos.categorias.findIndex((_, i) => idiomas.some((t) => t.categorias[i] === categoria.nombre));
        if (n >= 0) categoria.nombre = nuevos.categorias[n];
    });
    if (idiomas.some((t) => t.usuario === d.usuario.name)) d.usuario.name = nuevos.usuario;
    textos = nuevos;
    guardar();
}

export async function demoApi(method: string, ruta: string, body?: unknown): Promise<unknown> {
    const d = cargar();
    const [, , recurso, id] = ruta.split('?')[0].split('/');
    const json = (body ?? {}) as Record<string, unknown>;
    const accion = `${method} ${recurso}`;

    const responder = (valor: unknown) => {
        if (method !== 'GET') guardar();
        return structuredClone(valor);
    };
    const buscar = <T extends { _id: string }>(lista: T[]) => {
        const elemento = lista.find((e) => e._id === id);
        if (!elemento) throw new Error('No se encontró el elemento');
        return elemento;
    };

    switch (accion) {
        case 'GET user':
            return responder(d.usuario);
        case 'PUT user':
            return responder(Object.assign(d.usuario, { name: json.name, controlnum: json.controlnum }));

        case 'GET task':
            return responder([...d.tareas].sort((a, b) => a.indice - b.indice));
        case 'POST task': {
            const form = body as FormData;
            const imagen = form.get('imageFile');
            const tarea: Tarea = {
                _id: nuevoId(),
                titulo: String(form.get('titulo')),
                estatus: 'pendiente',
                categorias_id: form.get('categorias_id')?.toString(),
                indice: Math.max(-1, ...d.tareas.map((t) => t.indice)) + 1,
                creado: new Date().toISOString(),
                imageUrl: imagen instanceof File ? URL.createObjectURL(imagen) : undefined
            };
            d.tareas.push(tarea);
            return responder(tarea);
        }
        case 'PATCH task': {
            if (id === 'orden') {
                const ids = json.ids as string[];
                d.tareas.forEach((t) => {
                    if (ids.includes(t._id)) t.indice = ids.indexOf(t._id);
                });
                return responder({});
            }
            return responder(Object.assign(buscar(d.tareas), json));
        }
        case 'DELETE task':
            d.tareas = d.tareas.filter((t) => t._id !== id);
            return responder({});

        case 'GET categories':
            return responder([...d.categorias].sort((a, b) => a.nombre.localeCompare(b.nombre)));
        case 'POST categories': {
            const categoria: Categoria = { _id: nuevoId(), nombre: String(json.nombre), color: String(json.color) };
            d.categorias.push(categoria);
            return responder(categoria);
        }
        case 'DELETE categories':
            d.categorias = d.categorias.filter((c) => c._id !== id);
            d.tareas.forEach((t) => {
                if (t.categorias_id === id) t.categorias_id = null;
            });
            return responder({});

        case 'GET sessions':
            return responder([...d.sesiones].sort((a, b) => b.inicia.localeCompare(a.inicia)));
        case 'POST sessions': {
            const sesion = {
                ...(json as Pick<SesionPomodoro, 'type' | 'duracion_minutos' | 'tareas_id'>),
                _id: nuevoId(),
                estatus: 'activo' as const,
                inicia: new Date().toISOString()
            };
            d.sesiones.push(sesion);
            return responder(sesion);
        }
        case 'PATCH sessions':
            return responder(Object.assign(buscar(d.sesiones), json));

        default:
            throw new Error('Esta acción no está disponible en la demo');
    }
}
