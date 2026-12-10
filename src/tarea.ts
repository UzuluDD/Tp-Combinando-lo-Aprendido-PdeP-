import { randomUUID } from "node:crypto";

export type EstadoTarea = "PENDING" | "IN-PROGRESS" | "FINISHED" | "CANCELED";
export type DificultadTarea = 1 | 2 | 3;

/**
 * Representa una tarea individual dentro del sistema.
 */
export class Tarea {
    private readonly _id: string;
    private _titulo: string;
    private _descripcion: string;
    private _estado: EstadoTarea;
    private readonly _creacion: string;
    private _ultimaedicion: string | null;
    private _vencimiento: string | null;
    private _dificultad: DificultadTarea;

    /**
     * Crea una nueva instancia de Tarea.
     */
    constructor(
        titulo: string,
        descripcion: string = "",
        estado: EstadoTarea = "PENDING",
        vencimiento: string | null = null,
        dificultad: DificultadTarea = 1,
        id: string = randomUUID(),
        creacion: string = new Date().toISOString(),
        ultimaedicion: string | null = null
    ) {
        this._id = id;
        this._titulo = titulo;
        this._descripcion = descripcion;
        this._estado = estado;
        this._vencimiento = vencimiento;
        this._dificultad = dificultad;
        this._creacion = creacion;
        this._ultimaedicion = ultimaedicion;
    }

    get id(): string { return this._id; }
    get titulo(): string { return this._titulo; }
    get descripcion(): string { return this._descripcion; }
    get estado(): EstadoTarea { return this._estado; }
    get creacion(): string { return this._creacion; }
    get ultimaedicion(): string | null { return this._ultimaedicion; }
    get vencimiento(): string | null { return this._vencimiento; }
    get dificultad(): DificultadTarea { return this._dificultad; }

    /**
     * Devuelve la dificultad representada con estrellas.
     */
    obtenerDificultadVisual(): string {
        const niveles: Record<DificultadTarea, string> = {
            1: "⭐ (Fácil)",
            2: "⭐⭐ (Medio)",
            3: "⭐⭐⭐ (Difícil)",
        };
        return niveles[this._dificultad] ?? "⭐ (Fácil)";
    }

    /**
     * Actualiza el estado de la tarea y registra la fecha de edición.
     */
    cambiarEstado(nuevoEstado: EstadoTarea): boolean {
        const estadosValidos: EstadoTarea[] = ["PENDING", "IN-PROGRESS", "FINISHED", "CANCELED"];
        if (!estadosValidos.includes(nuevoEstado)) {
            return false;
        }
        this._estado = nuevoEstado;
        this._ultimaedicion = new Date().toISOString();
        return true;
    }

    /**
     * Crea una nueva instancia de Tarea con los datos actualizados sin modificar la original.
     */
    actualizar(cambios: {
        titulo?: string | undefined;
        descripcion?: string | undefined;
        estado?: EstadoTarea | undefined;
        vencimiento?: string | null | undefined;
        dificultad?: DificultadTarea | undefined;
    }): Tarea {
        return new Tarea(
            cambios.titulo ?? this._titulo,
            cambios.descripcion ?? this._descripcion,
            cambios.estado ?? this._estado,
            cambios.vencimiento !== undefined ? cambios.vencimiento : this._vencimiento,
            cambios.dificultad ?? this._dificultad,
            this._id,
            this._creacion,
            new Date().toISOString()
        );
    }

    /**
     * Prepara los datos limpios (sin guion bajo) cuando se guarda en JSON.
     */
    toJSON() {
        return {
            id: this._id,
            titulo: this._titulo,
            descripcion: this._descripcion,
            estado: this._estado,
            vencimiento: this._vencimiento,
            dificultad: this._dificultad,
            creacion: this._creacion,
            ultimaedicion: this._ultimaedicion,
        };
    }
}