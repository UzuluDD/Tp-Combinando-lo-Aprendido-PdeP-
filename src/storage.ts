import * as fs from "node:fs";
import { Tarea, type EstadoTarea, type DificultadTarea } from "./tarea.js";
/** Forma que tienen los datos guardados dentro de tareas.json */
interface TareaJSON {
    id?: string;
    titulo: string;
    descripcion?: string;
    estado?: EstadoTarea;
    vencimiento?: string | null;
    dificultad?: DificultadTarea;
    creacion?: string;
    ultimaedicion?: string | null;
}

/**
 * Clase responsable únicamente de leer y guardar las tareas en el archivo JSON.
 */
export class StorageTareas {
    private readonly rutaArchivo: string;

    /**
     * Crea el gestor de almacenamiento.
     *
     * @param rutaArchivo Nombre o ruta del archivo JSON (por defecto "tareas.json").
     */
    constructor(rutaArchivo: string = "tareas.json") {
        this.rutaArchivo = rutaArchivo;
    }

    /**
     * Lee el archivo JSON y devuelve un arreglo de instancias de Tarea.
     * Si el archivo no existe, lo crea vacío.
     *
     * @returns Arreglo de tareas cargadas.
     */
    cargar(): Tarea[] {
        try {
            if (!fs.existsSync(this.rutaArchivo)) {
                fs.writeFileSync(this.rutaArchivo, "[]", "utf-8");
                return [];
            }

            const contenido = fs.readFileSync(this.rutaArchivo, "utf-8");
            const datosCrudos: TareaJSON[] = JSON.parse(contenido);

            return datosCrudos.map(
                (t) =>
                    new Tarea(
                        t.titulo,
                        t.descripcion ?? "",
                        t.estado ?? "PENDING",
                        t.vencimiento ?? null,
                        t.dificultad ?? 1,
                        t.id, // Si es una tarea vieja sin ID, el constructor le genera un UUID nuevo
                        t.creacion,
                        t.ultimaedicion ?? null
                    )
            );
        } catch (error) {
            console.error("Error al cargar el archivo:", error);
            return [];
        }
    }

    /**
     * Guarda la lista completa de tareas en el archivo JSON.
     *
     * @param tareas Arreglo actual de tareas a persistir.
     */
    guardar(tareas: Tarea[]): void {
        try {
            fs.writeFileSync(this.rutaArchivo, JSON.stringify(tareas, null, 2), "utf-8");
        } catch (error) {
            console.error("Error al guardar el archivo:", error);
        }
    }
}