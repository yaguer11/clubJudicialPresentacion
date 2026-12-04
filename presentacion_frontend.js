/* ====================================================================
 DIAPOSITIVAS DE FRONTEND (Matías Giménez) — capturas en una ventana
 con pestañas. Convierte cada .fe-shots (salvo .phones) en un único
 navegador grande: cada captura es una pestaña con su ruta en la barra.
 El nombre de la pestaña sale de data-tab en .fe-shot o del mapa TABS.
 ==================================================================== */
(function () {
  const TABS = {
    "/login": "Socios",
    "/register": "Registro",
    "/admin/login": "Personal",
    "/admin/socios": "Socios",
    "/perfil": "Perfil",
    "/admin/usuarios": "Permisos",
    "/espacios/1/reservar": "Reserva",
    "/espacios": "Catálogo",
    "/mis-alquileres": "Mis reservas",
    "/pagos-alquileres/pending": "Pago pendiente",
    "/admin/alquileres": "Alquileres",
    "/admin/espacios": "Espacios",
    "/pagos-cuotas": "Cuotas",
    "/pagos/success": "Pago aprobado",
    "/admin/pagos": "Cobranzas",
    "/home": "Portada",
    "/noticias/3": "Noticia",
    "/admin/noticias": "Gestión",
    "/admin/auditoria": "Auditoría",
  };
  const HOST = "clubjudicialvm.com.ar";

  function build(box) {
    const shots = [...box.querySelectorAll(".fe-shot")];
    if (!shots.length) return;
    const items = shots.map((s) => {
      const route = (s.querySelector(".fe-shot-url b") || {}).textContent || "";
      return {
        route,
        label: s.dataset.tab || TABS[route] || route,
        media: s.querySelector(".fe-shot-media"),
      };
    });

    const win = document.createElement("div");
    win.className = "fe-tabwin" + (items.length === 1 ? " single" : "");

    const tabs = document.createElement("div");
    tabs.className = "fe-tabs";
    const bar = document.createElement("div");
    bar.className = "fe-shot-bar";
    bar.innerHTML = '<i></i><i></i><i></i><span class="fe-shot-url"></span>';
    const url = bar.querySelector(".fe-shot-url");
    const stage = document.createElement("div");
    stage.className = "fe-tabstage";

    const buttons = items.map((it, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "fe-tab";
      const live = it.media.querySelector(".fe-demo:not([data-static])") ? '<i class="fe-live">interactiva</i>' : "";
      b.innerHTML = `<span>${it.label}</span><em>${it.route}</em>${live}`;
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        select(i);
      });
      tabs.appendChild(b);
      it.media.classList.add("fe-tabpane");
      stage.appendChild(it.media);
      return b;
    });

    function select(i) {
      buttons.forEach((b, j) => b.classList.toggle("on", j === i));
      items.forEach((it, j) => it.media.classList.toggle("on", j === i));
      url.innerHTML = `${HOST}<b>${items[i].route}</b>`;
    }

    win.append(tabs, bar, stage);
    box.replaceChildren(win);
    box.classList.add("is-tabbed");
    box.closest(".fe-module") && box.closest(".fe-module").classList.add("has-tabs");
    select(0);

    // al volver a la diapositiva arranca siempre en la primera pestaña
    const slide = box.closest(".slide");
    if (slide && window.beOnSlideActive) window.beOnSlideActive(slide, () => select(0));
  }

  document.querySelectorAll(".fe-shots:not(.phones)").forEach(build);
})();
