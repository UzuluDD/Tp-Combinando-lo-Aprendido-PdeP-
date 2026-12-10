import { randomUUID } from "node:crypto";
/**
 * Representa una tarea individual dentro del sistema.
 */
export class Tarea {
    _id;
    _titulo;
    _descripcion;
    _estado;
    _creacion;
    _ultimaedicion;
    _vencimiento;
    _dificultad;
    /**
     * Crea una nueva instancia de Tarea.
     */
    constructor(titulo, descripcion = "", estado = "PENDING", vencimiento = null, dificultad = 1, id = randomUUID(), creacion = new Date().toISOString(), ultimaedicion = null) {
        this._id = id;
        this._titulo = titulo;
        this._descripcion = descripcion;
        this._estado = estado;
        this._vencimiento = vencimiento;
        this._dificultad = dificultad;
        this._creacion = creacion;
        this._ultimaedicion = ultimaedicion;
    }
    get id() { return this._id; }
    get titulo() { return this._titulo; }
    get descripcion() { return this._descripcion; }
    get estado() { return this._estado; }
    get creacion() { return this._creacion; }
    get ultimaedicion() { return this._ultimaedicion; }
    get vencimiento() { return this._vencimiento; }
    get dificultad() { return this._dificultad; }
    /**
     * Devuelve la dificultad representada con estrellas.
     */
    obtenerDificultadVisual() {
        const niveles = {
            1: "⭐ (Fácil)",
            2: "⭐⭐ (Medio)",
            3: "⭐⭐⭐ (Difícil)",
        };
        return niveles[this._dificultad] ?? "⭐ (Fácil)";
    }
    /**
     * Actualiza el estado de la tarea y registra la fecha de edición.
     */
    cambiarEstado(nuevoEstado) {
        const estadosValidos = ["PENDING", "IN-PROGRESS", "FINISHED", "CANCELED"];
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
    actualizar(cambios) {
        return new Tarea(cambios.titulo ?? this._titulo, cambios.descripcion ?? this._descripcion, cambios.estado ?? this._estado, cambios.vencimiento !== undefined ? cambios.vencimiento : this._vencimiento, cambios.dificultad ?? this._dificultad, this._id, this._creacion, new Date().toISOString());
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
//# sourceMappingURL=tarea.js.map