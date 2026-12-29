export const redes = [
  { nombre: "TikTok", href: "https://www.tiktok.com/@brandonbybran" },
  { nombre: "Instagram", href: "https://www.instagram.com/brandonbybran/" },
  { nombre: "YouTube", href: "https://www.youtube.com/@brandonbybran" },
];

export const temas = {
  ia: "Inteligencia artificial",
  software: "Software para tu negocio",
  dinero: "Dinero y datos",
  emprender: "Emprender",
  contratar: "Contratar a un programador",
} as const;

export type Tema = keyof typeof temas;

export const servicios = [
  { icono: "paginas-web", nombre: "Páginas web", detalle: "Que expliquen lo que vendes y lleven a la gente a contactarte." },
  { icono: "tiendas", nombre: "Tiendas en línea", detalle: "Catálogo, pagos y pedidos en un solo lugar." },
  { icono: "sistemas", nombre: "Sistemas a la medida", detalle: "Citas, inventario, cotizaciones o lo que hoy llevas en Excel." },
  { icono: "automatizacion", nombre: "Automatización e IA", detalle: "Para tareas repetidas y para entender los datos que ya tienes." },
];

export const sectores = ["tiendas deportivas", "agencias aduanales", "logística", "clínicas dentales", "constructoras", "plataformas educativas", "gobiernos locales"];

const WHATSAPP = "523325365558";

export const whatsapp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

export const mensajeProyecto =
  "Hola Brandon, vi tu página y quiero platicarte de un proyecto. Mi negocio es de: ";
