import * as fs from "node:fs";
import { Tarea } from "./tarea.js";
/**
 * Clase responsable únicamente de leer y guardar las tareas en el archivo JSON.
 */
export class StorageTareas {
    rutaArchivo;
    /**
     * Crea el gestor de almacenamiento.
     *
     * @param rutaArchivo Nombre o ruta del archivo JSON (por defecto "tareas.json").
     */
    constructor(rutaArchivo = "tareas.json") {
        this.rutaArchivo = rutaArchivo;
    }
    /**
     * Lee el archivo JSON y devuelve un arreglo de instancias de Tarea.
     * Si el archivo no existe, lo crea vacío.
     *
     * @returns Arreglo de tareas cargadas.
     */
    cargar() {
        try {
            if (!fs.existsSync(this.rutaArchivo)) {
                fs.writeFileSync(this.rutaArchivo, "[]", "utf-8");
                return [];
            }
            const contenido = fs.readFileSync(this.rutaArchivo, "utf-8");
            const datosCrudos = JSON.parse(contenido);
            return datosCrudos.map((t) => new Tarea(t.titulo, t.descripcion ?? "", t.estado ?? "PENDING", t.vencimiento ?? null, t.dificultad ?? 1, t.id, // Si es una tarea vieja sin ID, el constructor le genera un UUID nuevo
            t.creacion, t.ultimaedicion ?? null));
        }
        catch (error) {
            console.error("Error al cargar el archivo:", error);
            return [];
        }
    }
    /**
     * Guarda la lista completa de tareas en el archivo JSON.
     *
     * @param tareas Arreglo actual de tareas a persistir.
     */
    guardar(tareas) {
        try {
            fs.writeFileSync(this.rutaArchivo, JSON.stringify(tareas, null, 2), "utf-8");
        }
        catch (error) {
            console.error("Error al guardar el archivo:", error);
        }
    }
}
//# sourceMappingURL=storage.js.map