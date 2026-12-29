export interface Caso {
  negocio: string;
  icono: string;
  titulo: string;
  antes: string;
  ahora: string;
  enlace: string;
}

const portafolio = "https://www.imsoft.io/es/portfolio";

/** Solo casos reales, ya publicados en el portafolio de imSoft. No agregar resultados que no estén ahí. */
export const casos: Caso[] = [
  {
    negocio: "Steridental",
    icono: "lista",
    titulo: "Sus clientes hacen el pedido solos",
    antes: "Los pedidos llegaban por llamada y mensaje, y ventas los capturaba uno por uno.",
    ahora: "Cada cliente arma su pedido en línea. Hay menos errores de captura y ventas ya no toma pedidos a mano.",
    enlace: `${portafolio}/steridantal-order-generator`,
  },
  {
    negocio: "Star Filters",
    icono: "avances",
    titulo: "De armar reportes en Excel a sacarlos en segundos",
    antes: "Hacían a mano los reportes para sus clientes. Se iban horas cada semana y cada quien los entregaba distinto.",
    ahora: "Una aplicación genera el reporte en segundos y todos salen con el mismo formato.",
    enlace: `${portafolio}/starfilters-report-generator`,
  },
  {
    negocio: "JTP Logistics",
    icono: "sistemas",
    titulo: "Toda la operación en un solo sistema",
    antes: "Rutas, cotizaciones y embarques vivían en llamadas, WhatsApp y hojas de cálculo. Para saber dónde iba una carga había que preguntar.",
    ahora: "Cotizan, siguen cada embarque y llevan clientes y personal en el mismo lugar. Cada área entra a su propio panel.",
    enlace: `${portafolio}/jtp-logistics-inventory`,
  },
  {
    negocio: "URBANS",
    icono: "contratar",
    titulo: "Consultorios que se rentan por hora",
    antes: "Hay médicos y terapeutas que no necesitan un consultorio fijo, y dueños de espacios con horas vacías.",
    ahora: "Se reserva y se paga en línea, sin que dos personas aparten la misma hora. El dueño administra sus espacios desde su panel.",
    enlace: `${portafolio}/urbans`,
  },
];
