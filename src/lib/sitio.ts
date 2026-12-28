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

const WHATSAPP = "523325365558";

export const whatsapp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

export const mensajeProyecto =
  "Hola Brandon, vi tu página y quiero platicarte de un proyecto. Mi negocio es de: ";
