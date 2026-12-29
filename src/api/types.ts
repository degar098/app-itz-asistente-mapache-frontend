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
    categorias_id?: string | null;
    indice: number;
    creado: string;
    completado?: string | null;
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
    categorias_id?: string | null;
};

export type Categoria = {
    _id: string;
    nombre: string;
    color: string;
};

export type CrearCategoria = {
    nombre: string;
    color: string;
};

export type TipoSesion = 'trabajo' | 'descanso corto' | 'descanso largo';
export type EstatusSesion = 'activo' | 'completado' | 'cancelado' | 'pausado';

export type SesionPomodoro = {
    _id: string;
    type: TipoSesion;
    duracion_minutos: number;
    estatus: EstatusSesion;
    tareas_id?: string;
    inicia: string;
    termina?: string;
};

export type IniciarSesion = {
    type: TipoSesion;
    duracion_minutos: number;
    tareas_id?: string;
};
