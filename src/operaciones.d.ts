import { Tarea, type EstadoTarea, type DificultadTarea } from "./tarea.js";
export type CriterioOrden = "TITULO" | "VENCIMIENTO" | "CREACION" | "DIFICULTAD";
export interface EstadisticasTareas {
    total: number;
    porEstado: Record<EstadoTarea, {
        cantidad: number;
        porcentaje: number;
    }>;
    porDificultad: Record<DificultadTarea, {
        cantidad: number;
        porcentaje: number;
    }>;
}
/**
 * Agrega una tarea nueva al final sin modificar la lista original.
 *
 * @param tareas Lista actual de tareas.
 * @param nuevaTarea Instancia de Tarea a agregar.
 * @returns Nueva lista con la tarea incluida.
 */
export declare const agregarTarea: (tareas: readonly Tarea[], nuevaTarea: Tarea) => Tarea[];
/**
 * Modifica una tarea buscando por su ID y devuelve una lista nueva.
 *
 * @param tareas Lista actual de tareas.
 * @param id UUID de la tarea a editar.
 * @param cambios Campos a actualizar.
 * @returns Nueva lista con la tarea actualizada.
 */
export declare const editarTarea: (tareas: readonly Tarea[], id: string, cambios: {
    titulo?: string | undefined;
    descripcion?: string | undefined;
    estado?: EstadoTarea | undefined;
    vencimiento?: string | null | undefined;
    dificultad?: DificultadTarea | undefined;
}) => Tarea[];
/**
 * Elimina físicamente (Hard Delete) una tarea según su UUID.
 *
 * @param tareas Lista actual de tareas.
 * @param id UUID de la tarea a eliminar.
 * @returns Nueva lista sin la tarea eliminada.
 */
export declare const eliminarTarea: (tareas: readonly Tarea[], id: string) => Tarea[];
/**
 * Filtra las tareas por estado. Si no se indica estado, devuelve una copia de todas.
 *
 * @param tareas Lista de tareas.
 * @param estado Estado deseado (opcional).
 * @returns Arreglo filtrado.
 */
export declare const filtrarPorEstado: (tareas: readonly Tarea[], estado?: EstadoTarea) => Tarea[];
/**
 * Busca tareas cuyo título contenga el texto ingresado.
 *
 * @param tareas Lista de tareas.
 * @param busqueda Texto a buscar.
 * @returns Arreglo con las coincidencias.
 */
export declare const buscarPorTitulo: (tareas: readonly Tarea[], busqueda: string) => Tarea[];
/**
 * Devuelve una nueva lista ordenada según el criterio elegido sin mutar la original.
 *
 * @param tareas Lista de tareas.
 * @param criterio Criterio ("TITULO" | "VENCIMIENTO" | "CREACION" | "DIFICULTAD").
 * @returns Nuevo arreglo ordenado.
 */
export declare const ordenarTareas: (tareas: readonly Tarea[], criterio: CriterioOrden) => Tarea[];
/**
 * Calcula el total de tareas y la cantidad y porcentaje por cada estado y dificultad.
 *
 * @param tareas Lista de tareas a analizar.
 * @returns Objeto con todas las estadísticas calculadas.
 */
export declare const obtenerEstadisticas: (tareas: readonly Tarea[]) => EstadisticasTareas;
//# sourceMappingURL=operaciones.d.ts.map