export interface Caso {
  negocio: string;
  problema: string;
  solucion: string;
  resultado: string;
}

/** Solo casos reales y con permiso del cliente. Vacío = la sección no sale en producción. */
export const casos: Caso[] = [];
