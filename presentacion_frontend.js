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

/* ====================================================================
 DIAPOSITIVA 11 — flechas que salen del logo hacia cada token.
 Al entrar: cada punto del escudo se enciende, se dibuja su flecha y
 aparece la fila; después la flecha queda "fluyendo".
 ==================================================================== */
(function () {
  const body = document.querySelector(".slide-body.pl");
  if (!body) return;
  const slide = body.closest(".slide");
  const wrap = body.querySelector(".pl-wrap");
  const svg = body.querySelector(".pl-arrows");
  const status = body.querySelector(".pl-status");
  const KEYS = ["sol", "pinos", "fondo"];
  const COLOR = { sol: "#d9a400", pinos: "#1d6313", fondo: "#b8ad8f" };
  const NS = "http://www.w3.org/2000/svg";
  let timers = [];
  let shown = 0;

  function geometry(k) {
    const w = wrap.getBoundingClientRect();
    const pin = body.querySelector(`.pl-pin[data-k="${k}"]`).getBoundingClientRect();
    const row = body.querySelector(`.pl-row[data-k="${k}"]`).getBoundingClientRect();
    const x1 = pin.left + pin.width / 2 - w.left, y1 = pin.top + pin.height / 2 - w.top;
    const x2 = row.left - w.left - 10, y2 = row.top + row.height / 2 - w.top;
    const dx = Math.max(40, (x2 - x1) * 0.55);
    return { x1, y1, x2, y2, d: `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}` };
  }

  function build() {
    svg.innerHTML = "";
    KEYS.forEach((k) => {
      const g = geometry(k);
      const path = document.createElementNS(NS, "path");
      path.setAttribute("d", g.d);
      path.setAttribute("stroke", COLOR[k]);
      path.dataset.k = k;
      const head = document.createElementNS(NS, "polygon");
      head.setAttribute("points", `${g.x2 + 8},${g.y2} ${g.x2 - 4},${g.y2 - 7} ${g.x2 - 4},${g.y2 + 7}`);
      head.setAttribute("fill", COLOR[k]);
      head.dataset.k = k;
      svg.append(path, head);
      const len = path.getTotalLength();
      path.style.strokeDasharray = len;
      path.style.strokeDashoffset = len;
    });
  }

  function show(i, instant) {
    const k = KEYS[i];
    const path = svg.querySelector(`path[data-k="${k}"]`);
    const head = svg.querySelector(`polygon[data-k="${k}"]`);
    body.querySelector(`.pl-pin[data-k="${k}"]`).classList.add("on");
    if (instant) {
      path.style.strokeDashoffset = 0;
      path.classList.add("flow");
      head.classList.add("on");
      body.querySelector(`.pl-row[data-k="${k}"]`).classList.add("on");
      return;
    }
    timers.push(setTimeout(() => {
      path.style.transition = "stroke-dashoffset 0.9s cubic-bezier(.4,0,.2,1)";
      path.style.strokeDashoffset = 0;
    }, 350));
    timers.push(setTimeout(() => {
      head.classList.add("on");
      body.querySelector(`.pl-row[data-k="${k}"]`).classList.add("on");
    }, 1250));
    timers.push(setTimeout(() => path.classList.add("flow"), 1700));
  }

  function reset() {
    timers.forEach(clearTimeout);
    timers = [];
    shown = 0;
    body.querySelectorAll(".pl-pin, .pl-row").forEach((el) => el.classList.remove("on"));
    status && status.classList.remove("on");
    svg.innerHTML = "";
  }

  function play() {
    reset();
    build();
    KEYS.forEach((_, i) => timers.push(setTimeout(() => { show(i); shown = i + 1; }, 100 + i * 1400)));
    timers.push(setTimeout(() => status && status.classList.add("on"), 100 + KEYS.length * 1400 + 300));
  }

  // al cambiar el tamaño, redibuja sin repetir la animación
  window.addEventListener("resize", () => {
    if (!slide.classList.contains("active") || !shown) return;
    build();
    for (let i = 0; i < shown; i++) show(i, true);
  });

  window.ppsPlayGate(slide, play, reset);
})();

/* ====================================================================
   DIAPOSITIVA 6 — tablero Kanban recreado: las tareas avanzan solas
   (En curso → Hecho y Por hacer → En curso) mientras se explica.
   ==================================================================== */
