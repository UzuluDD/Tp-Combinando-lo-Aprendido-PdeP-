import promptSync from "prompt-sync";
import { type EstadoTarea, type DificultadTarea } from "./tarea.js";

const prompt = promptSync();

/**
 * Detiene la ejecución hasta que el usuario presione Enter.
 */
export function pausar(): void {
    prompt("\nPresiona Enter para continuar...");
}

/**
 * Lee una entrada de texto simple desde la consola.
 *
 * @param mensaje Texto indicador (por defecto "> ").
 * @returns Entrada sin espacios en los extremos.
 */
export function pedirTexto(mensaje: string = "> "): string {
    return prompt(mensaje).trim();
}

/**
 * Lee una entrada conservando los espacios (útil en edición donde " " borra el campo).
 *
 * @param mensaje Texto indicador.
 * @returns Entrada exacta ingresada por el usuario.
 */
export function pedirTextoCrudo(mensaje: string): string {
    return prompt(mensaje);
}

/**
 * Solicita un texto obligatorio hasta que el usuario ingrese un valor no vacío.
 *
 * @param mensaje Texto indicador.
 * @returns Cadena válida no vacía.
 */
export function pedirTextoObligatorio(mensaje: string): string {
    let valor = prompt(mensaje).trim();
    while (valor === "") {
        console.log("¡Error! Este campo es obligatorio.");
        valor = prompt(mensaje).trim();
    }
    return valor;
}

/**
 * Solicita y valida el estado de una tarea ([P], [E], [T], [C]).
 *
 * @param permitirVacio Si es true, permite presionar Enter para omitir o usar valor por defecto.
 * @returns Estado válido o null si se dejó vacío.
 */
export function pedirEstado(permitirVacio: boolean = true): EstadoTarea | null {
    const mapaEstados: Record<string, EstadoTarea> = {
        P: "PENDING",
        E: "IN-PROGRESS",
        T: "FINISHED",
        F: "FINISHED",
        C: "CANCELED",
    };

    while (true) {
        const entrada = prompt("Estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): ")
            .trim()
            .toUpperCase();

        if (entrada === "" && permitirVacio) return null;
        if (mapaEstados[entrada]) return mapaEstados[entrada];

        console.log("¡Error! Opción inválida. Ingresa P, E, T o C.");
    }
}

/**
 * Solicita y valida la dificultad de una tarea (1, 2 o 3).
 *
 * @param permitirVacio Si es true, permite dejar en blanco.
 * @returns Dificultad válida (1, 2 o 3) o null si se dejó vacío.
 */
export function pedirDificultad(permitirVacio: boolean = true): DificultadTarea | null {
    while (true) {
        const entrada = prompt("Dificultad ([1] Fácil / [2] Medio / [3] Difícil): ").trim();

        if (entrada === "" && permitirVacio) return null;
        const num = Number(entrada);
        if (num === 1 || num === 2 || num === 3) return num;

        console.log("¡Error! Ingresa 1, 2 o 3.");
    }
}

/**
 * Comprueba que una fecha en formato DD/MM/AAAA exista realmente en el calendario.
 *
 * @param fechaStr Cadena a validar.
 * @returns true si es válida, false en caso contrario.
 */
export function esFechaValida(fechaStr: string): boolean {
    const partes = fechaStr.split("/");
    if (partes.length !== 3) return false;
    if (partes.some((p) => p.trim() === "")) return false;

    const dia = Number(partes[0]);
    const mes = Number(partes[1]);
    const anio = Number(partes[2]);

    if (isNaN(dia) || isNaN(mes) || isNaN(anio)) return false;
    if (anio < 1000 || anio > 9999) return false;

    const fecha = new Date(anio, mes - 1, dia);
    return (
        fecha.getFullYear() === anio &&
        fecha.getMonth() === mes - 1 &&
        fecha.getDate() === dia
    );
}

/**
 * Solicita una fecha de vencimiento válida en formato DD/MM/AAAA.
 *
 * @param modoEdicion Si es true, acepta " " (espacio) para borrar la fecha actual.
 * @returns La fecha validada, null (si se borra o deja sin fecha) o undefined (si en edición se mantiene).
 */
export function pedirVencimiento(modoEdicion: boolean = false): string | null | undefined {
    const etiqueta = modoEdicion
        ? "Vencimiento (DD/MM/AAAA, espacio para borrar, Enter para mantener): "
        : "Vencimiento (DD/MM/AAAA o Enter para dejar sin vencimiento): ";

    while (true) {
        const entrada = prompt(etiqueta);

        if (entrada === "") {
            return modoEdicion ? undefined : null;
        }
        if (modoEdicion && entrada === " ") {
            return null;
        }
        if (esFechaValida(entrada.trim())) {
            return entrada.trim();
        }

        console.log("¡Error! Fecha inválida o inexistente. Usa el formato DD/MM/AAAA (ej: 25/11/2026).");
    }
}

/**
 * Solicita un número de tarea válido de un listado mostrado (1 hasta max) o 0 para volver.
 *
 * @param max Cantidad de elementos en la lista mostrada.
 * @returns El índice basado en 0 de la tarea elegida, o -1 si eligió volver.
 */
export function pedirSeleccionLista(max: number): number {
    while (true) {
        const entrada = prompt("\nIntroduce el número de la tarea para verla (o 0 para volver): ").trim();
        if (entrada === "0") return -1;

        const num = Number(entrada);
        if (!isNaN(num) && Number.isInteger(num) && num >= 1 && num <= max) {
            return num - 1;
        }

        console.log(`¡Error! Ingresa un número entre 1 y ${max}, o 0 para volver.`);
    }
}