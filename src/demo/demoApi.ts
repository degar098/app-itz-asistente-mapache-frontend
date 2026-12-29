import type { BackEndUser, Categoria, SesionPomodoro, Tarea } from '@/api/types';

// Copia mínima de la API para probar la aplicación sin cuenta.
// Los datos viven en la pestaña y se borran al cerrarla.

type Datos = {
    usuario: BackEndUser;
    categorias: Categoria[];
    tareas: Tarea[];
    sesiones: SesionPomodoro[];
};

const CLAVE = 'mapache-demo-datos';
const nuevoId = () => crypto.randomUUID();

function datosIniciales(): Datos {
    const categorias: Categoria[] = [
        { _id: 'c1', nombre: 'Escuela', color: '#3b82f6' },
        { _id: 'c2', nombre: 'Proyecto', color: '#3f9d5a' },
        { _id: 'c3', nombre: 'Personal', color: '#d9822b' }
    ];

    const hoy = new Date();
    const tarea = (n: number, titulo: string, categoria?: string, lista = false): Tarea => ({
        _id: 't' + n,
        titulo,
        estatus: lista ? 'completado' : 'pendiente',
        categorias_id: categoria,
        indice: n,
        creado: hoy.toISOString(),
        completado: lista ? hoy.toISOString() : null
    });
    const tareas = [
        tarea(0, 'Estudiar para el examen de redes', 'c1'),
        tarea(1, 'Terminar el diagrama de la base de datos', 'c2'),
        tarea(2, 'Leer el capítulo 4 de sistemas operativos', 'c1'),
        tarea(3, 'Comprar libretas', 'c3'),
        tarea(4, 'Entregar el reporte de laboratorio', 'c1', true)
    ];

    // Tareas a las que se les dedicó tiempo
    const estudiadas = ['t0', 't1', 't4', 't0', 't2', 't1'];
    // Pomodoros por día, de hoy hacia atrás. El hueco muestra una racha rota.
    const porDia = [2, 4, 3, 5, 2, 4, 6, 0, 3, 2, 5, 4, 0, 0, 3, 6, 4, 2, 5, 3, 4];
    const sesiones: SesionPomodoro[] = [];
    porDia.forEach((cantidad, diasAtras) => {
        for (let i = 0; i < cantidad; i++) {
            const inicia = new Date(hoy);
            inicia.setDate(hoy.getDate() - diasAtras);
            // Las de hoy quedan en el pasado aunque sea de madrugada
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
        usuario: { _id: 'u1', email: 'demo@asistentemapache.com', name: 'Mapache de prueba', controlnum: '12345678' },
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
        // Las imágenes locales dejan de existir al recargar, así que no se guardan
        sessionStorage.setItem(CLAVE, JSON.stringify(datos, (k, v) => (k === 'imageUrl' ? undefined : v)));
    } catch {
        // Sin almacenamiento, los datos duran hasta recargar
    }
}

export function reiniciarDemo() {
    datos = datosIniciales();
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