(function () {
  const root = document.getElementById("kb-board");
  if (!root) return;
  const slide = root.closest(".slide");
  const P = { E: ["Elenio García", "#1e88e5"], G: ["Germán Muñoz", "#43a047"], M: ["Matías Giménez", "#c29a1d"] };
  const INIT = {
    todo: [["Filtro de estado en cuotas", "M"], ["Paginación de socios", "M"], ["Índices para reportes", "E"]],
    doing: [["Webhook de MercadoPago", "G"], ["Vista «Mis alquileres» móvil", "M"], ["Tabla de espacios y horarios", "E"]],
    done: [["Tablas de socios y familia", "E"], ["Login y roles con JWT", "G"], ["Home pública con noticias", "M"]],
  };
  const lists = {};
  root.querySelectorAll(".kb-col").forEach((c) => (lists[c.dataset.col] = c.querySelector(".kb-list")));
  const MAX_DONE = 3;
  let timer = null, run = 0;

  const card = ([t, w]) => {
    const el = document.createElement("div");
    el.className = "kb-card";
    el.innerHTML = `<b>${t}</b><span class="kb-who" style="--av:${P[w][1]}"><i>${w}</i>${P[w][0]}</span>`;
    return el;
  };
  let doneCount = 0;
  const total = INIT.todo.length + INIT.doing.length + INIT.done.length;
  function counts() {
    root.querySelectorAll(".kb-col").forEach((c) => {
      const n = c.dataset.col === "done" ? doneCount : c.querySelectorAll(".kb-card").length;
      c.querySelector(".kb-n").textContent = n;
    });
    const pct = Math.round((doneCount / total) * 100);
    root.querySelector(".kb-pct").textContent = pct + "%";
    root.querySelector(".kb-bar").style.width = pct + "%";
  }
  function reset() {
    clearTimeout(timer); run++;
    Object.keys(lists).forEach((k) => lists[k].replaceChildren(...INIT[k].map(card)));
    doneCount = INIT.done.length;
    counts();
  }
  // FLIP: anima cada tarjeta desde su posición vieja a la nueva
  function flip(mutate, mover) {
    const cards = [...root.querySelectorAll(".kb-card")];
    const before = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
    mutate();
    root.querySelectorAll(".kb-card").forEach((c) => {
      const a = before.get(c);
      if (!a) { c.animate([{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: "ease-out" }); return; }
      const b = c.getBoundingClientRect();
      const k = root.getBoundingClientRect().width / root.offsetWidth || 1;
      const dx = (a.left - b.left) / k, dy = (a.top - b.top) / k;
      if (!dx && !dy) return;
      const big = c === mover;
      c.animate([{ transform: `translate(${dx}px, ${dy}px)${big ? " scale(1.03)" : ""}` }, { transform: "none" }],
        { duration: big ? 900 : 600, easing: "cubic-bezier(.2,.8,.2,1)" });
    });
  }
  function step(id) {
    if (id !== run) return;
    const doing = lists.doing.querySelector(".kb-card");
    if (!doing) return;
    doing.classList.add("moving");
    flip(() => {
      lists.done.prepend(doing);
      doneCount++;
      const extra = lists.done.querySelectorAll(".kb-card")[MAX_DONE];
      if (extra) extra.remove();
      const next = lists.todo.querySelector(".kb-card");
      if (next) lists.doing.append(next);
    }, doing);
    counts();
    setTimeout(() => { doing.classList.remove("moving"); doing.classList.add("landed"); }, 900);
    setTimeout(() => doing.classList.remove("landed"), 1700);
    if (lists.doing.querySelector(".kb-card")) timer = setTimeout(() => step(id), 2600);
    else timer = setTimeout(() => restart(id), 4000); // tablero completo: vuelve a empezar
  }
  function restart(id) {
    if (id !== run) return;
    const cols = root.querySelector(".kb-cols");
    cols.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 350, fill: "forwards" }).finished.then(() => {
      if (id !== run) return;
      reset();
      cols.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, fill: "forwards" });
      const nid = run;
      timer = setTimeout(() => step(nid), 1800);
    });
  }
  function play() { reset(); const id = run; timer = setTimeout(() => step(id), 600); }
  reset();
  window.ppsPlayGate(slide, play, reset);
})();

/* ====================================================================
 DIAPOSITIVA — Sistema de diseño con tokens: se cambia un token en
 theme.js y toda la mini interfaz responde junta.
 ==================================================================== */
(function () {
  const body = document.querySelector(".slide-body.tk");
  if (!body) return;
  const slide = body.closest(".slide");
  const ui = body.querySelector(".tk-ui");
  const msg = body.querySelector(".tk-msg");
  const line = (k) => body.querySelector(`.tk-ln[data-k="${k}"]`);
  const STEPS = [
    ["p", "#2A9D8F", "--p", "#2a9d8f", "Cambio <b>primary.main</b>: botones, precios e indicadores cambian juntos."],
    ["p", "#D4AF37", "--p", "#d4af37", "Vuelve el dorado: <b>un solo lugar</b> para toda la app."],
    ["r", "4px", "--r", "4px", "Cambio <b>radius.card</b>: todas las tarjetas se ajustan."],
    ["r", "16px", "--r", "16px", "<b>createTheme(tokens)</b> → cada componente lee el mismo valor."],
  ];
  const INIT = msg.innerHTML;
  let timer = null, i = 0;
  function step() {
    const [k, txt, v, val, m] = STEPS[i++ % STEPS.length];
    body.querySelectorAll(".tk-ln.on").forEach((l) => l.classList.remove("on"));
    const ln = line(k), el = ln.querySelector(".tk-val");
    ln.classList.add("on");
    el.textContent = `"${txt}"`;
    el.classList.remove("flash");
    void el.offsetWidth;
    el.classList.add("flash");
    setTimeout(() => ui.style.setProperty(v, val), 350);
    msg.innerHTML = m;
  }
  function reset() {
    clearInterval(timer);
    clearTimeout(timer);
    timer = null;
    i = 0;
    ui.style.removeProperty("--p");
    ui.style.removeProperty("--r");
    line("p").querySelector(".tk-val").textContent = '"#D4AF37"';
    line("r").querySelector(".tk-val").textContent = '"16px"';
    body.querySelectorAll(".tk-ln.on").forEach((l) => l.classList.remove("on"));
    msg.innerHTML = INIT;
  }
  function play() {
    reset();
    step();
    timer = setInterval(step, 2800);
  }
  window.ppsPlayGate(slide, play, reset);
})();
