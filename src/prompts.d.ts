import { type EstadoTarea, type DificultadTarea } from "./tarea.js";
/**
 * Detiene la ejecución hasta que el usuario presione Enter.
 */
export declare function pausar(): void;
/**
 * Lee una entrada de texto simple desde la consola.
 *
 * @param mensaje Texto indicador (por defecto "> ").
 * @returns Entrada sin espacios en los extremos.
 */
export declare function pedirTexto(mensaje?: string): string;
/**
 * Lee una entrada conservando los espacios (útil en edición donde " " borra el campo).
 *
 * @param mensaje Texto indicador.
 * @returns Entrada exacta ingresada por el usuario.
 */
export declare function pedirTextoCrudo(mensaje: string): string;
/**
 * Solicita un texto obligatorio hasta que el usuario ingrese un valor no vacío.
 *
 * @param mensaje Texto indicador.
 * @returns Cadena válida no vacía.
 */
export declare function pedirTextoObligatorio(mensaje: string): string;
/**
 * Solicita y valida el estado de una tarea ([P], [E], [T], [C]).
 *
 * @param permitirVacio Si es true, permite presionar Enter para omitir o usar valor por defecto.
 * @returns Estado válido o null si se dejó vacío.
 */
export declare function pedirEstado(permitirVacio?: boolean): EstadoTarea | null;
/**
 * Solicita y valida la dificultad de una tarea (1, 2 o 3).
 *
 * @param permitirVacio Si es true, permite dejar en blanco.
 * @returns Dificultad válida (1, 2 o 3) o null si se dejó vacío.
 */
export declare function pedirDificultad(permitirVacio?: boolean): DificultadTarea | null;
/**
 * Comprueba que una fecha en formato DD/MM/AAAA exista realmente en el calendario.
 *
 * @param fechaStr Cadena a validar.
 * @returns true si es válida, false en caso contrario.
 */
export declare function esFechaValida(fechaStr: string): boolean;
/**
 * Solicita una fecha de vencimiento válida en formato DD/MM/AAAA.
 *
 * @param modoEdicion Si es true, acepta " " (espacio) para borrar la fecha actual.
 * @returns La fecha validada, null (si se borra o deja sin fecha) o undefined (si en edición se mantiene).
 */
export declare function pedirVencimiento(modoEdicion?: boolean): string | null | undefined;
/**
 * Solicita un número de tarea válido de un listado mostrado (1 hasta max) o 0 para volver.
 *
 * @param max Cantidad de elementos en la lista mostrada.
 * @returns El índice basado en 0 de la tarea elegida, o -1 si eligió volver.
 */
export declare function pedirSeleccionLista(max: number): number;
//# sourceMappingURL=prompts.d.ts.map