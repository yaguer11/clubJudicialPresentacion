/* ====================================================================
 DEMOS INTERACTIVAS (Matías Giménez)
 Réplicas en código de tres pantallas reales de la app, para mostrar
 su comportamiento en vivo durante la defensa:
   · socios    → /admin/socios        (bandeja + modal "Aprobar socio")
   · permisos  → /admin/usuarios      (matriz de permisos + edición de roles)
   · reserva   → /espacios/:id/reservar (wizard con calendario y turnos)
 TODOS LOS DATOS SON FICTICIOS: no hay datos de producción.
 Cada demo se dibuja en un lienzo de 1400x788 y se escala al contenedor.
 ==================================================================== */
(function () {
  const W = 1400;
  const LOGO = "assets_presentacion/logo.svg";

  /* ---------- íconos (Material) ---------- */
  const P = {
    check: "M9 16.17 4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z",
    close: "M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",
    search: "M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14",
    refresh: "M17.65 6.35A7.96 7.96 0 0 0 12 4a8 8 0 1 0 7.73 10h-2.08A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L13 11h7V4z",
    back: "M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z",
    personAdd: "M15 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m-9-2V7H4v3H1v2h3v3h2v-3h3v-2zm9 4c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4",
    add: "M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6z",
    download: "M5 20h14v-2H5zM19 9h-4V3H9v6H5l7 7z",
    edit: "M3 17.25V21h3.75L17.81 9.94l-3.75-3.75zM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75z",
    del: "M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z",
    shield: "M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11z",
    badge: "M20 7h-5V4c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v3H4c-1.1 0-2 .9-2 2v11c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2M9 12c.83 0 1.5.67 1.5 1.5S9.83 15 9 15s-1.5-.67-1.5-1.5S8.17 12 9 12m3 6H6v-.75c0-1 2-1.5 3-1.5s3 .5 3 1.5zm1-9h-2V4h2zm5 7.5h-4V15h4zm0-3h-4V12h4z",
    list: "M3 13h2v-2H3zm0 4h2v-2H3zm0-8h2V7H3zm4 4h14v-2H7zm0 4h14v-2H7zM7 7v2h14V7z",
    grid: "M4 11h5V5H4zm0 7h5v-6H4zm6 0h5v-6h-5zm6 0h5v-6h-5zm-6-7h5V5h-5zm6-6v6h5V5z",
    okc: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m-2 15-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8z",
    info: "M11 7h2v2h-2zm0 4h2v6h-2zm1-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2m0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8",
    warn: "M1 21h22L12 2zm12-3h-2v-2h2zm0-4h-2v-4h2z",
    cal: "M17 12h-5v5h5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1zm3 18H5V8h14z",
    tag: "M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42M5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7",
    up: "M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z",
    down: "M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z",
    hour: "M6 2v6h.01L6 8.01 10 12l-4 4 .01.01H6V22h12v-5.99h-.01L18 16l-4-4 4-3.99-.01-.01H18V2zm10 14.5V20H8v-3.5l4-4zm-4-5-4-4V4h8v3.5z",
    cam: "M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4M9 2 7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5",
    finger: "M17.81 4.47c-.08 0-.16-.02-.23-.06C15.66 3.42 14 3 12.01 3c-1.98 0-3.86.47-5.57 1.41-.24.13-.54.04-.68-.2a.506.506 0 0 1 .2-.68C7.82 2.52 9.86 2 12.01 2c2.13 0 3.99.47 6.03 1.52.25.13.34.43.21.67a.49.49 0 0 1-.44.28M3.5 9.72a.499.499 0 0 1-.41-.79c.99-1.4 2.25-2.5 3.75-3.27C9.98 4.04 14 4.03 17.15 5.65c1.5.77 2.76 1.86 3.75 3.25a.5.5 0 0 1-.12.7c-.23.16-.54.11-.7-.12a9.4 9.4 0 0 0-3.39-2.94c-2.87-1.47-6.54-1.47-9.4.01-1.36.7-2.5 1.7-3.4 2.96-.08.14-.23.21-.39.21m6.25 12.07a.47.47 0 0 1-.35-.15c-.87-.87-1.34-1.43-2.01-2.64-.69-1.23-1.05-2.73-1.05-4.34 0-2.97 2.54-5.39 5.66-5.39s5.66 2.42 5.66 5.39c0 .28-.22.5-.5.5s-.5-.22-.5-.5c0-2.42-2.09-4.39-4.66-4.39s-4.66 1.97-4.66 4.39c0 1.44.32 2.77.93 3.85.64 1.15 1.08 1.64 1.85 2.42.19.2.19.51 0 .71-.11.1-.24.15-.37.15",
    phone: "M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02z",
    home: "M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z",
    person: "M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4m0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4",
    mail: "M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2m0 4-8 5-8-5V6l8 5 8-5z",
    group: "M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5",
    lock: "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2m-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2m3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1z",
    card: "M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2m0 14H4v-6h16zm0-10H4V6h16z",
    copy: "M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2m0 16H8V7h11z",
    upload: "M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96M14 13v4h-4v-4H7l5-5 5 5z",
    left: "M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z",
    right: "M10 6 8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z",
  };
  const ic = (n, cls = "") => `<svg class="dm-ic ${cls}" viewBox="0 0 24 24"><path d="${P[n]}"/></svg>`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const money = (n) => "$" + Math.round(n).toLocaleString("es-AR");

  /* ---------- lienzo escalado ---------- */
  function mount(host) {
    const app = document.createElement("div");
    app.className = "dm-app";
    host.appendChild(app);
    const fit = () => app.style.setProperty("--s", (host.clientWidth || W * 0.6) / W);
    new ResizeObserver(fit).observe(host);
    fit();
    // que las teclas escritas en la demo no cambien de diapositiva
    host.addEventListener("keydown", (e) => e.stopPropagation());
    host.addEventListener("click", (e) => e.stopPropagation());
    return app;
  }

  function toast(app, text, kind = "") {
    app.querySelectorAll(".dm-toast").forEach((t) => t.remove());
    const t = document.createElement("div");
    t.className = "dm-toast " + kind;
    t.innerHTML = ic(kind ? "warn" : "okc") + esc(text);
    app.appendChild(t);
    setTimeout(() => t.remove(), 2600);
  }

  const adminTop = (active) => `
    <div class="dm-top">
      <div class="dm-brand"><img src="${LOGO}" alt=""><div><b>Club Judicial</b><small>Villa Mercedes</small></div></div>
      <nav class="dm-nav">${["Dashboard", "Socios", "Alquileres", "Espacios", "Cobranzas", "Noticias", "Admins"]
        .map((n) => `<span class="${n === active ? "on" : ""}">${n}</span>`).join("")}</nav>
      <div class="dm-who"><span class="dm-role">${ic("shield")}Super Admin</span><span class="dm-user">admin_demo<i>A</i></span></div>
    </div>`;

  // evita que un re-render dentro del mismo modal/paso repita la animación de entrada
  function still(app, key) {
    app.classList.toggle("still", app._k === key);
    app._k = key;
  }

  const stamp = '<div class="dm-stamp">Demo interactiva · datos ficticios</div>';

  function dialog({ icon = "check", title, sub = "", body, foot, wide = false }) {
    if (wide === true) wide = "wide";
    return `<div class="dm-scrim" data-act="scrim"><div class="dm-dialog ${wide || ""}">
      <div class="dm-dhead"><span class="ico">${ic(icon)}</span><div><h3>${title}</h3>${sub ? `<small>${sub}</small>` : ""}</div>
      <button class="dm-icbtn" data-act="close">${ic("close")}</button></div>
      <div class="dm-dbody">${body}</div><div class="dm-dfoot">${foot}</div></div></div>`;
  }

  /* ====================================================================
     1 · /admin/socios — bandeja de solicitudes y modal "Aprobar socio"
     ==================================================================== */
  const SOLICITUDES = () => [
    {
      id: 1, type: "NEW_MEMBER", name: "Lucía", surname: "Fernández", dni: "38.412.907", cuil: "27-38412907-4", tipo: "ACTIVO",
      fields: [["Email", "lucia.f@ejemplo.com"], ["Teléfono", "2657 40-1122"], ["Domicilio", "Belgrano 1450"], ["Legajo", "J-2231"]],
      family: [{ name: "Tomás Fernández", rel: "Hijo", dni: "52.904.118" }],
    },
    {
      id: 2, type: "DATA_CHANGE", name: "Martín", surname: "Sosa", dni: "29.877.540", cuil: "20-29877540-1", tipo: "ADHERENTE",
      fields: [["Teléfono", "2657 55-6677", "2657 11-2233"], ["Domicilio", "Av. Mitre 1210", "Pringles 450"], ["Nombre", "Martín"], ["DNI", "29.877.540"]],
    },
    {
      id: 3, type: "FAMILY_CHANGE", name: "Carolina", surname: "Ruiz", dni: "33.150.662", cuil: "27-33150662-9", tipo: "ACTIVO",
      fields: [["Alta de familiar", "Valentina Ruiz"], ["Parentesco", "Hija"]],
      family: [{ name: "Valentina Ruiz", rel: "Hija", dni: "54.118.640" }],
    },
  ];
  const TYPE_LABEL = { NEW_MEMBER: ["Nuevo socio", "info"], DATA_CHANGE: ["Cambio de datos", ""], FAMILY_CHANGE: ["Familiar", ""] };

  function demoSocios(host) {
    const app = mount(host);
    const st = { list: SOLICITUDES(), modal: null };

    const card = (r) => `
      <div class="dm-card dm-req" data-id="${r.id}">
        <div class="dm-req-top">
          <div><b>${r.name} ${r.surname}</b><small>DNI ${r.dni} · CUIL ${r.cuil}</small></div>
          <div class="dm-req-tags"><span class="dm-chip ${TYPE_LABEL[r.type][1]}">${TYPE_LABEL[r.type][0]}</span><span class="dm-chip">Tipo: ${r.tipo}</span></div>
        </div>
        <div class="dm-kv">${r.fields.map(([k, v, old]) => `<div class="${old ? "chg" : ""}"><small>${k}</small><span>${v}</span>${old ? `<em>${old}</em>` : ""}</div>`).join("")}</div>
        ${(r.family || []).map((f, i) => `<div class="dm-fam"><div>${f.name}<small>${f.rel} · DNI ${f.dni}</small></div>
          <button class="dm-btn sm" data-act="dni" data-id="${r.id}" data-f="${i}">${ic("badge")}Ver DNI</button></div>`).join("")}
        <div class="dm-req-act">
          <button class="dm-btn strong" data-act="approve" data-id="${r.id}">${ic("check")}Aprobar</button>
          <button class="dm-btn" data-act="reject" data-id="${r.id}">${ic("close")}Rechazar</button>
        </div>
      </div>`;

    function modalHtml() {
      const m = st.modal;
      if (!m) return "";
      const r = st.list.find((x) => x.id === m.id);
      if (m.kind === "dni") {
        const f = r.family[m.f];
        const [n, ...s] = f.name.split(" ");
        return dialog({
          icon: "badge", title: `DNI de ${f.name}`, wide: true,
          body: `<div class="dm-dni"><header>REPÚBLICA ARGENTINA · DOCUMENTO NACIONAL DE IDENTIDAD</header><div class="ph"></div>
            <dl><dt>Apellido</dt><dd>${s.join(" ").toUpperCase()}</dd><dt>Nombre</dt><dd>${n.toUpperCase()}</dd><dt>Documento</dt><dd>${f.dni}</dd><dt>Vínculo declarado</dt><dd>${f.rel.toUpperCase()}</dd></dl></div>
            <div class="dm-alert info">${ic("info")}<div>La foto del DNI se sube en el registro y queda guardada en Railway. Acá se muestra una tarjeta de muestra.</div></div>`,
          foot: `<button class="dm-btn" data-act="close">Cerrar</button>`,
        });
      }
      // modal "Aprobar socio" (réplica de AprobarSocioModal.jsx)
      const existente = m.mode === "existente";
      const n = m.cuotas;
      return dialog({
        icon: "check", title: "Aprobar socio",
        body: `<div><small style="color:var(--t2)">Socio a aprobar</small><h3 style="font-size:21px;margin:2px 0">${r.name} ${r.surname}</h3>
            <small style="color:var(--t2)">DNI: ${r.dni} | CUIL: ${r.cuil}<br>Tipo: ${r.tipo}</small></div>
          <div class="dm-hr"></div>
          <div><b style="display:block;margin-bottom:6px">¿Este socio es nuevo o ya existía antes de la creación del sistema?</b>
            <div class="dm-radio ${!existente ? "on" : ""}" data-act="mode" data-v="nuevo"><i></i><div><b>Socio Nuevo</b><small>Se registró por primera vez en el sistema</small></div></div>
            <div class="dm-radio ${existente ? "on" : ""}" data-act="mode" data-v="existente"><i></i><div><b>Socio Existente</b><small>Ya era socio antes de la implementación del sistema</small></div></div></div>
          ${existente ? `<div class="dm-hr"></div><div><b style="display:block;margin-bottom:8px">Deuda previa al sistema</b>
              <div class="dm-num"><div class="dm-field"><input type="number" min="0" value="${n}" data-in="cuotas" placeholder="0"></div><small>Cantidad de cuotas adeudadas. Si no debe nada, ingrese 0.</small></div></div>
            <div class="dm-alert info">${ic("info")}<div><b>¿Cómo funciona?</b>• El socio se incorporará al sistema con la deuda pendiente.<br>• Este ajuste quedará registrado y será visible para los administradores.<br>• El socio adeudará <span data-out="cuotas">${n || "X"} cuota${n === "1" ? "" : "s"}</span>.</div></div>`
            : `<div class="dm-alert ok">${ic("okc")}<div>El socio será aprobado con fecha de hoy y sin deuda inicial.</div></div>`}
          ${m.err ? `<div class="dm-alert warn">${ic("warn")}<div>${m.err}</div></div>` : ""}`,
        foot: `<button class="dm-btn" data-act="close">Cancelar</button><button class="dm-btn dark" data-act="confirm">${ic("check")}Confirmar Aprobación</button>`,
      });
    }

    function render() {
      const n = st.list.length;
      still(app, st.modal ? st.modal.kind + st.modal.id : "");
      app.innerHTML = `${adminTop("Socios")}
        <div class="dm-page">
          <div class="dm-head"><span class="dm-back">${ic("back")}</span>
            <div><h1>Gestión de socios</h1><p>Consultá información de socios y familiares, y gestioná las solicitudes pendientes.</p></div>
            <button class="dm-btn gold">${ic("personAdd")}Nuevo socio</button></div>
          <div class="dm-card dm-search"><h3>Consulta de socios y familiares <span class="dm-chip ok">Solo administradores autorizados</span></h3>
            <div class="dm-search-row"><div class="dm-field">${ic("search")}<input placeholder="Buscar por nombre, apellido, DNI, CUIL o legajo"></div>
            <button class="dm-btn strong">${ic("search")}Buscar</button><button class="dm-btn">Limpiar</button><button class="dm-btn">${ic("download")}Excel</button></div></div>
          <div class="dm-sub"><h2>Solicitudes pendientes</h2><span class="dm-chip ${n ? "warn" : ""}">${n} pendientes</span>
            <button class="dm-icbtn" data-act="reload" title="Recargar">${ic("refresh")}</button></div>
          <div class="dm-reqs">${n ? st.list.map(card).join("") : `<div class="dm-card dm-empty">${ic("okc")}<b>No hay solicitudes pendientes</b>Todas las altas y cambios fueron revisados.<button class="dm-btn" data-act="reload">${ic("refresh")}Recargar demo</button></div>`}</div>
        </div>${modalHtml()}${stamp}`;
    }

    function resolve(id, msg) {
      const el = app.querySelector(`.dm-req[data-id="${id}"]`);
      st.modal = null;
      app.querySelector(".dm-scrim")?.remove();
      if (el) el.classList.add("leaving");
      setTimeout(() => {
        st.list = st.list.filter((r) => r.id !== id);
        render();
        toast(app, msg);
      }, 280);
    }

    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const act = t.dataset.act;
      if (act === "scrim" && e.target !== t) return;
      const id = Number(t.dataset.id);
      if (act === "close" || act === "scrim") { st.modal = null; return render(); }
      if (act === "reload") { st.list = SOLICITUDES(); return render(); }
      if (act === "dni") { st.modal = { kind: "dni", id, f: Number(t.dataset.f) }; return render(); }
      if (act === "reject") return resolve(id, "Solicitud rechazada correctamente.");
      if (act === "approve") {
        const r = st.list.find((x) => x.id === id);
        if (r.type === "NEW_MEMBER") { st.modal = { kind: "approve", id, mode: "nuevo", cuotas: "" }; return render(); }
        return resolve(id, r.type === "DATA_CHANGE" ? "Cambio de datos aprobado." : "Familiar aprobado y agregado al grupo.");
      }
      if (act === "mode") { st.modal.mode = t.dataset.v; st.modal.err = ""; if (t.dataset.v === "nuevo") st.modal.cuotas = ""; return render(); }
      if (act === "confirm") {
        const m = st.modal;
        if (m.mode === "existente" && (m.cuotas === "" || Number(m.cuotas) < 0)) { m.err = "Ingresá la cantidad de cuotas adeudadas."; return render(); }
        const r = st.list.find((x) => x.id === m.id);
        return resolve(m.id, m.mode === "nuevo" ? `${r.name} ${r.surname} aprobado/a como socio nuevo.` : `${r.name} ${r.surname} aprobado/a con ${m.cuotas} cuota(s) adeudada(s).`);
      }
    });
    app.addEventListener("input", (e) => {
      if (e.target.dataset.in === "cuotas") {
        const v = e.target.value;
        st.modal.cuotas = v;
        const out = app.querySelector('[data-out="cuotas"]');
        if (out) out.textContent = `${v || "X"} cuota${v === "1" ? "" : "s"}`;
      }
    });
    render();
  }

  /* ====================================================================
     2 · /admin/usuarios — matriz de permisos y edición de roles
     ==================================================================== */
  const ROLES = {
    SUPERADMIN: ["Super Admin", "Superadmin", "Acceso total al sistema: alquileres, socios, noticias, planillas y administradores."],
    ADMIN_ALQUILER: ["Admin Alquileres", "Alquileres", "Ve, crea, modifica y cancela reservas de espacios."],
    ADMIN_PLANILLAS: ["Admin Planillas", "Planillas", "Consulta deudas de socios e importa pagos por Excel."],
    ADMIN_USUARIOS: ["Admin Socios", "Socios", "Aprueba o rechaza solicitudes y edita la información de los socios."],
    ADMIN_NOTICIAS: ["Admin Noticias", "Noticias", "Crea, edita y elimina noticias, comunicados y categorías."],
    ADMIN_SOCIOS_CONSULTA: ["Consulta Socios", "Consulta", "Consulta socios y familiares en modo lectura, sin aprobar ni rechazar."],
    TESORERO: ["Tesorero", "Tesorero", "Abre y cierra cajas chicas y aprueba reposiciones. No puede ser encargado a la vez."],
    ENCARGADO: ["Encargado de caja", "Encargado", "Opera la caja chica asignada: registra gastos y pide reposiciones. No puede ser tesorero a la vez."],
  };
  const RK = Object.keys(ROLES);
  const EXCL = { TESORERO: "ENCARGADO", ENCARGADO: "TESORERO" };
  const ADMINS = () => [
    { id: 301, user: "admin_demo", name: "Sofía Medina", roles: ["SUPERADMIN"], on: true },
    { id: 302, user: "secretaria", name: "Paula Ríos", roles: ["ADMIN_USUARIOS", "ADMIN_SOCIOS_CONSULTA"], on: true },
    { id: 303, user: "reservas", name: "Diego Herrera", roles: ["ADMIN_ALQUILER"], on: true },
    { id: 304, user: "cobranzas", name: "Andrea Molina", roles: ["ADMIN_PLANILLAS"], on: true },
    { id: 305, user: "prensa", name: "Julián Paz", roles: ["ADMIN_NOTICIAS"], on: true },
    { id: 306, user: "tesoreria", name: "Ricardo Luna", roles: ["TESORERO"], on: true },
    { id: 307, user: "cantina", name: "Marta Vega", roles: ["ENCARGADO"], on: true },
    { id: 308, user: "porteria", name: null, roles: ["ADMIN_SOCIOS_CONSULTA"], on: false },
  ];

  function demoPermisos(host) {
    const app = mount(host);
    const st = { list: ADMINS(), view: "matrix", role: "ALL", q: "", modal: null, flash: null };

    function rows() {
      const q = st.q.trim().toLowerCase();
      const vis = st.list.filter((a) => (st.role === "ALL" || a.roles.includes(st.role)) && (!q || `${a.user} ${a.name || ""}`.toLowerCase().includes(q)));
      if (!vis.length) return `<tr><td colspan="${st.view === "matrix" ? RK.length + 3 : 4}" style="padding:40px;color:var(--t2);text-align:center">Ningún administrador coincide con el filtro.</td></tr>`;
      return vis.map((a) => `<tr class="${a.on ? "" : "off"} ${st.flash === a.id ? "flash" : ""}">
        <td><div class="dm-adm"><i>${a.user[0].toUpperCase()}</i><div><b>${a.user}</b><small>${a.name || "Sin datos personales"}</small><small>ID #${a.id}</small></div></div></td>
        ${st.view === "matrix"
          ? RK.map((k) => `<td><button class="dm-cell ${a.roles.includes(k) ? "yes" : ""}" data-act="edit" data-id="${a.id}" title="${ROLES[k][0]}">${a.roles.includes(k) ? ic("okc") : "—"}</button></td>`).join("")
          : `<td style="text-align:left"><div class="dm-tags">${a.roles.map((k) => `<span class="dm-chip">${ROLES[k][1]}</span>`).join("") || '<span class="dm-chip muted">Sin roles</span>'}</div></td>`}
        <td><span class="dm-chip ${a.on ? "ok" : "muted"}">${a.on ? "Activo" : "Inactivo"}</span></td>
        <td><div class="dm-acts"><button class="dm-icbtn" data-act="edit" data-id="${a.id}" title="Editar">${ic("edit")}</button><button class="dm-icbtn" data-act="del" data-id="${a.id}" title="Eliminar">${ic("del")}</button></div></td>
      </tr>`).join("");
    }

    function modalHtml() {
      const m = st.modal;
      if (!m) return "";
      const a = st.list.find((x) => x.id === m.id);
      if (m.kind === "del") {
        return dialog({
          icon: "del", title: "Eliminar Cuenta de Administrador",
          body: `<p>¿Eliminar la cuenta <b>@${a.user}</b>? Pierde el acceso al panel de inmediato.</p>`,
          foot: `<button class="dm-btn" data-act="close">Cancelar</button><button class="dm-btn dark" data-act="dodel" data-id="${a.id}" style="background:var(--err);border-color:var(--err)">${ic("del")}Eliminar</button>`,
        });
      }
      const sup = m.roles.includes("SUPERADMIN");
      return dialog({
        icon: "edit", title: "Editar administrador", wide: "xwide", sub: `Acceso, datos personales y permisos de @${a.user}`,
        body: `<span class="dm-sec">Roles y permisos</span>${m.note ? `<div class="dm-alert info">${ic("info")}<div>${m.note}</div></div>` : ""}<div class="dm-roles">${RK.map((k) => {
            const on = m.roles.includes(k), dis = sup && k !== "SUPERADMIN";
            return `<div class="dm-roleopt ${on ? "on" : ""} ${dis ? "dis" : ""}" data-act="role" data-k="${k}"><span class="dm-box">${on ? ic("check") : ""}</span><div><b>${ROLES[k][0]}</b><small>${ROLES[k][2]}</small></div></div>`;
          }).join("")}</div>`,
        foot: `<button class="dm-btn" data-act="close">Cancelar</button><button class="dm-btn gold" data-act="save">${ic("check")}Guardar cambios</button>`,
      });
    }

    function render() {
      const count = (k) => st.list.filter((a) => a.roles.includes(k)).length;
      still(app, st.modal ? st.modal.kind + st.modal.id : "");
      app.innerHTML = `${adminTop("Admins")}
        <div class="dm-page">
          <div class="dm-head"><span class="dm-back">${ic("back")}</span>
            <div><h1>Gestión de administradores <span class="dm-chip">${ic("shield")}Superadmin</span></h1><p>Cuentas de acceso del personal y asignación de permisos por rol.</p></div>
            <button class="dm-btn gold">${ic("add")}Nuevo administrador</button></div>
          <div class="dm-card dm-filters">
            <div class="dm-filters-top"><div class="dm-field">${ic("search")}<input data-in="q" value="${esc(st.q)}" placeholder="Buscar por usuario o nombre"></div>
              <div class="dm-seg">Modo de vista:<div><button class="${st.view === "tags" ? "on" : ""}" data-act="view" data-v="tags">${ic("list")}Vista Etiquetas</button><button class="${st.view === "matrix" ? "on" : ""}" data-act="view" data-v="matrix">${ic("grid")}Matriz de Permisos</button></div></div></div>
            <div class="dm-rolechips">Filtrar por rol:<button class="${st.role === "ALL" ? "on" : ""}" data-act="role-f" data-k="ALL">Todos (${st.list.length})</button>${RK.map((k) => `<button class="${st.role === k ? "on" : ""}" data-act="role-f" data-k="${k}">${ROLES[k][1]} (${count(k)})</button>`).join("")}</div>
          </div>
          <div class="dm-card dm-table"><table><thead><tr><th>Administrador</th>${st.view === "matrix" ? RK.map((k) => `<th>${ROLES[k][1]}</th>`).join("") : '<th style="text-align:left">Roles</th>'}<th>Estado</th><th>Acciones</th></tr></thead>
            <tbody data-rows>${rows()}</tbody></table></div>
        </div>${modalHtml()}${stamp}`;
      st.flash = null;
    }

    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const act = t.dataset.act;
      if (act === "scrim" && e.target !== t) return;
      const id = Number(t.dataset.id);
      if (act === "close" || act === "scrim") { st.modal = null; return render(); }
      if (act === "view") { st.view = t.dataset.v; return render(); }
      if (act === "role-f") { st.role = t.dataset.k; return render(); }
      if (act === "edit") { const a = st.list.find((x) => x.id === id); st.modal = { kind: "edit", id, roles: [...a.roles], note: "" }; return render(); }
      if (act === "del") { st.modal = { kind: "del", id }; return render(); }
      if (act === "dodel") { const a = st.list.find((x) => x.id === id); st.list = st.list.filter((x) => x.id !== id); st.modal = null; render(); return toast(app, `Cuenta @${a.user} eliminada.`); }
      if (act === "role") {
        // misma lógica que handleRoleToggle en AdminUsuariosPage.jsx
        const m = st.modal, k = t.dataset.k;
        if (m.roles.includes("SUPERADMIN") && k !== "SUPERADMIN") return;
        m.note = "";
        if (k === "SUPERADMIN") m.roles = m.roles.includes(k) ? [] : ["SUPERADMIN"];
        else if (m.roles.includes(k)) m.roles = m.roles.filter((r) => r !== k);
        else {
          const ex = EXCL[k];
          if (ex && m.roles.includes(ex)) m.note = `Tesorero y encargado son excluyentes (separación de funciones): se quitó <strong>${ROLES[ex][0]}</strong>.`;
          m.roles = [...m.roles.filter((r) => r !== "SUPERADMIN" && r !== ex), k];
        }
        if (k === "SUPERADMIN" && m.roles.length) m.note = "Super Admin ya incluye todos los permisos: el resto de los roles queda deshabilitado.";
        return render();
      }
      if (act === "save") {
        const m = st.modal, a = st.list.find((x) => x.id === m.id);
        a.roles = RK.filter((k) => m.roles.includes(k));
        st.modal = null; st.flash = a.id;
        render();
        return toast(app, `Permisos de @${a.user} actualizados.`);
      }
    });
    app.addEventListener("input", (e) => {
      if (e.target.dataset.in === "q") { st.q = e.target.value; app.querySelector("[data-rows]").innerHTML = rows(); }
    });
    render();
  }

  /* ====================================================================
     3 · Flujo completo del socio en una sola ventana:
         /espacios → /espacios/:id/reservar → /mis-alquileres (pago de seña)
     ==================================================================== */
  const DOW = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const MES3 = MES.map((m) => m.slice(0, 3));
  const IMG = "assets_presentacion/frontend/";
  const ESPACIOS = [
    { id: 1, n: "ASADOR", img: "demo_asador.jpg", d: "Uso de un asador con sus accesorios (pala, atizador y parrilla).", semana: 12000, finde: 15000 },
    { id: 2, n: "SALON DE FIESTAS", img: "demo_salon.jpg", d: "Comprende el sector cocina y el salón de fiestas. Incluye manteles, sillas, mesas, vajilla completa y limpieza post uso.", semana: 160000, finde: 200000, off: true },
    { id: 3, n: "ESPACIO COMÚN - COCINA", img: "demo_cocina.jpg", d: "Sólo la cocina, para un máximo de 20 comensales, con vajilla. Sin mantelería.", semana: 90000, finde: 110000 },
    { id: 4, n: "FUTBOL - VOLEY - NEWCOM", img: "demo_futbol.jpg", d: "Cancha de césped para fútbol 5 o 7, vóley y newcom.", semana: 45000, finde: 55000 },
  ];
  const SEGURO = 0.1, SENIA = 0.3;
  const TURNOS = [
    { id: 1, n: "Mediodía", d: "11:00", h: "17:00" },
    { id: 2, n: "Noche", d: "21:00", h: "04:00" },
  ];
  const CLUB = { titular: "Club Judicial (cuenta demo)", cvu: "0000000000000000000000", alias: "club.judicial.demo" };
  const dkey = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const fmt = (d) => `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
  const corto = (d) => `${d.getDate()} ${MES3[d.getMonth()]} ${d.getFullYear()}`;
  const ocupado = (d, t) => {
    const x = d.getDate() * 7 + d.getMonth() * 3;
    if (x % 11 === 0) return true;
    return t === 2 ? x % 4 === 0 : x % 9 === 0;
  };
  const lleno = (d) => TURNOS.every((t) => ocupado(d, t.id));
  const finde = (d) => [0, 5, 6].includes(d.getDay());

  function demoFlujo(host) {
    const app = mount(host);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    const max = new Date(hoy);
    max.setMonth(max.getMonth() + 6);
    const previa = () => {
      const f = new Date(hoy);
      f.setDate(f.getDate() + 11);
      return { id: 98, esp: 1, fecha: f, turno: 1, alq: 15000, seguro: 1500, pagado: 4500, estado: "SEÑADO", expira: null, revision: 0 };
    };
    const init = () => ({ view: "catalog", esp: 2, step: 0, fecha: null, turno: null, cal: false, month: new Date(hoy.getFullYear(), hoy.getMonth(), 1), alias: "", confirm: false, rentals: [previa()], pay: null });
    let st = init();
    let timer = null;

    const E = () => ESPACIOS.find((e) => e.id === st.esp);
    const precio = (e, f) => e[finde(f) ? "finde" : "semana"];
    const route = () => (st.view === "catalog" ? "/espacios" : st.view === "reserve" ? `/espacios/${st.esp}/reservar` : "/mis-alquileres");
    function setUrl() {
      const u = host.closest(".fe-tabwin")?.querySelector(".fe-shot-url");
      if (u && host.closest(".fe-tabpane")?.classList.contains("on")) u.innerHTML = `clubjudicialvm.com.ar<b>${route()}</b>`;
    }

    /* ---------- vista: catálogo ---------- */
    const catalog = () => `
      <div class="dm-hero" style="background-image:linear-gradient(90deg,rgba(20,26,20,.78),rgba(20,26,20,.15)),url(${IMG}demo_hero.jpg)">
        <i></i><h1>Nuestros Espacios</h1><p>Descubrí y reservá el lugar perfecto para tu próximo evento en el corazón del Club.</p></div>
      <p class="dm-note2">* Precios mostrados con tarifa de socio.</p>
      <div class="dm-espacios">${ESPACIOS.map((e) => `<div class="dm-card dm-esp">
          <div class="ph" style="background-image:url(${IMG}${e.img})"><span><b>${money(e.semana)}</b><small>Precio socio</small></span></div>
          <div class="tx"><h3>${e.n}</h3><p>${e.d}</p><button class="dm-btn dark" data-act="open" data-v="${e.id}">Reservar</button></div></div>`).join("")}</div>`;

    /* ---------- vista: reserva (wizard) ---------- */
    function calendar() {
      const v = st.month, y = v.getFullYear(), mo = v.getMonth();
      const first = (new Date(y, mo, 1).getDay() + 6) % 7, days = new Date(y, mo + 1, 0).getDate();
      const canPrev = new Date(y, mo, 1) > new Date(hoy.getFullYear(), hoy.getMonth(), 1), canNext = new Date(y, mo + 1, 1) <= max;
      let cells = "";
      for (let i = 0; i < first; i++) cells += "<span></span>";
      for (let d = 1; d <= days; d++) {
        const dt = new Date(y, mo, d), out = dt < hoy || dt > max, full = !out && lleno(dt);
        const cls = [st.fecha && dkey(dt) === dkey(st.fecha) ? "sel" : "", dkey(dt) === dkey(hoy) ? "today" : "", full ? "full" : ""].join(" ");
        cells += `<button class="${cls}" ${out || full ? "disabled" : ""} data-act="day" data-d="${d}">${d}</button>`;
      }
      return `<div class="dm-cal"><header><button class="dm-icbtn" data-act="mon" data-v="-1" ${canPrev ? "" : "disabled"}>${ic("left")}</button>${MES[mo]} ${y}<button class="dm-icbtn" data-act="mon" data-v="1" ${canNext ? "" : "disabled"}>${ic("right")}</button></header>
        <div class="dm-cal-grid">${["L", "M", "M", "J", "V", "S", "D"].map((x) => `<small>${x}</small>`).join("")}${cells}</div>
        <div class="dm-cal-leg"><span><s>14</s> sin turnos libres</span><span>Hasta ${fmt(max)}</span></div></div>`;
    }
    function stepBody(i) {
      const e = E();
      if (i === 0) {
        const fw = st.fecha && finde(st.fecha);
        return `<div class="dm-rates"><header><span>${ic("tag")} Tarifas según el día</span><small>(Precio socio)</small></header>
            <div class="dm-rate ${st.fecha && !fw ? "on" : ""}">De Lunes a Jueves ${e.off ? '<span class="off">20% OFF</span>' : ""}<b>${money(e.semana)}</b></div>
            <div class="dm-rate ${fw ? "on" : ""}">De Viernes a Domingo<b>${money(e.finde)}</b></div></div>
          <div class="dm-datef"><div class="dm-field" data-act="cal"><span class="${st.fecha ? "" : "ph"}">${st.fecha ? `${DOW[st.fecha.getDay()]} ${fmt(st.fecha)}` : "Fecha de reserva *"}</span>${ic("cal")}</div>
            <div class="dm-help">Podés reservar hasta el ${fmt(max)} (máximo 6 meses de anticipación).</div>${st.cal ? calendar() : ""}</div>
          ${st.fecha ? `<div class="dm-slots-box"><b>Seleccioná un horario</b><div class="dm-slots">${TURNOS.map((t) => {
              const busy = ocupado(st.fecha, t.id);
              return `<button class="dm-slot ${st.turno === t.id ? "on" : ""}" data-act="slot" data-v="${t.id}" ${busy ? "disabled" : ""}><b>${t.n}</b><small>${busy ? "Ocupado" : `${t.d} a ${t.h} hs`}</small></button>`;
            }).join("")}</div></div>` : ""}
          <div><button class="dm-btn gold" data-act="next" ${st.fecha && st.turno ? "" : "disabled"}>Continuar</button></div>`;
      }
      if (i === 1) {
        // socio logueado: solo se pide el alias porque el espacio tiene seguro
        return `<div class="dm-alert ok">${ic("okc")}<div>Reservás como <b style="display:inline">socio_demo</b>: tus datos ya están cargados.</div></div>
          <b>Devolución del Seguro</b><div class="dm-note">El seguro se devuelve al finalizar. Ingresá tu alias.</div>
          <div class="dm-in"><label>Alias CBU/CVU o CBU *</label><div class="dm-field"><input data-g="alias" value="${esc(st.alias)}" placeholder="ej: club.judicial.demo"></div></div>
          <div class="dm-row"><button class="dm-btn" data-act="prev">Atrás</button><button class="dm-btn gold" data-act="next">Continuar</button></div>`;
      }
      const t = TURNOS.find((x) => x.id === st.turno), base = precio(e, st.fecha), seg = base * SEGURO;
      return `<div class="dm-sum">
          <div><span>Espacio</span><b>${e.n}</b></div>
          <div><span>Fecha</span><b>${DOW[st.fecha.getDay()]} ${fmt(st.fecha)}</b></div>
          <div><span>Horario</span><b>${t.n} · ${t.d} a ${t.h} hs</b></div>
          <div><span>Alquiler<small>Precio socio</small></span><b>${money(base)}</b></div>
          <div><span>Seguro de devolución:</span><b class="gold">${money(seg)}</b></div><hr>
          <div class="tot"><b>Total a pagar</b><strong>${money(base + seg)}</strong></div></div>
        <div class="dm-row"><button class="dm-btn" data-act="prev">Atrás</button><button class="dm-btn gold" data-act="confirm">Confirmar</button></div>`;
    }
    function reserve() {
      const e = E(), t = TURNOS.find((x) => x.id === st.turno);
      const steps = ["Fecha y Horario", "Tus Datos", "Confirmación"].map((label, i) => {
        const cls = i === st.step ? "on" : i < st.step ? "done" : "";
        const res = i < st.step && i === 0 ? `<em>${fmt(st.fecha)} · ${t.n}</em>` : "";
        return `<div class="dm-step ${cls}"><header><i>${i < st.step ? ic("check") : i + 1}</i>${label}${res}</header>${i === st.step ? `<div class="dm-step-body">${stepBody(i)}</div>` : ""}</div>`;
      }).join("");
      return `<div class="dm-rsv"><div><img class="dm-photo" src="${IMG}${e.img}" alt="${e.n}"><h1>${e.n}</h1>
          <div class="dm-badges"><span class="dm-chip">Precio socio</span>${e.off ? `<span class="dm-chip">${ic("tag")}20% OFF de Lun a Jue</span>` : ""}</div>
          <p class="desc">${e.d}</p></div>
        <div class="dm-card dm-wiz"><h3>Tu Reserva</h3>${steps}</div></div>`;
    }

    /* ---------- vista: mis reservas ---------- */
    const saldo = (r) => r.alq + r.seguro - r.pagado;
    function rentalCard(r) {
      const e = ESPACIOS.find((x) => x.id === r.esp), t = TURNOS.find((x) => x.id === r.turno);
      const dias = (r.fecha - hoy) / 864e5;
      const chip = r.estado === "PENDIENTE" ? '<span class="dm-st pend">PENDIENTE</span>' : '<span class="dm-st sen">SEÑADO</span>';
      return `<div class="dm-card dm-rent ${r.nuevo ? "nuevo" : ""}" data-r="${r.id}">
        <div class="ph" style="background-image:url(${IMG}${e.img})"><em>#${r.id}</em></div>
        <div class="tx"><header><b>${e.n}</b>${chip}</header>
          <div class="meta"><span>${ic("cal")}${corto(r.fecha)}</span><span>${ic("hour")}${t.d} a ${t.h} hs</span></div>
          <div class="money"><div><small>Monto pendiente</small><b class="org">${money(saldo(r))}</b></div><div><small>Total</small><b>${money(r.alq + r.seguro)}</b></div></div>
          ${r.expira ? `<div class="dm-exp"><b data-exp="${r.id}">EXPIRA EN: --</b><small>Pagar antes: ${new Date(r.expira).toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" })} hs</small></div>` : ""}
          <div class="acts">${r.revision ? `<div class="dm-rev ${r.revNew ? "nuevo" : ""}"><small>Pago en revisión:</small><b>${money(r.revision)}</b></div>` : `<button class="dm-btn gold" data-act="pagar" data-v="${r.id}">${ic("card")}Pagar</button>`}
            <button class="dm-btn redline" data-act="nope">Cancelar</button></div>
          <button class="dm-btn ${dias > 10 ? "" : "muted"}" data-act="nope">${dias > 10 ? "Cambiar fecha y horario" : "Cambio de fecha (solo con +10 días)"}</button>
        </div></div>`;
    }
    const mis = () => `<h1 class="dm-ptitle" style="font-size:40px">Mis reservas</h1><p class="dm-psub">Gestioná tus alquileres y estados de pago.</p>
      <div class="dm-sec2"><span>${ic("cal")}</span>Próximas Reservas</div>
      <div class="dm-rents">${[...st.rentals].sort((a, b) => b.id - a.id).map(rentalCard).join("")}</div>`;

    function payDialog() {
      const p = st.pay;
      if (!p) return "";
      const r = st.rentals.find((x) => x.id === p.id), senia = Math.round(r.alq * SENIA), total = saldo(r);
      const primer = r.pagado === 0;
      return dialog({
        icon: "card", title: "Realizar Pago por Transferencia", sub: `Realizá la transferencia y cargá el comprobante para la reserva #${r.id}`,
        body: `<div class="dm-paysum"><div><strong>Total Reserva:</strong> ${money(r.alq + r.seguro)}</div><div><strong>Saldo Pendiente:</strong> ${money(total)}</div><div><strong>Seguro (reembolsable):</strong> ${money(r.seguro)}</div></div>
          ${primer ? `<div><small class="dm-lbl">¿Cuánto querés abonar?</small><div class="dm-amt">
              <button class="${p.mode === "senia" ? "on" : ""}" data-act="mode" data-v="senia">Solo la seña<b>${money(senia)}</b></button>
              <button class="${p.mode === "total" ? "on ok" : "ok"}" data-act="mode" data-v="total">Pagar el total<b>${money(total)}</b></button></div></div>` : ""}
          <div class="dm-bank"><b>Datos de Cuenta del Club</b>
            ${[["Titular", CLUB.titular], ["CBU/CVU", CLUB.cvu], ["Alias", CLUB.alias]].map(([k, v]) => `<div><span><strong>${k}:</strong> ${v}</span><button class="dm-icbtn" data-act="copy" data-v="${k}" title="Copiar">${ic("copy")}</button></div>`).join("")}
            <small><strong>Importante:</strong> ${primer ? `podés abonar la seña mínima (${money(senia)}) o el total (${money(total)}).` : `el monto a transferir es el saldo pendiente (${money(total)}).`}</small></div>
          <div><b style="display:block;margin-bottom:8px;font-size:14px">Subí la foto del comprobante *</b>
            <div class="dm-upl"><button class="dm-btn sm" data-act="upload" ${p.uploading ? "disabled" : ""}>${ic("upload")}${p.uploading ? "Subiendo..." : "Subir Recibo"}</button>
            ${p.file ? `<span>${ic("okc")}comprobante_transferencia.jpg (Listo)</span>` : ""}</div></div>`,
        foot: `<button class="dm-btn" data-act="close">Cancelar</button><button class="dm-btn gold" data-act="notify" ${p.file && !p.sending ? "" : "disabled"}>${p.sending ? "Registrando..." : "Notificar Pago"}</button>`,
      });
    }

    function confirmModal() {
      if (!st.confirm) return "";
      const t = TURNOS.find((x) => x.id === st.turno);
      return dialog({
        icon: "warn", title: "Antes de confirmar tu reserva",
        body: `<div class="dm-warnbox"><b>⚠️ IMPORTANTE - HORARIO DE INGRESO Y EGRESO:</b><strong>${t.d} a ${t.h} hs</strong></div>
          <p style="color:var(--t2)">Tenés 1 hora para abonar al menos la seña. Si no se registra el pago dentro de ese plazo, la reserva se liberará automáticamente.</p>`,
        foot: `<button class="dm-btn" data-act="close">Cancelar</button><button class="dm-btn gold" data-act="book">Confirmar reserva</button>`,
      });
    }

    function render() {
      const pg = app.querySelector(".dm-page"), top = pg && app._view === st.view ? pg.scrollTop : 0;
      still(app, `${st.view}|${st.step}|${st.confirm}|${!!st.pay}`);
      app._view = st.view;
      const nav = `<span class="${st.view === "mis" ? "on" : ""}" data-act="go" data-v="mis">Mis Alquileres</span><span class="red">${ic("list")}Cuotas<em>2</em></span><span class="dark" data-act="go" data-v="catalog">Alquilar</span><span class="av">${avatar(1)}</span>`;
      const body = st.view === "catalog" ? catalog() : st.view === "reserve" ? reserve() : mis();
      app.innerHTML = `<div class="dm-top"><div class="dm-brand" data-act="go" data-v="catalog"><img src="${LOGO}" alt=""><div><b>Club Judicial</b><small>Villa Mercedes</small></div></div><div class="dm-pub">${nav}</div></div>
        <div class="dm-page dm-pub-page dm-v-${st.view}">${body}</div>${confirmModal()}${payDialog()}${stamp}`;
      const np = app.querySelector(".dm-page");
      if (np) np.scrollTop = top;
      setUrl();
      paintClock();
      // las animaciones de "recién creada" / "en revisión" se ven una sola vez
      if (st.view === "mis") st.rentals.forEach((r) => { r.nuevo = false; r.revNew = false; });
    }

    function paintClock() {
      st.rentals.forEach((r) => {
        const el = app.querySelector(`[data-exp="${r.id}"]`);
        if (!el || !r.expira) return;
        const s = Math.max(0, Math.round((r.expira - Date.now()) / 1000));
        el.textContent = `EXPIRA EN: ${Math.floor(s / 60)} MIN ${String(s % 60).padStart(2, "0")} S`;
      });
    }
    function go(view) {
      st.view = view;
      st.cal = false;
      render();
    }

    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) {
        if (st.cal && !e.target.closest(".dm-cal")) { st.cal = false; render(); }
        return;
      }
      const act = t.dataset.act, v = t.dataset.v;
      if (act === "scrim" && e.target !== t) return;
      if (act === "close" || act === "scrim") { st.confirm = false; st.pay = null; return render(); }
      if (act === "go") return go(v);
      if (act === "open") { st.esp = Number(v); st.step = 0; st.fecha = null; st.turno = null; st.alias = ""; return go("reserve"); }
      if (act === "cal") { st.cal = !st.cal; return render(); }
      if (act === "mon") { st.month = new Date(st.month.getFullYear(), st.month.getMonth() + Number(v), 1); return render(); }
      if (act === "day") { st.fecha = new Date(st.month.getFullYear(), st.month.getMonth(), Number(t.dataset.d)); st.turno = null; st.cal = false; return render(); }
      if (act === "slot") { st.turno = Number(v); return render(); }
      if (act === "next") { st.step++; return render(); }
      if (act === "prev") { st.step--; return render(); }
      if (act === "confirm") { st.confirm = true; return render(); }
      if (act === "book") {
        const e = E(), base = precio(e, st.fecha);
        st.confirm = false;
        st.rentals.forEach((r) => (r.nuevo = false));
        st.rentals.push({ id: 112, esp: e.id, fecha: st.fecha, turno: st.turno, alq: base, seguro: base * SEGURO, pagado: 0, estado: "PENDIENTE", expira: Date.now() + 3600e3, revision: 0, nuevo: true });
        render();
        toast(app, "¡Reserva creada! Te llevamos a Mis reservas…");
        clearTimeout(app._nav);
        app._nav = setTimeout(() => go("mis"), 1500); // igual que la app: navigate("/mis-alquileres") a los 1,5 s
        return;
      }
      if (act === "pagar") { st.pay = { id: Number(v), mode: "senia", file: false }; return render(); }
      if (act === "mode") { st.pay.mode = v; return render(); }
      if (act === "copy") return toast(app, `${v} copiado al portapapeles.`);
      if (act === "upload") {
        st.pay.uploading = true;
        render();
        setTimeout(() => { if (!st.pay) return; st.pay.uploading = false; st.pay.file = true; render(); }, 900);
        return;
      }
      if (act === "notify") {
        st.pay.sending = true;
        render();
        setTimeout(() => {
          if (!st.pay) return;
          const r = st.rentals.find((x) => x.id === st.pay.id);
          r.revision = st.pay.mode === "total" || r.pagado > 0 ? saldo(r) : Math.round(r.alq * SENIA);
          r.revNew = true;
          st.pay = null;
          render();
          toast(app, "Pago notificado. El administrador revisará el comprobante.");
        }, 900);
        return;
      }
      if (act === "nope") return toast(app, "En esta demo se muestra el pago de la seña.", "err");
    });
    app.addEventListener("input", (e) => {
      if (e.target.dataset.g === "alias") st.alias = e.target.value;
    });
    clearInterval(timer);
    timer = setInterval(paintClock, 1000);
    render();

    autoplay(host, app, {
      reset() { clearTimeout(app._nav); st = init(); render(); },
      async script(ui) {
        await ui.wait(800);
        await ui.scroll(".dm-page", 150);
        await ui.wait(600);
        await ui.click("[data-act=open][data-v='2']");
        await ui.wait(1000);
        await ui.click("[data-act=cal]");
        await ui.wait(700);
        const pick = () => [...app.querySelectorAll(".dm-cal-grid button[data-d]:not([disabled])")].find((b) => {
          const d = new Date(st.month.getFullYear(), st.month.getMonth(), Number(b.dataset.d));
          return d - hoy >= 4 * 864e5 && d.getDay() >= 1 && d.getDay() <= 4 && TURNOS.every((t) => !ocupado(d, t.id));
        });
        if (!pick()) { await ui.click("[data-act=mon][data-v='1']"); await ui.wait(500); }
        await ui.click(pick());
        await ui.wait(800);
        await ui.click(".dm-slot:not([disabled]) >> last");
        await ui.wait(700);
        await ui.click("[data-act=next]");
        await ui.wait(700);
        await ui.type("[data-g=alias]", "socio.demo.alias");
        await ui.wait(400);
        await ui.click("[data-act=next]");
        await ui.wait(2000);
        await ui.click("[data-act=confirm]");
        await ui.wait(1800);
        await ui.click("[data-act=book]");
        await ui.wait(2600); // navega solo a /mis-alquileres
        await ui.click("[data-act=pagar][data-v='112']");
        await ui.wait(1200);
        await ui.click("[data-act=mode][data-v=senia]");
        await ui.wait(700);
        await ui.click("[data-act=copy][data-v=Alias]");
        await ui.wait(900);
        await ui.click("[data-act=upload]");
        await ui.wait(1500);
        await ui.click("[data-act=notify]");
        await ui.wait(2200);
      },
    });
  }

  /* ---------- reproducción automática con cursor visible ----------
     Mueve un cursor falso, hace clic y escribe letra por letra.
     Arranca al llegar a la diapositiva y se corta si la persona toca la demo. */
  function autoplay(host, app, { reset, script }) {
    const cur = document.createElement("div");
    cur.className = "dm-cursor";
    cur.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 2.5v17.2l4.6-4.4 2.9 6.6 2.6-1.1-2.9-6.5h6.4z"/></svg>';
    const ctl = document.createElement("button");
    ctl.className = "dm-autoctl";
    host.append(cur, ctl);
    let run = 0, playing = false;
    const x = { x: 0, y: 0 };

    const setCtl = () => (ctl.innerHTML = playing ? "■ Detener demo" : "▶ Ver demo automática");
    setCtl();
    const visible = () => host.closest(".fe-tabpane")?.classList.contains("on") ?? true;
    const alive = (id) => {
      if (id === run && !visible()) stop();
      if (id !== run) throw new Error("stop");
    };
    const sleep = (ms, id) => new Promise((r) => setTimeout(r, ms)).then(() => alive(id));
    const find = (sel) => {
      if (typeof sel !== "string") return sel;
      const [css, pos] = sel.split(" >> ");
      const all = app.querySelectorAll(css);
      return pos === "last" ? all[all.length - 1] : all[0];
    };
    async function move(el, id) {
      if (!el) throw new Error("stop");
      // el deck agranda las diapositivas con zoom en pantallas grandes: pasar de px de pantalla a px propios
      const h = host.getBoundingClientRect(), r = el.getBoundingClientRect(), k = h.width / host.offsetWidth || 1;
      const tx = (r.left - h.left) / k + Math.min(r.width / k / 2, 40), ty = (r.top - h.top + r.height / 2) / k;
      const dist = Math.hypot(tx - x.x, ty - x.y);
      const ms = Math.max(350, Math.min(900, dist * 1.6));
      cur.style.transitionDuration = ms + "ms";
      cur.style.transform = `translate(${tx}px, ${ty}px)`;
      x.x = tx; x.y = ty;
      await sleep(ms + 60, id);
    }
    function ui(id) {
      return {
        wait: (ms) => sleep(ms, id),
        async click(sel) {
          const el = find(sel);
          await move(el, id);
          cur.classList.add("press");
          await sleep(140, id);
          cur.classList.remove("press");
          el.click();
        },
        async hover(sel) {
          const el = find(sel);
          await move(el, id);
          app.querySelectorAll(".hov").forEach((e) => e.classList.remove("hov"));
          el.classList.add("hov");
        },
        async scroll(sel, dy) {
          const el = find(sel);
          el.scrollTo({ top: el.scrollTop + dy, behavior: "smooth" });
          await sleep(700, id);
        },
        async type(sel, text) {
          let el = find(sel);
          await move(el, id);
          cur.classList.add("press");
          await sleep(120, id);
          cur.classList.remove("press");
          el.focus({ preventScroll: true });
          // corre el cursor hacia abajo a la derecha para no tapar lo que escribe
          x.x += 70; x.y += 16;
          cur.style.transitionDuration = "300ms";
          cur.style.transform = `translate(${x.x}px, ${x.y}px)`;
          for (const ch of text) {
            el = find(sel);
            el.value += ch;
            el.dispatchEvent(new Event("input", { bubbles: true }));
            await sleep(45 + Math.random() * 70, id);
          }
          el.blur();
        },
      };
    }
    async function start() {
      const id = ++run;
      playing = true;
      setCtl();
      reset();
      x.x = host.offsetWidth * 0.55; x.y = host.offsetHeight * 0.9;
      cur.style.transitionDuration = "0ms";
      cur.style.transform = `translate(${x.x}px, ${x.y}px)`;
      cur.classList.add("on");
      try { await script(ui(id)); } catch (e) { /* cortado */ }
      if (id === run) stop(false);
    }
    function stop(clear = true) {
      run++;
      playing = false;
      cur.classList.remove("on", "press");
      setCtl();
      if (clear) app.querySelectorAll(":focus").forEach((el) => el.blur());
    }
    ctl.addEventListener("click", (e) => { e.stopPropagation(); ctl.blur(); playing ? stop() : start(); });
    // si la persona toca la demo, toma el control
    app.addEventListener("pointerdown", (e) => { if (e.isTrusted && playing) stop(); }, true);

    // arranca pausada: al entrar a la diapositiva vuelve al estado inicial y
    // espera a que se toque "▶ Ver demo automática"
    const slide = host.closest(".slide");
    if (slide && window.beOnSlideActive) {
      window.beOnSlideActive(slide, () => { if (!playing) reset(); }, () => stop());
      if (host.parentElement) new MutationObserver(() => {
        if (!host.parentElement.classList.contains("on") && playing) stop();
      }).observe(host.parentElement, { attributes: true, attributeFilter: ["class"] });
    }
  }

  /* ====================================================================
     4 · /perfil — perfil del socio (scrolleable, con foto inventada)
     ==================================================================== */
  const AVATARES = [
    { bg: "#efe1b4", skin: "#e9b896", neck: "#d9a27f", hair: "#3b2a20", shirt: "#2e3b2e", style: "long" },
    { bg: "#d6e6d8", skin: "#f1c9a8", neck: "#e0b28e", hair: "#8a5a2b", shirt: "#b89630", style: "bun" },
    { bg: "#dbe4ef", skin: "#c99272", neck: "#b67f60", hair: "#1f1a17", shirt: "#476946", style: "long" },
  ];
  function avatar(i) {
    const a = AVATARES[i % AVATARES.length];
    const back = a.style === "long" ? `<path d="M33 62Q31 24 60 24Q89 24 87 62L90 100H30Z" fill="${a.hair}"/>` : "";
    const bun = a.style === "bun" ? `<circle cx="60" cy="25" r="10" fill="${a.hair}"/>` : "";
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="120" fill="${a.bg}"/>${back}${bun}
      <path d="M16 120Q18 88 60 86Q102 88 104 120Z" fill="${a.shirt}"/><path d="M48 88Q60 99 72 88" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="3"/>
      <rect x="51" y="68" width="18" height="20" rx="7" fill="${a.neck}"/>
      <ellipse cx="60" cy="56" rx="20" ry="23" fill="${a.skin}"/>
      <path d="M39 55Q37 30 60 30Q84 30 81 55Q77 41 62 40Q50 42 39 55Z" fill="${a.hair}"/>
      <circle cx="52" cy="58" r="2.3" fill="#2b2b2b"/><circle cx="68" cy="58" r="2.3" fill="#2b2b2b"/>
      <circle cx="48" cy="65" r="3.5" fill="#e8806a" opacity=".25"/><circle cx="72" cy="65" r="3.5" fill="#e8806a" opacity=".25"/>
      <path d="M53 67Q60 72 67 67" fill="none" stroke="#7a3f2c" stroke-width="2" stroke-linecap="round"/></svg>`;
  }
  const PARENTESCOS = ["Hijo/a", "Cónyuge", "Padre/Madre"];
  const PERFIL = () => ({
    nombre: "Florencia", apellido: "Acosta", dni: "34.556.210", cuil: "27-34556210-3", nac: "12/08/1989",
    tel: "2657 48-3321", email: "florencia.acosta@ejemplo.com", dom: "Riobamba 820, Villa Mercedes", legajo: "J-1043",
    fam: [{ n: "Bruno", a: "Acosta", p: 0, d: "55.210.334" }, { n: "Clara", a: "Acosta", p: 0, d: "57.904.118" }],
  });

  function demoPerfil(host) {
    const app = mount(host);
    let st = { d: PERFIL(), foto: 0, open: { personal: true, contacto: false, familia: true, seguridad: false }, pend: null, pendFam: null };
    const scrollTop = () => app.querySelector(".dm-page")?.scrollTop || 0;

    const dr = {};
    const inp = (k, l, v, type = "text") => `<div class="dm-in"><label>${l}</label><div class="dm-field"><input type="${type}" data-k="${k}" value="${esc(k[0] === "f" && k !== "nac" ? v : dr[k] ?? v)}"></div></div>`;
    function section(id, icon, title, sub, body, aside = "") {
      const o = st.open[id];
      return `<div class="dm-card dm-sc ${o ? "open" : ""}"><button class="dm-sc-head" data-act="sec" data-v="${id}">
        <span class="ico">${ic(icon)}</span><span><b>${title}</b><small>${sub}</small></span>${aside}<span class="chev">${ic(o ? "up" : "down")}</span></button>
        ${o ? `<div class="dm-sc-body">${body}</div>` : ""}</div>`;
    }
    const pendBox = (t, rows) => `<div class="dm-pend"><b>${ic("hour")}${t}</b>${rows.map((r) => `<div>${r}</div>`).join("")}</div>`;

    function render() {
      const top = scrollTop();
      const d = st.d;
      still(app, "perfil");
      const chip = '<span class="dm-chip warn">Requiere aprobación</span>';
      app.innerHTML = `<div class="dm-top"><div class="dm-brand"><img src="${LOGO}" alt=""><div><b>Club Judicial</b><small>Villa Mercedes</small></div></div>
          <div class="dm-pub"><span>Mis Alquileres</span><span class="red">${ic("list")}Cuotas<em>2</em></span><span class="dark">Alquilar</span><span class="av">${avatar(st.foto)}</span></div></div>
        <div class="dm-page dm-prof-page">
          <div class="dm-over">Mi cuenta</div><h1 class="dm-ptitle">Mi perfil</h1>
          <p class="dm-psub">Tus datos personales, de contacto, tu grupo familiar y la seguridad de tu cuenta.</p>
          <div class="dm-prof">
            <div class="dm-prof-left">
              <div class="dm-card dm-idcard"><div class="ban"></div>
                <div class="who"><div class="pic">${avatar(st.foto)}<button class="cam" data-act="foto" title="Cambiar foto">${ic("cam")}</button></div>
                  <h3>${esc(d.nombre)} ${esc(d.apellido)}</h3><small>${esc(d.email)}</small>
                  <div class="chips"><span class="dm-chip dark">Socio</span><span class="dm-chip ok">Email verificado</span></div></div>
                <div class="facts">${[["badge", "Legajo", d.legajo], ["finger", "DNI", d.dni], ["phone", "Teléfono", d.tel], ["home", "Domicilio", d.dom]]
                  .map(([i, l, v]) => `<div>${ic(i)}<small>${l}</small><b>${esc(v)}</b></div>`).join("")}</div></div>
              <div class="dm-tip">${ic("info")}<p>Los cambios en <strong>datos personales</strong> y <strong>familiares</strong> los aprueba el club. Al guardarlos se envía una solicitud.</p></div>
            </div>
            <div class="dm-prof-right">
              ${section("personal", "person", "Datos personales", "Nombre, documento y fecha de nacimiento.",
                `<div class="dm-grid2">${inp("nombre", "Nombre *", d.nombre)}${inp("apellido", "Apellido *", d.apellido)}${inp("dni", "DNI *", d.dni)}${inp("cuil", "CUIL *", d.cuil)}${inp("nac", "Fecha de nacimiento *", d.nac)}</div>
                 ${st.pend ? pendBox("Solicitud pendiente de aprobación", st.pend) : ""}
                 <div class="dm-sc-act"><button class="dm-btn gold" data-act="sendP">Enviar solicitud</button></div>`, chip)}
              ${section("contacto", "mail", "Contacto", "Cómo te contactamos. Se actualiza al instante.",
                `<div class="dm-grid2">${inp("tel", "Teléfono *", d.tel)}${inp("email", "Email *", d.email)}<div class="full">${inp("dom", "Domicilio *", d.dom)}</div></div>
                 <div class="dm-sc-act"><button class="dm-btn gold" data-act="sendC">Guardar cambios</button></div>`)}
              ${section("familia", "group", "Grupo familiar", d.fam.length ? `${d.fam.length} familiar${d.fam.length === 1 ? "" : "es"} a cargo.` : "Todavía no cargaste familiares.",
                `${d.fam.map((f, i) => `<div class="dm-fambox"><header><span>Familiar ${i + 1}</span><button class="dm-icbtn danger" data-act="delF" data-i="${i}" title="Quitar familiar">${ic("del")}</button></header>
                    <div class="dm-grid2">${inp(`f${i}n`, "Nombre", f.n)}${inp(`f${i}a`, "Apellido", f.a)}
                    <div class="dm-in"><label>Parentesco</label><div class="dm-field sel"><select data-k="f${i}p">${PARENTESCOS.map((p, j) => `<option value="${j}" ${j === f.p ? "selected" : ""}>${p}</option>`).join("")}</select></div></div>
                    ${inp(`f${i}d`, "DNI", f.d)}</div></div>`).join("")}
                 <button class="dm-btn dashed" data-act="addF">${ic("add")}Agregar familiar</button>
                 ${st.pendFam ? pendBox("Solicitudes familiares pendientes", st.pendFam) : ""}
                 <div class="dm-sc-act"><button class="dm-btn gold" data-act="sendF">Enviar solicitud</button></div>`, chip)}
              ${section("seguridad", "lock", "Seguridad", "Cambiá tu contraseña de acceso.",
                `<div class="dm-grid2"><div class="full">${inp("pw0", "Contraseña actual *", "", "password")}</div>${inp("pw1", "Nueva contraseña", "", "password")}${inp("pw2", "Repetir nueva contraseña", "", "password")}</div>
                 <div class="dm-note" style="margin-top:0">Mínimo 6 caracteres.</div>
                 <div class="dm-sc-act"><button class="dm-btn gold" data-act="sendS">Cambiar contraseña</button></div>`)}
            </div>
          </div>
        </div>${stamp}`;
      const pg = app.querySelector(".dm-page");
      if (pg) pg.scrollTop = top;
    }
    const val = (k) => app.querySelector(`[data-k="${k}"]`)?.value ?? "";
    function readFam() {
      st.d.fam = st.d.fam.map((f, i) => ({ n: val(`f${i}n`), a: val(`f${i}a`), p: Number(val(`f${i}p`)), d: val(`f${i}d`) }));
    }

    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const act = t.dataset.act, d = st.d;
      if (act === "sec") { if (st.open.familia) readFam(); st.open[t.dataset.v] = !st.open[t.dataset.v]; return render(); }
      if (act === "foto") { st.foto = (st.foto + 1) % AVATARES.length; render(); return toast(app, "Foto de perfil actualizada."); }
      if (act === "sendP") {
        const nuevo = { nombre: val("nombre"), apellido: val("apellido"), dni: val("dni"), cuil: val("cuil"), nac: val("nac") };
        const lab = { nombre: "Nombre", apellido: "Apellido", dni: "DNI", cuil: "CUIL", nac: "Nacimiento" };
        const cambios = Object.keys(nuevo).filter((k) => nuevo[k] !== d[k]);
        if (!cambios.length) return toast(app, "No hay cambios para enviar.", "err");
        st.pend = cambios.map((k) => `<span>${lab[k]}:</span> ${esc(nuevo[k])}`);
        render();
        return toast(app, "Solicitud enviada: la revisa secretaría.");
      }
      if (act === "sendC") {
        ["tel", "email", "dom"].forEach((k) => { d[k] = val(k); delete dr[k]; });
        render();
        return toast(app, "Datos de contacto actualizados.");
      }
      if (act === "addF") { readFam(); d.fam.push({ n: "", a: "", p: 0, d: "" }); return render(); }
      if (act === "delF") { readFam(); const f = d.fam.splice(Number(t.dataset.i), 1)[0]; if (f.n) st.pendFam = [...(st.pendFam || []), `<strong>Baja</strong>: ${esc(f.n)} ${esc(f.a)} <span>· ${PARENTESCOS[f.p]}</span>`]; return render(); }
      if (act === "sendF") {
        readFam();
        const nuevos = d.fam.filter((f) => f.n && !PERFIL().fam.some((o) => o.d === f.d));
        st.pendFam = [...(st.pendFam || []).filter((r) => r.includes("Baja")), ...nuevos.map((f) => `<strong>Alta</strong>: ${esc(f.n)} ${esc(f.a)} <span>· ${PARENTESCOS[f.p]}</span>`)];
        if (!st.pendFam.length) { st.pendFam = null; render(); return toast(app, "No hay cambios en el grupo familiar.", "err"); }
        render();
        return toast(app, "Solicitud familiar enviada para aprobación.");
      }
      if (act === "sendS") {
        const a = val("pw0"), b = val("pw1"), c = val("pw2");
        if (!a) return toast(app, "Ingresá tu contraseña actual.", "err");
        if (b.length < 6) return toast(app, "La nueva contraseña debe tener al menos 6 caracteres.", "err");
        if (b !== c) return toast(app, "Las contraseñas no coinciden.", "err");
        ["pw0", "pw1", "pw2"].forEach((k) => delete dr[k]);
        render();
        return toast(app, "Contraseña actualizada.");
      }
    });
    app.addEventListener("input", (e) => {
      const k = e.target.dataset.k;
      if (k && !(k[0] === "f" && k !== "nac")) dr[k] = e.target.value;
    });
    render();
  }

  /* ====================================================================
     5 · /pagos-alquileres/pending — retorno de pago pendiente
     (ícono con contraste: reloj blanco sobre ámbar sólido)
     ==================================================================== */
  function demoPendiente(host) {
    const app = mount(host);
    still(app, "p");
    app.innerHTML = `<div class="dm-top"><div class="dm-brand"><img src="${LOGO}" alt=""><div><b>Club Judicial</b><small>Villa Mercedes</small></div></div>
        <div class="dm-pub"><span>Ingresar</span><span class="line">Registrarse</span><span class="dark">Alquilar</span></div></div>
      <div class="dm-page"><div class="dm-card dm-pendcard">
        <div class="dm-pend-ic">${ic("hour")}</div>
        <h2>Pago Pendiente</h2>
        <p class="lead">Tu pago está siendo procesado. Recibirás una notificación cuando se confirme.</p>
        <div class="dm-alert info">${ic("info")}<div><b>¿Qué significa esto?</b>Algunos medios de pago requieren tiempo adicional para confirmarse. Esto puede ocurrir con:
          <ul><li>Pagos en efectivo (Rapipago, Pago Fácil)</li><li>Transferencias bancarias</li><li>Pagos con débito automático</li></ul></div></div>
        <div class="dm-alert warn">${ic("warn")}<div><b>Importante</b>Recordá que tu reserva tiene un tiempo límite de pago. Si el pago no se confirma antes del vencimiento, la reserva se liberará automáticamente y el dinero será devuelto.</div></div>
        <div class="dm-paybox gold"><small>Monto del Pago</small><b>$330.000,00</b></div>
        <div class="dm-paybox"><small>ID de Pago</small><code>98765432101</code></div>
        <div class="dm-pend-act"><button class="dm-btn goldline" data-act="esp">Ver Espacios</button><button class="dm-btn gold" data-act="mis">Mis Alquileres</button></div>
      </div></div><div class="dm-stamp">Datos ficticios</div>`;
    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      // "Ver Espacios" salta a la pestaña del catálogo en la misma ventana
      const tabs = [...(host.closest(".fe-tabwin")?.querySelectorAll(".fe-tab") || [])];
      const cat = tabs.find((b) => b.textContent.includes("/espacios") && !b.textContent.includes("reservar"));
      if (t.dataset.act === "esp" && cat) return cat.click();
      toast(app, "En la app real lleva a /mis-alquileres.");
    });
  }

  /* ====================================================================
     6 · /register — alta de socio en dos pasos (tipo + condiciones,
     después el formulario y el grupo familiar). Datos ficticios.
     ==================================================================== */
  const TIPOS = [
    { v: "COMUN", l: "Común", d: "Requiere legajo obligatorio." },
    { v: "ADHERENTE", l: "Adherente", d: "No requiere legajo." },
    { v: "VITALICIO", l: "Vitalicio", d: "Requiere legajo obligatorio." },
    { v: "JUBILADO", l: "Jubilado", d: "Requiere legajo obligatorio." },
  ];
  const PARENT = ["CONYUGE", "HIJO", "HIJA", "PADRE", "MADRE"];
  const CAMPOS = [
    ["name", "Nombre"], ["surname", "Apellido"], ["cuil", "CUIL"], ["dni", "DNI"], ["legajo", "Legajo"],
    ["nac", "Fecha de nacimiento"], ["tel", "Teléfono"], ["mail", "Mail"], ["pass", "Contraseña", "password"],
    ["pass2", "Repetir Contraseña", "password"], ["dir", "Dirección"],
  ];

  function demoRegistro(host) {
    const app = mount(host);
    const init = () => ({ step: 1, tipo: "", menu: false, ok: false, v: {}, err: {}, fam: [], sending: false });
    let st = init();
    const formEl = () => app.querySelector(".dm-reg-form");

    const pills = ["Registro online en pocos pasos", "Carga opcional de familiares", "Validación y aprobación por administración"];
    const field = (k, l, type = "text", full = false, fi = null) => {
      const val = fi === null ? st.v[k] : st.fam[fi][k];
      const key = fi === null ? k : `f${fi}.${k}`;
      return `<div class="dm-in ${full ? "full" : ""} ${st.err[key] ? "bad" : ""}"><label>${l}${["legajo"].includes(k) || fi !== null || k === "dir" ? "" : " *"}</label>
        <div class="dm-field"><input type="${type}" data-f="${key}" value="${esc(val || "")}" autocomplete="off"></div>${st.err[key] ? `<small>${st.err[key]}</small>` : ""}</div>`;
    };

    function paso1() {
      const t = TIPOS.find((x) => x.v === st.tipo);
      const can = st.tipo && st.ok;
      return `<h2 class="dm-reg-h">Primero, configurá tu alta</h2><p class="dm-reg-p">Elegí tu tipo de socio y aceptá las condiciones para continuar.</p>
        <div class="dm-reg-box"><div class="dm-reg-bh"><span class="dm-chip">Tipo de socio</span><b>Seleccioná tu tipo de socio</b></div>
          <p class="dm-reg-p">Elegí el tipo de socio para adaptar los campos del registro.</p>
          <div class="dm-reg-sel ${st.menu ? "open" : ""}"><button class="dm-field" data-act="menu"><span class="${t ? "" : "ph"}">${t ? t.l : "Elegí una opción"}</span>${ic(st.menu ? "up" : "down")}</button>
            ${st.menu ? `<div class="dm-reg-menu">${TIPOS.map((o) => `<button data-act="tipo" data-v="${o.v}" class="${o.v === st.tipo ? "on" : ""}"><b>${o.l}</b><small>${o.d}</small></button>`).join("")}</div>` : ""}</div>
          ${t ? `<div class="dm-reg-hint">${ic("info")}${t.d}</div>` : ""}</div>
        <label class="dm-reg-terms"><button class="dm-reg-chk ${st.ok ? "on" : ""}" data-act="ok">${st.ok ? ic("check") : ""}</button>
          <span>Declaro que leí y acepto los <a>términos y condiciones</a>, normas del club, código de ética y condiciones de suspensión/pagos.</span></label>
        <button class="dm-btn dark dm-reg-go" data-act="go" ${can ? "" : "disabled"}>Continuar</button>`;
    }

    function paso2() {
      const t = TIPOS.find((x) => x.v === st.tipo);
      const campos = CAMPOS.filter(([k]) => k !== "legajo" || st.tipo !== "ADHERENTE");
      return `<div class="dm-reg-form">
        <h2 class="dm-reg-h">Completá tu registro</h2><p class="dm-reg-p">Cargá tus datos personales y, si querés, los de tu grupo familiar.</p>
        <div class="dm-reg-box"><div class="dm-reg-bh"><span class="dm-chip dark">Socio ${t.l}</span><b>Datos del socio</b></div>
          <div class="dm-reg-grid">${campos.map(([k, l, ty]) => field(k, l, ty || "text", k === "dir")).join("")}</div></div>
        <div class="dm-reg-box"><div class="dm-reg-bh"><span class="dm-chip">${st.fam.length} cargado${st.fam.length === 1 ? "" : "s"}</span><b>Grupo familiar</b>
            <button class="dm-btn sm goldline" data-act="addfam">${ic("add")}Agregar familiar</button></div>
          ${st.fam.length ? st.fam.map((f, i) => `<div class="dm-reg-fam"><div class="dm-reg-fh"><span class="dm-chip">Familiar ${i + 1}</span>${f.par ? `<span class="dm-chip ok">${f.par}</span>` : ""}${f.foto ? `<span class="dm-chip ok">${ic("okc")}DNI cargado</span>` : ""}</div>
              <div class="dm-reg-grid three">${field("n", "Nombre", "text", false, i)}${field("a", "Apellido", "text", false, i)}${field("d", "DNI", "text", false, i)}</div>
              <div class="dm-reg-par"><small>Parentesco</small>${PARENT.map((p) => `<button data-act="par" data-i="${i}" data-v="${p}" class="${f.par === p ? "on" : ""}">${p}</button>`).join("")}
                <button class="dm-btn sm ${f.foto ? "" : "strong"} dm-reg-up" data-act="foto" data-i="${i}" ${f.subiendo ? "disabled" : ""}>${ic(f.foto ? "okc" : "upload")}${f.subiendo ? "Subiendo..." : f.foto ? "Cambiar foto DNI" : "Subir foto DNI"}</button></div></div>`).join("")
            : `<p class="dm-reg-p" style="margin:0">Sin familiares cargados. Agregá familiares para asociarlos a tu solicitud.</p>`}</div>
        <div class="dm-reg-foot"><button class="dm-btn" data-act="back">Volver</button><button class="dm-btn gold" data-act="send" ${st.sending ? "disabled" : ""}>${st.sending ? "Enviando..." : "Crear cuenta"}</button></div>
      </div>`;
    }

    const paso3 = () => `<div class="dm-reg-done"><span>${ic("okc")}</span><h2 class="dm-reg-h">Registro recibido</h2>
      <p class="dm-reg-p">Te enviaremos un correo a <b>${esc(st.v.mail || "tu mail")}</b> cuando tu solicitud sea aprobada o rechazada. Revisá también la carpeta de spam.</p>
      <div class="dm-pend"><b>${ic("hour")}Pendiente de aprobación por secretaría</b><div>Socio ${TIPOS.find((x) => x.v === st.tipo).l}${st.fam.length ? ` · ${st.fam.length} familiar${st.fam.length > 1 ? "es" : ""} con DNI` : ""}</div></div></div>`;

    function render() {
      const top = formEl()?.scrollTop || 0;
      still(app, `${st.step}`);
      app.innerHTML = `<div class="dm-top dm-reg-top"><div class="dm-brand"><img src="${LOGO}" alt=""><div><b>Club Judicial</b><small>Villa Mercedes</small></div></div></div>
        <div class="dm-reg-page"><div class="dm-reg-card">
          <div class="dm-reg-left"><small>REGISTRO PREMIUM</small><h1>Sumate al Club</h1><p>Acceso a eventos exclusivos, reservas prioritarias y beneficios familiares.</p><hr>
            ${pills.map((t, i) => `<div class="dm-reg-pill ${i + 1 === st.step ? "on" : i + 1 < st.step ? "done" : ""}">${i + 1 < st.step ? ic("check") : `<i>${i + 1}</i>`}${t}</div>`).join("")}</div>
          <div class="dm-reg-right">${st.step === 1 ? paso1() : st.step === 2 ? paso2() : paso3()}</div>
        </div></div>${stamp}`;
      const f = formEl();
      if (f) f.scrollTop = top;
    }

    function validar() {
      const e = {};
      CAMPOS.forEach(([k, l]) => {
        if (k === "dir" || (k === "legajo" && st.tipo === "ADHERENTE")) return;
        if (!String(st.v[k] || "").trim()) e[k] = k === "legajo" ? "El legajo es obligatorio para este tipo de socio." : "Campo obligatorio";
      });
      if (st.v.pass && st.v.pass2 && st.v.pass !== st.v.pass2) e.pass2 = "Las contraseñas no coinciden";
      return e;
    }

    app.addEventListener("input", (e) => {
      const k = e.target.dataset.f;
      if (!k) return;
      if (k.startsWith("f")) { const [i, c] = k.slice(1).split("."); st.fam[i][c] = e.target.value; }
      else st.v[k] = e.target.value;
      if (st.err[k]) { delete st.err[k]; e.target.closest(".dm-in").classList.remove("bad"); e.target.closest(".dm-in").querySelector("small")?.remove(); }
    });
    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) { if (st.menu) { st.menu = false; render(); } return; }
      const act = t.dataset.act, v = t.dataset.v, i = Number(t.dataset.i);
      if (act === "menu") { st.menu = !st.menu; return render(); }
      if (act === "tipo") { st.tipo = v; st.menu = false; return render(); }
      if (act === "ok") { st.ok = !st.ok; return render(); }
      if (act === "go") { st.step = 2; return render(); }
      if (act === "back") { st.step = 1; st.err = {}; return render(); }
      if (act === "addfam") {
        st.fam.push({ n: "", a: "", d: "", par: "", foto: false });
        render();
        const f = formEl(); f.scrollTo({ top: f.scrollHeight, behavior: "smooth" });
        return;
      }
      if (act === "par") { st.fam[i].par = v; return render(); }
      if (act === "foto") {
        st.fam[i].subiendo = true; render();
        setTimeout(() => { if (!st.fam[i]) return; st.fam[i].subiendo = false; st.fam[i].foto = true; render(); }, 900);
        return;
      }
      if (act === "send") {
        st.err = validar();
        if (Object.keys(st.err).length) { render(); return toast(app, "Corregí los errores marcados en el formulario.", "err"); }
        if (st.fam.some((f) => !f.foto)) return toast(app, "Para cargar familiares, tenés que adjuntar la foto del DNI de cada familiar.", "err");
        st.sending = true; render();
        setTimeout(() => { st.sending = false; st.step = 3; render(); }, 1300);
      }
    });
    render();

    autoplay(host, app, {
      reset() { st = init(); render(); },
      async script(ui) {
        // lleva el campo al centro del formulario antes de escribir o hacer clic
        const see = async (sel) => {
          const f = formEl(), el = app.querySelector(sel);
          if (!f || !el) return;
          const y = el.getBoundingClientRect().top - f.getBoundingClientRect().top;
          const s = (parseFloat(getComputedStyle(app).getPropertyValue("--s")) || 1) * (host.getBoundingClientRect().width / host.offsetWidth || 1);
          f.scrollTo({ top: f.scrollTop + (y / s) - f.clientHeight / 2.6, behavior: "smooth" });
          await ui.wait(450);
        };
        const fill = async (k, text) => { await see(`[data-f="${k}"]`); await ui.type(`[data-f="${k}"]`, text); await ui.wait(160); };
        await ui.wait(700);
        await ui.click("[data-act=menu]");
        await ui.wait(700);
        await ui.click("[data-act=tipo][data-v=COMUN]");
        await ui.wait(800);
        await ui.click("[data-act=ok]");
        await ui.wait(600);
        await ui.click("[data-act=go]");
        await ui.wait(900);
        for (const [k, t] of [["name", "Lucía"], ["surname", "Fernández"], ["cuil", "27-38123456-4"], ["dni", "38123456"], ["legajo", "4521"],
          ["nac", "14/03/1994"], ["tel", "2657 41-2233"], ["mail", "lucia.demo@mail.com"], ["pass", "Demo2026!"], ["pass2", "Demo2026!"], ["dir", "Av. Mitre 1234"]]) await fill(k, t);
        await see("[data-act=addfam]");
        await ui.click("[data-act=addfam]");
        await ui.wait(800);
        await fill("f0.n", "Tomás");
        await fill("f0.a", "Fernández");
        await fill("f0.d", "52123456");
        await see("[data-act=par][data-v=HIJO]");
        await ui.click("[data-act=par][data-v=HIJO]");
        await ui.wait(500);
        await ui.click("[data-act=foto]");
        await ui.wait(1500);
        await see("[data-act=send]");
        await ui.click("[data-act=send]");
        await ui.wait(2600);
      },
    });
  }

  /* ====================================================================
     7 · /home, /noticias/:id y /admin/noticias — portal de noticias
     ==================================================================== */
  const NOTAS = [
    {
      id: 3, vol: "ANIVERSARIO", cat: "Eventos", fecha: "28 de noviembre de 2026", corta: "28 nov 2026", estado: "PUBLICADA", dest: true,
      t: "54 años de historia: el club celebró su aniversario con una noche de gala",
      cop: "Socios, familias e invitados compartieron una cena en el salón principal, con música en vivo y un homenaje a los fundadores.",
      img: IMG + "demo_salon.jpg",
    },
    {
      id: 5, vol: "VERANO", cat: "Instalaciones", fecha: "1 de diciembre de 2026", corta: "1 dic 2026", estado: "PUBLICADA",
      t: "Abre la temporada de pileta con nuevos horarios",
      cop: "Desde el 8 de diciembre, la pileta funciona de martes a domingo de 10 a 20 h.",
      img: IMG + "demo_hero.jpg",
    },
    {
      id: 2, vol: "DEPORTES", cat: "Deportes", fecha: "20 de noviembre de 2026", corta: "20 nov 2026", estado: "PUBLICADA",
      t: "Arranca el torneo de fútbol 5 de primavera",
      cop: "Doce equipos ya confirmaron su lugar. Los partidos se juegan los sábados en la cancha principal.",
      img: IMG + "demo_futbol.jpg",
    },
    {
      id: 4, vol: "GASTRONOMÍA", cat: "Gastronomía", fecha: "14 de noviembre de 2026", corta: "14 nov 2026", estado: "BORRADOR",
      t: "Nuevo menú de verano en el quincho",
      cop: "Platos frescos, parrilla los viernes y opciones para chicos durante toda la temporada.",
      img: IMG + "demo_asador.jpg",
    },
    {
      id: 1, vol: "AVANCES TECNOLÓGICOS", cat: "Innovación", fecha: "6 de mayo de 2026", corta: "6 may 2026", estado: "PUBLICADA",
      t: "El Club Judicial se moderniza",
      cop: "El club incorpora un sistema de gestión propio para reservas, cuotas y novedades.",
      img: "",
    },
  ];
  const GALERIA = [
    [IMG + "demo_salon.jpg", "El salón principal, preparado para la cena aniversario."],
    [IMG + "demo_asador.jpg", "El quincho recibió a los invitados con la parrilla encendida."],
    [IMG + "demo_hero.jpg", "La pileta y los quinchos, abiertos durante toda la noche."],
    ["assets_presentacion/quintaclub.webp", "La quinta del club, punto de encuentro de varias generaciones."],
  ];
  const nMedia = (n) => n.img ? `<img src="${n.img}" alt="">` : `<div class="dm-ill"><img src="${LOGO}" alt=""><i></i><i></i><i></i></div>`;
  const initials = (s) => s.split(" ").map((w) => w[0]).slice(0, 2).join("");

  const pubNav = (solid) => `<header class="dm-hm-nav ${solid ? "solid" : ""}">
      <div class="dm-brand"><img src="${LOGO}" alt=""><div><b>Club Judicial</b><small>Villa Mercedes</small></div></div>
      <nav><span data-act="home">Inicio</span><span data-act="vernoticias">Noticias</span><span>Espacios</span></nav>
      <div class="dm-hm-acts"><button class="dm-btn sm ghost">Ingresar</button><button class="dm-btn sm line">Registrarse</button><button class="dm-btn sm gold">Alquilar</button></div>
    </header>`;

  function articleHTML(n, st) {
    const main = NOTAS[0];
    const more = NOTAS.filter((x) => x.id !== n.id && x.estado === "PUBLICADA").slice(0, 3);
    const box = GALERIA[st.lb ?? 0];
    return `<div class="dm-nt">
      <div class="dm-nt-prog"><i></i></div>
      <div class="dm-nt-scroll">${pubNav(true)}
        <div class="dm-nt-wrap">
          <div class="dm-nt-head">
            <button class="dm-nt-back" data-act="home">${ic("back")}Volver a inicio</button>
            <span class="dm-nt-vol">${n.vol}</span>
            <h1>${n.t}</h1>
            <p class="dm-nt-cop">${n.cop}</p>
            <div class="dm-nt-meta"><span class="dm-nt-av">P</span><div><b>Prensa Club Judicial</b><small>${n.fecha} · 3 min de lectura</small></div>
              <span class="dm-chip gold">${n.cat}</span></div>
          </div>
          <figure class="dm-nt-hero">${nMedia(n)}<figcaption>${n === main ? GALERIA[0][1] : n.cop}</figcaption></figure>
          <div class="dm-nt-body">
            <article>
              <p class="drop">Con el salón principal completo, el Club Judicial celebró sus 54 años de vida institucional. La noche reunió a socios, familias e invitados que acompañaron un aniversario pensado, ante todo, para encontrarse.</p>
              <p>Durante la cena se realizó un homenaje a los socios fundadores y se presentó el nuevo sistema de gestión, que permite reservar espacios, pagar cuotas y seguir las novedades del club desde el celular.</p>
              <blockquote>“El club es de quienes lo eligen cada semana: socios que lo cuidan y lo hacen crecer.”<small>Comisión Directiva</small></blockquote>
              <p>La velada cerró con música en vivo en el quincho y un brindis por los próximos años. Las fotos de la noche ya están disponibles en la galería.</p>
              <h3>Galería</h3>
              <div class="dm-nt-gal">${GALERIA.map((g, i) => `<button data-act="lb" data-i="${i}"><img src="${g[0]}" alt=""><span>${ic("search")}</span></button>`).join("")}</div>
              <h3>Video relacionado</h3>
              <div class="dm-nt-video ${st.play ? "on" : ""}" data-act="play"><img src="${IMG}demo_salon.jpg" alt=""><span class="pl">${st.play ? "❚❚" : "▶"}</span>
                <div class="dm-nt-vbar"><b>Resumen de la noche</b><small>1:42</small><i><em></em></i></div></div>
            </article>
            <aside>
              <div class="dm-nt-side"><small>LA NOCHE EN NÚMEROS</small>
                ${[["180", "asistentes"], ["54", "años de historia"], ["3", "generaciones de socios"]].map(([v, l]) => `<div class="dm-nt-num"><b data-count="${v}">0</b><span>${l}</span></div>`).join("")}</div>
              <div class="dm-nt-side"><small>CATEGORÍA</small><div class="dm-nt-tags"><span class="dm-chip gold">${n.cat}</span><span class="dm-chip">Institucional</span><span class="dm-chip">Socios</span></div></div>
            </aside>
          </div>
          <section class="dm-nt-more"><h3>Más noticias</h3><div>${more.map((m) => `<div class="dm-nt-mc">${nMedia(m)}<small>${m.vol}</small><b>${m.t}</b></div>`).join("")}</div></section>
        </div>
      </div>
      ${st.lb != null ? `<div class="dm-lb" data-act="lbclose"><button class="dm-lb-x" data-act="lbclose">${ic("close")}</button>
        <button class="dm-lb-nav l" data-act="lbprev">${ic("left")}</button><figure><img src="${box[0]}" alt=""><figcaption><b>${(st.lb ?? 0) + 1} / ${GALERIA.length}</b>${box[1]}</figcaption></figure>
        <button class="dm-lb-nav r" data-act="lbnext">${ic("right")}</button></div>` : ""}
    </div>`;
  }

  function countUp(root) {
    root.querySelectorAll("[data-count]:not(.done)").forEach((el) => {
      el.classList.add("done");
      const to = Number(el.dataset.count), t0 = performance.now(), ms = 1400;
      const f = (t) => {
        const p = Math.min(1, (t - t0) / ms);
        el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
        if (p < 1 && el.isConnected) requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    });
  }

  // eventos compartidos por la nota (portada y /noticias/:id)
  function wireArticle(app, st, render) {
    app.addEventListener("scroll", (e) => {
      const s = e.target;
      if (!s.classList || !s.classList.contains("dm-nt-scroll")) return;
      const bar = app.querySelector(".dm-nt-prog i");
      if (bar) bar.style.width = (100 * s.scrollTop / Math.max(1, s.scrollHeight - s.clientHeight)) + "%";
      const side = app.querySelector(".dm-nt-body aside");
      if (side && side.offsetTop - s.scrollTop < s.clientHeight * 0.75) countUp(side);
    }, true);
    return (act, t) => {
      if (act === "lb") { st.lb = Number(t.dataset.i); render(); return true; }
      if (act === "lbnext" || act === "lbprev") { st.lb = (st.lb + (act === "lbnext" ? 1 : GALERIA.length - 1)) % GALERIA.length; render(); return true; }
      if (act === "lbclose") { st.lb = null; render(); return true; }
      if (act === "play") { st.play = !st.play; render(); return true; }
      return false;
    };
  }
  const keepScroll = (app, sel, fn) => { const y = app.querySelector(sel)?.scrollTop || 0; fn(); const s = app.querySelector(sel); if (s) s.scrollTop = y; };
  const scrollToEl = (app, sc, el, off = 90) => { const s = app.querySelector(sc), t = app.querySelector(el); s.scrollTo({ top: t.offsetTop - off, behavior: "smooth" }); };

  /* ---------- /home ---------- */
  function demoPortada(host) {
    const app = mount(host);
    const init = () => ({ view: "home", lb: null, play: false });
    let st = init();
    const CUMPLE = [["Laura Pereyra", "Socia Común"], ["Diego Funes", "Socio Adherente"], ["Ana Quiroga", "Socia Común"]];
    const NUEVOS = [["Martina Ochoa", "Común", "2 dic"], ["Federico Lucero", "Adherente", "30 nov"], ["Sofía Gatica", "Común", "27 nov"], ["Julián Torres", "Adherente", "25 nov"]];
    const pub = NOTAS.filter((n) => n.estado === "PUBLICADA");

    const home = () => `<div class="dm-hm"><div class="dm-hm-scroll">${pubNav(false)}
      <section class="dm-hm-hero" style="background-image:url(assets_presentacion/quintaclub.webp)">
        <div class="dm-hm-hc"><small class="dm-hm-kick">VILLA MERCEDES · SAN LUIS</small><h1>Club Judicial</h1><p>Donde los amigos se encuentran</p>
          <div class="dm-hm-cta"><button class="dm-btn gold" data-act="vernoticias">Ver noticias →</button><button class="dm-btn wline">Explorar espacios</button></div>
          <div class="dm-hm-stats"><div><b data-count="200">0</b><small>SOCIOS</small></div><i></i><div><b data-count="54">0</b><small>AÑOS</small></div></div></div>
        <span class="dm-hm-chev">${ic("down")}</span>
      </section>
      <section class="dm-hm-sec dm-hm-social" data-sec>
        <div class="dm-hm-box"><div class="dm-hm-bh"><span class="dm-hm-ico">${ic("cal")}</span><div><small>HOY</small><h3>Cumpleaños del día</h3></div></div>
          ${CUMPLE.map(([n, r], i) => `<div class="dm-hm-person" style="--d:${i * 90}ms"><i class="av a${i}">${initials(n)}</i><div><b>${n}</b><small>${r}</small></div><span>¡Feliz cumple!</span></div>`).join("")}</div>
        <div class="dm-hm-box"><div class="dm-hm-bh"><span class="dm-hm-ico">${ic("group")}</span><div><small>NUEVOS SOCIOS</small><h3>Bienvenidos al club</h3></div></div>
          <div class="dm-hm-new">${NUEVOS.map(([n, t, f], i) => `<div class="dm-hm-nw" style="--d:${i * 90}ms"><i class="av a${i + 1}">${initials(n)}</i><b>${n}</b><small>${t} · ${f}</small></div>`).join("")}</div></div>
      </section>
      <section class="dm-hm-sec dm-hm-news" data-sec>
        <div class="dm-hm-sh"><div><small>NOVEDADES</small><h2>Últimas Noticias</h2></div><button class="dm-btn sm line">Ver más noticias</button></div>
        <div class="dm-hm-grid">${pub.map((n, i) => `<button class="dm-hm-card ${i ? "" : "big"}" data-act="open" data-id="${n.id}" style="--d:${i * 110}ms">
            <div class="dm-hm-img">${nMedia(n)}</div><div class="dm-hm-txt"><small>${n.vol}</small><b>${n.t}</b>${i ? "" : `<p>${n.cop}</p>`}
            <span class="dm-hm-date">${n.corta} · <em>${n.cat}</em></span></div></button>`).join("")}</div>
      </section>
      <footer class="dm-hm-foot"><img src="${LOGO}" alt="">Club Judicial · Villa Mercedes, San Luis</footer>
    </div></div>`;

    const article = () => articleHTML(NOTAS.find((n) => n.id === st.id) || NOTAS[0], st);

    function render() {
      still(app, st.view);
      const sel = st.view === "home" ? ".dm-hm-scroll" : ".dm-nt-scroll";
      keepScroll(app, sel, () => { app.innerHTML = (st.view === "home" ? home() : article()) + stamp; });
      if (st.view === "home") countUp(app.querySelector(".dm-hm-hero"));
      onScroll();
    }
    function onScroll() {
      const s = app.querySelector(".dm-hm-scroll");
      if (!s) return;
      app.querySelector(".dm-hm-nav").classList.toggle("solid", s.scrollTop > 40);
      app.querySelectorAll("[data-sec]").forEach((sec) => sec.offsetTop - s.scrollTop < s.clientHeight * 0.8 && sec.classList.add("in"));
    }
    app.addEventListener("scroll", (e) => e.target.classList?.contains("dm-hm-scroll") && onScroll(), true);
    const art = wireArticle(app, st, render);
    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const act = t.dataset.act;
      if (art(act, t)) return;
      if (act === "vernoticias") {
        if (st.view !== "home") { st.view = "home"; render(); }
        return scrollToEl(app, ".dm-hm-scroll", ".dm-hm-news", 70);
      }
      if (act === "home") { st.view = "home"; st.lb = null; render(); app.querySelector(".dm-hm-scroll").scrollTop = 0; return onScroll(); }
      if (act === "open") { st.view = "nota"; st.id = Number(t.dataset.id); render(); app.querySelector(".dm-nt-scroll").scrollTop = 0; }
    });
    render();

    autoplay(host, app, {
      reset() { st.view = "home"; st.lb = null; st.play = false; app.innerHTML = ""; render(); },
      async script(ui) {
        await ui.wait(1800);
        await ui.click("[data-act=vernoticias].dm-btn");
        await ui.wait(1500);
        await ui.hover(".dm-hm-card:nth-child(2)");
        await ui.wait(700);
        await ui.hover(".dm-hm-card:nth-child(3)");
        await ui.wait(700);
        await ui.hover(".dm-hm-card.big");
        await ui.wait(600);
        await ui.click(".dm-hm-card.big");
        await ui.wait(1500);
        await ui.scroll(".dm-nt-scroll", 380);
        await ui.wait(1200);
        await ui.click(".dm-nt-back");
        await ui.wait(900);
        scrollToEl(app, ".dm-hm-scroll", ".dm-hm-social", 120);
        await ui.wait(3000);
        app.querySelector(".dm-hm-scroll").scrollTo({ top: 0, behavior: "smooth" });
        await ui.wait(800);
      },
    });
  }

  /* ---------- /noticias/:id ---------- */
  function demoNota(host) {
    const app = mount(host);
    const st = { lb: null, play: false, id: 3 };
    const render = () => { still(app, st.lb == null ? "a" : "lb"); keepScroll(app, ".dm-nt-scroll", () => { app.innerHTML = articleHTML(NOTAS[0], st) + stamp; }); };
    const art = wireArticle(app, st, render);
    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (t) art(t.dataset.act, t);
    });
    render();
    const sc = () => app.querySelector(".dm-nt-scroll");
    autoplay(host, app, {
      reset() { st.lb = null; st.play = false; render(); sc().scrollTop = 0; app.querySelector(".dm-nt-prog i").style.width = "0"; },
      async script(ui) {
        await ui.wait(1600);
        for (let i = 0; i < 3; i++) { await ui.scroll(".dm-nt-scroll", 260); await ui.wait(900); }
        scrollToEl(app, ".dm-nt-scroll", ".dm-nt-gal", 200);
        await ui.wait(1100);
        await ui.click(".dm-nt-gal button:nth-child(2)");
        await ui.wait(1300);
        await ui.click(".dm-lb-nav.r");
        await ui.wait(1300);
        await ui.click(".dm-lb-nav.r");
        await ui.wait(1300);
        await ui.click(".dm-lb-x");
        await ui.wait(700);
        await ui.scroll(".dm-nt-scroll", 240);
        await ui.click(".dm-nt-video");
        await ui.wait(2600);
        await ui.scroll(".dm-nt-scroll", 600);
        await ui.wait(1600);
      },
    });
  }

  /* ---------- /admin/noticias ---------- */
  const CATS = ["Eventos", "Deportes", "Instalaciones", "Gastronomía", "Innovación"];
  const ESTADO = { PUBLICADA: ["Publicada", "ok"], PROGRAMADA: ["Programada", "warn"], BORRADOR: ["Borrador", "muted"] };
  function demoNoticias(host) {
    const app = mount(host);
    const init = () => ({ list: NOTAS.map((n) => ({ ...n })), filtro: "TODAS", modal: null, saving: false, flash: null });
    let st = init();
    const blank = () => ({ v: { vol: "", t: "", cop: "", body: "", fecha: "" }, img: "", up: false, estado: "BORRADOR", cat: "", dest: false });

    const card = (n) => `<div class="dm-an-card ${st.flash === n.id ? "flash" : ""}">
        <div class="dm-an-img">${nMedia(n)}${n.dest ? `<span class="dm-an-star">★ Destacada</span>` : ""}</div>
        <div class="dm-an-cb"><div class="dm-an-chips"><span class="dm-chip ${ESTADO[n.estado][1]}">${ESTADO[n.estado][0]}</span><span class="dm-chip">${n.cat}</span></div>
          <small class="dm-an-vol">${n.vol || "&nbsp;"}</small><h4>${esc(n.t)}</h4><p>${esc(n.cop)}</p>
          <div class="dm-an-cf"><span>${ic(n.estado === "PROGRAMADA" ? "hour" : "cal")}${n.corta}</span><button class="dm-btn sm">${ic("edit")}Editar</button><button class="dm-icbtn">${ic("del")}</button></div></div></div>`;

    function modal() {
      const m = st.modal, f = (k, l, ph, area = false) => `<div class="dm-an-f"><label>${l}</label>${area
        ? `<textarea class="dm-an-ta" data-f="${k}" placeholder="${ph}">${esc(m.v[k])}</textarea>`
        : `<div class="dm-field"><input data-f="${k}" value="${esc(m.v[k])}" placeholder="${ph}" autocomplete="off"></div>`}</div>`;
      return `<div class="dm-scrim"><div class="dm-dialog dm-an-dlg">
        <div class="dm-dhead"><span class="ico">${ic("edit")}</span><div><h3>Nueva noticia</h3><small>Se publica en la portada según su estado.</small></div><button class="dm-icbtn" data-act="close">${ic("close")}</button></div>
        <div class="dm-an-body">
          <div class="dm-an-col">${f("vol", "Volanta (opcional)", "Texto breve que aparece sobre el título")}${f("t", "Título", "Título de la noticia")}
            ${f("cop", "Copete (opcional)", "Resumen o bajada de la noticia")}${f("body", "Cuerpo", "Escribí el contenido de la noticia…", true)}
            <div class="dm-an-prev"><small>VISTA PREVIA</small><div class="dm-an-pc"><div class="dm-an-pimg">${m.img ? `<img src="${m.img}" alt="">` : ic("cam")}</div>
              <div><em data-p="vol">${esc(m.v.vol) || "VOLANTA"}</em><b data-p="t">${esc(m.v.t) || "Título de la noticia"}</b><span data-p="cop">${esc(m.v.cop) || "Copete"}</span></div></div></div></div>
          <div class="dm-an-col">
            <div class="dm-an-f"><label>Imagen destacada</label><div class="dm-an-drop ${m.img ? "has" : ""}">${m.img ? `<img src="${m.img}" alt=""><span class="dm-chip ok">${ic("okc")}Guardada en Railway</span>`
              : `${ic("upload")}<small>JPG o PNG · hasta 5 MB</small><button class="dm-btn sm strong" data-act="img" ${m.up ? "disabled" : ""}>${m.up ? "Subiendo..." : "Agregar imagen"}</button>`}${m.up ? '<i class="dm-an-load"></i>' : ""}</div></div>
            <div class="dm-an-f"><label>Estado</label><div class="dm-an-seg">${[["BORRADOR", "Borrador"], ["PUBLICADA", "Publicado"], ["PROGRAMADA", "Programado"]].map(([k, l]) => `<button data-act="estado" data-v="${k}" class="${m.estado === k ? "on" : ""}">${l}</button>`).join("")}</div></div>
            ${m.estado === "PROGRAMADA" ? `<div class="dm-an-f dm-an-pop"><label>Fecha de publicación</label><div class="dm-field">${ic("cal")}<input data-f="fecha" value="${esc(m.v.fecha)}" placeholder="dd/mm/aaaa hh:mm" autocomplete="off"></div></div>` : ""}
            <div class="dm-an-f"><label>Categoría</label><div class="dm-an-cats">${CATS.map((c) => `<button data-act="cat" data-v="${c}" class="${m.cat === c ? "on" : ""}">${c}</button>`).join("")}</div></div>
            <button class="dm-an-sw ${m.dest ? "on" : ""}" data-act="dest"><i></i><span><b>Destacada</b><small>Aparece primera en la portada</small></span></button>
          </div>
        </div>
        <div class="dm-dfoot"><button class="dm-btn" data-act="close">Cancelar</button><button class="dm-btn gold" data-act="save" ${st.saving ? "disabled" : ""}>${st.saving ? "Guardando..." : "Crear"}</button></div>
      </div></div>`;
    }

    function render() {
      still(app, st.modal ? "m" : "l");
      const n = (k) => st.list.filter((x) => k === "TODAS" || x.estado === k).length;
      const list = st.list.filter((x) => st.filtro === "TODAS" || x.estado === st.filtro);
      keepScroll(app, ".dm-an-grid", () => {
        app.innerHTML = `${adminTop("Noticias")}<div class="dm-an">
          <div class="dm-an-head"><div><h2>Gestión de noticias</h2><p>Creá, editá y publicá noticias para el club.</p></div>
            <div class="dm-an-hb"><button class="dm-btn">${ic("tag")}Gestionar categorías</button><button class="dm-btn gold" data-act="new">${ic("add")}Nueva noticia</button></div></div>
          <div class="dm-an-tabs">${[["TODAS", "Todas"], ["PUBLICADA", "Publicadas"], ["PROGRAMADA", "Programadas"], ["BORRADOR", "Borradores"]].map(([k, l]) => `<button data-act="filtro" data-v="${k}" class="${st.filtro === k ? "on" : ""}">${l}<i>${n(k)}</i></button>`).join("")}</div>
          <div class="dm-an-grid">${list.map(card).join("") || `<p class="dm-an-empty">No hay noticias en este estado.</p>`}</div>
        </div>${st.modal ? modal() : ""}${stamp}`;
      });
    }

    app.addEventListener("input", (e) => {
      const k = e.target.dataset.f;
      if (!k || !st.modal) return;
      st.modal.v[k] = e.target.value;
      const p = app.querySelector(`[data-p="${k}"]`);
      if (p) p.textContent = e.target.value || { vol: "VOLANTA", t: "Título de la noticia", cop: "Copete" }[k];
    });
    app.addEventListener("click", (e) => {
      const t = e.target.closest("[data-act]");
      if (!t) return;
      const act = t.dataset.act, v = t.dataset.v, m = st.modal;
      if (act === "filtro") { st.filtro = v; return render(); }
      if (act === "new") { st.modal = blank(); return render(); }
      if (act === "close") { st.modal = null; return render(); }
      if (!m) return;
      if (act === "estado") { m.estado = v; return render(); }
      if (act === "cat") { m.cat = v; return render(); }
      if (act === "dest") { m.dest = !m.dest; return render(); }
      if (act === "img") {
        m.up = true; render();
        setTimeout(() => { if (st.modal !== m) return; m.up = false; m.img = "assets_presentacion/quintaclub.webp"; render(); toast(app, "Imagen destacada cargada exitosamente"); }, 1200);
        return;
      }
      if (act === "save") {
        if (!m.v.t.trim()) return toast(app, "El título es obligatorio", "err");
        st.saving = true; render();
        setTimeout(() => {
          if (st.modal !== m) return;
          const id = Date.now();
          st.list.unshift({ id, vol: m.v.vol.toUpperCase(), t: m.v.t, cop: m.v.cop, cat: m.cat || "Sin categoría", estado: m.estado, dest: m.dest, img: m.img,
            corta: m.estado === "PROGRAMADA" ? (m.v.fecha.split(" ")[0] || "Programada") : "Hoy" });
          if (m.dest) st.list.forEach((x) => x.id !== id && (x.dest = false));
          st.modal = null; st.saving = false; st.flash = id; st.filtro = "TODAS"; render();
          app.querySelector(".dm-an-grid").scrollTop = 0;
          toast(app, "Noticia creada exitosamente");
          setTimeout(() => { if (st.flash === id) st.flash = null; }, 1600);
        }, 1100);
      }
    });
    render();

    autoplay(host, app, {
      reset() { st = init(); render(); },
      async script(ui) {
        await ui.wait(900);
        await ui.click("[data-act=new]");
        await ui.wait(700);
        await ui.type("[data-f=vol]", "VERANO 2027");
        await ui.type("[data-f=t]", "Abren las inscripciones a la colonia de vacaciones");
        await ui.type("[data-f=cop]", "Del 5 de enero al 28 de febrero, para chicos de 4 a 12 años.");
        await ui.type("[data-f=body]", "Natación, deportes y juegos…");
        await ui.wait(300);
        await ui.click("[data-act=img]");
        await ui.wait(1900);
        await ui.click("[data-act=estado][data-v=PROGRAMADA]");
        await ui.wait(600);
        await ui.type("[data-f=fecha]", "15/12/2026 09:00");
        await ui.click("[data-act=cat][data-v=Deportes]");
        await ui.wait(400);
        await ui.click("[data-act=dest]");
        await ui.wait(700);
        await ui.click("[data-act=save]");
        await ui.wait(2600);
        await ui.click("[data-act=filtro][data-v=PROGRAMADA]");
        await ui.wait(1600);
        await ui.click("[data-act=filtro][data-v=TODAS]");
        await ui.wait(1500);
      },
    });
  }

  const DEMOS = { socios: demoSocios, permisos: demoPermisos, flujo: demoFlujo, perfil: demoPerfil, pendiente: demoPendiente, registro: demoRegistro, portada: demoPortada, nota: demoNota, noticias: demoNoticias };
  document.querySelectorAll(".fe-demo[data-demo]").forEach((el) => DEMOS[el.dataset.demo] && DEMOS[el.dataset.demo](el));
})();
