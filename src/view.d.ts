import { Tarea } from "./tarea.js";
import { type EstadisticasTareas } from "./operaciones.js";
/**
 * Muestra el menú principal de opciones.
 */
export declare function mostrarMenuPrincipal(): void;
/**
 * Muestra el submenú para filtrar tareas por estado.
 */
export declare function mostrarMenuFiltro(): void;
/**
 * Muestra el submenú con los criterios de ordenamiento disponibles.
 */
export declare function mostrarMenuOrden(): void;
/**
 * Imprime un listado numerado de tareas con su estado y dificultad.
 *
 * @param tareas Lista de tareas a mostrar.
 */
export declare function mostrarListaTareas(tareas: readonly Tarea[]): void;
/**
 * Imprime todos los atributos detallados de una tarea, incluyendo su UUID.
 *
 * @param tarea Instancia de Tarea a detallar.
 */
export declare function mostrarDetalleTarea(tarea: Tarea): void;
/**
 * Imprime el reporte de estadísticas (totales y porcentajes).
 *
 * @param stats Objeto con las métricas calculadas.
 */
export declare function mostrarEstadisticas(stats: EstadisticasTareas): void;
//# sourceMappingURL=view.d.ts.map