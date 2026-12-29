const raiz = document.documentElement;

const grupos = [
  ".banda > h1, .banda > h2, .banda > .entrada, .fila-titulo",
  ".accesos > a",
  ".tarjetas > a",
  ".videos > a",
  ".oferta > div, .oferta li",
  ".pasos > li",
  ".servicios dl > div",
  ".casos > article",
  ".filas > a",
  ".prosa > *:not(lista-revision, script)",
  ".lista > label",
].join(",");

const pesos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 });

function contar(el: HTMLElement) {
  const fin = Number(el.dataset.cuenta);
  let inicio = 0;
  const paso = (t: number) => {
    inicio ||= t;
    const p = Math.min((t - inicio) / 1100, 1);
    el.textContent = pesos.format(Math.round((fin * (1 - (1 - p) ** 3)) / 100) * 100);
    if (p < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}

if (raiz.classList.contains("anima")) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas
        .filter((e) => e.isIntersecting)
        .forEach(({ target }, i) => {
          const el = target as HTMLElement;
          // Lo que aparece junto entra escalonado.
          el.style.setProperty("--i", String(Math.min(i, 6)));
          el.classList.add("visto");
          const vista = el.matches(".vista") ? el : el.querySelector<HTMLElement>(".vista");
          vista?.classList.add("visto");
          el.querySelectorAll<HTMLElement>("[data-cuenta]").forEach(contar);
          observador.unobserve(el);
        });
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll<HTMLElement>(grupos).forEach((el) => {
    el.dataset.entra = "";
    observador.observe(el);
  });
  document.querySelectorAll(".titular .vista").forEach((el) => observador.observe(el));
  raiz.dataset.listo = "1";
}
