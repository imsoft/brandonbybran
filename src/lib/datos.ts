import { redes, servicios } from "@/lib/sitio";

/** Datos estructurados (schema.org): le dicen a buscadores e IA quién es Brandon y qué ofrece. */
const SITIO = "https://brandonbybran.com";
const persona = { "@id": `${SITIO}/#brandon` };
const imsoft = { "@id": "https://imsoft.io/#organizacion" };
const sitio = { "@id": `${SITIO}/#sitio` };

export const base = [
  {
    "@type": "WebSite",
    ...sitio,
    url: `${SITIO}/`,
    name: "brandonbybran",
    alternateName: ["Brandon García", "brandonbybran.com"],
    inLanguage: "es-MX",
    publisher: persona,
  },
  {
    "@type": "Person",
    ...persona,
    name: "Brandon García",
    alternateName: ["Brandon Uriel García Ramos", "brandonbybran"],
    url: `${SITIO}/quien-soy`,
    jobTitle: "Desarrollador de software y fundador de imSoft",
    description: "Hace software para negocios y explica tecnología en español para dueños que no son técnicos.",
    address: { "@type": "PostalAddress", addressLocality: "Guadalajara", addressRegion: "Jalisco", addressCountry: "MX" },
    knowsLanguage: "es",
    knowsAbout: ["Software a la medida", "Páginas web", "Tiendas en línea", "Automatización", "Inteligencia artificial para negocios"],
    worksFor: imsoft,
    sameAs: redes.map((r) => r.href),
  },
  { "@type": "Organization", ...imsoft, name: "imSoft", url: "https://imsoft.io", founder: persona },
];

export const ofertaDeServicios = servicios.map((s) => ({
  "@type": "Service",
  name: s.nombre,
  description: s.detalle,
  provider: imsoft,
  areaServed: { "@type": "Country", name: "México" },
  url: `${SITIO}/trabaja-conmigo#servicios`,
}));

export const perfil = { "@type": "ProfilePage", url: `${SITIO}/quien-soy`, mainEntity: persona, isPartOf: sitio };

export function articulo(a: { id: string; titulo: string; resumen: string; tema: string; fecha: Date; imagen: string }) {
  const url = `${SITIO}/recursos/${a.id}`;
  return [
    {
      "@type": "Article",
      headline: a.titulo,
      description: a.resumen,
      articleSection: a.tema,
      image: new URL(a.imagen, SITIO).href,
      datePublished: a.fecha.toISOString().slice(0, 10),
      inLanguage: "es-MX",
      isAccessibleForFree: true,
      mainEntityOfPage: url,
      author: persona,
      publisher: persona,
      isPartOf: sitio,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Recursos", item: `${SITIO}/recursos` },
        { "@type": "ListItem", position: 2, name: a.titulo, item: url },
      ],
    },
  ];
}
