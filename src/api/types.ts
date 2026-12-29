export type User = {
    auth0Id: string,
    email: string,
}

export type UpdateUser = {
    name: string;
    controlnum: string;
}

export type BackEndUser = {
    _id: string;
    email: string;
    name: string;
    controlnum: string;
};

export type Tarea = {
    _id: string;
    titulo: string;
    estatus: 'pendiente' | 'completado';
    categorias_id?: string;
    indice: number;
    creado: string;
    completado?: string;
    imageUrl?: string;
};

export type CrearTarea = {
    titulo: string;
    categorias_id?: string;
    imageFile?: File;
};

export type ActualizarTarea = {
    titulo?: string;
    estatus?: 'pendiente' | 'completado';
    indice?: number;
};

export type SesionPomodoro = {
    _id: string;
    type: 'trabajo' | 'descanso corto' | 'descanso largo';
    duracion_minutos: number;
    estatus: 'activo' | 'completado' | 'cancelado' | 'pausado';
    tareas_id?: string;
    inicia: string;
    termina?: string;
};

export type IniciarSesion = {
    type: 'trabajo' | 'descanso corto' | 'descanso largo';
    duracion_minutos: number;
    tareas_id?: string;
};

