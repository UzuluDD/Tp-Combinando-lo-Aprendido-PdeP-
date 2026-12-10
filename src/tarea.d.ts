export type EstadoTarea = "PENDING" | "IN-PROGRESS" | "FINISHED" | "CANCELED";
export type DificultadTarea = 1 | 2 | 3;
/**
 * Representa una tarea individual dentro del sistema.
 */
export declare class Tarea {
    private readonly _id;
    private _titulo;
    private _descripcion;
    private _estado;
    private readonly _creacion;
    private _ultimaedicion;
    private _vencimiento;
    private _dificultad;
    /**
     * Crea una nueva instancia de Tarea.
     */
    constructor(titulo: string, descripcion?: string, estado?: EstadoTarea, vencimiento?: string | null, dificultad?: DificultadTarea, id?: string, creacion?: string, ultimaedicion?: string | null);
    get id(): string;
    get titulo(): string;
    get descripcion(): string;
    get estado(): EstadoTarea;
    get creacion(): string;
    get ultimaedicion(): string | null;
    get vencimiento(): string | null;
    get dificultad(): DificultadTarea;
    /**
     * Devuelve la dificultad representada con estrellas.
     */
    obtenerDificultadVisual(): string;
    /**
     * Actualiza el estado de la tarea y registra la fecha de edición.
     */
    cambiarEstado(nuevoEstado: EstadoTarea): boolean;
    /**
     * Crea una nueva instancia de Tarea con los datos actualizados sin modificar la original.
     */
    actualizar(cambios: {
        titulo?: string | undefined;
        descripcion?: string | undefined;
        estado?: EstadoTarea | undefined;
        vencimiento?: string | null | undefined;
        dificultad?: DificultadTarea | undefined;
    }): Tarea;
    /**
     * Prepara los datos limpios (sin guion bajo) cuando se guarda en JSON.
     */
    toJSON(): {
        id: string;
        titulo: string;
        descripcion: string;
        estado: EstadoTarea;
        vencimiento: string | null;
        dificultad: DificultadTarea;
        creacion: string;
        ultimaedicion: string | null;
    };
}
//# sourceMappingURL=tarea.d.ts.map