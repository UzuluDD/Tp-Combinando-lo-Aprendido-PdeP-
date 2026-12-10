import { Tarea } from "./tarea.js";
/**
 * Clase responsable únicamente de leer y guardar las tareas en el archivo JSON.
 */
export declare class StorageTareas {
    private readonly rutaArchivo;
    /**
     * Crea el gestor de almacenamiento.
     *
     * @param rutaArchivo Nombre o ruta del archivo JSON (por defecto "tareas.json").
     */
    constructor(rutaArchivo?: string);
    /**
     * Lee el archivo JSON y devuelve un arreglo de instancias de Tarea.
     * Si el archivo no existe, lo crea vacío.
     *
     * @returns Arreglo de tareas cargadas.
     */
    cargar(): Tarea[];
    /**
     * Guarda la lista completa de tareas en el archivo JSON.
     *
     * @param tareas Arreglo actual de tareas a persistir.
     */
    guardar(tareas: Tarea[]): void;
}
//# sourceMappingURL=storage.d.ts.map