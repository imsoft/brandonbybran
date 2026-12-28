export const redes = [
  { nombre: "TikTok", href: "https://www.tiktok.com/@brandonbybran" },
  { nombre: "Instagram", href: "https://www.instagram.com/brandonbybran/" },
  { nombre: "YouTube", href: "https://www.youtube.com/@brandonbybran" },
];

export const temas = {
  ia: { nombre: "Inteligencia artificial", clase: "morado" },
  software: { nombre: "Software para tu negocio", clase: "azul" },
  dinero: { nombre: "Dinero y datos", clase: "verde" },
  emprender: { nombre: "Emprender", clase: "amarillo" },
  contratar: { nombre: "Contratar a un programador", clase: "rojo" },
} as const;

export type Tema = keyof typeof temas;

const WHATSAPP = "523325365558";

export const whatsapp = (mensaje: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;

export const mensajeProyecto =
  "Hola Brandon, vi tu página y quiero platicarte de un proyecto. Mi negocio es de: ";
