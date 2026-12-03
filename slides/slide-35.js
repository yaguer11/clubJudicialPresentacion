const slide = {
  "id": 35,
  "type": "frontend-custom",
  "speaker": "matias",
  "speakerLabel": "MG · Frontend",
  "block": "BLOQUE 9 — CONCLUSIONES",
  "blockTag": "Bloque 9 · Balance de Rol",
  "title": "Conclusiones: Frontend & QA",
  "subtitle": "Balance individual del desarrollo de la interfaz",
  "images": [
    {
      "src": "assets_presentacion/frontend/fe_m_home.jpg",
      "alt": "Portada en celular"
    },
    {
      "src": "assets_presentacion/frontend/fe_m_mis_alquileres.png",
      "alt": "Mis reservas en celular"
    },
    {
      "src": "assets_presentacion/frontend/fe_m_admin_alquileres.png",
      "alt": "Gestión de alquileres en celular"
    }
  ],
  "html": "Contenido maquetado directamente en presentacion_pps.html (estilos en presentacion_frontend.css)."
};

export const notes = {
  "speaker": "Matías Giménez [Frontend]",
  "content": "<strong>Qué decir:</strong> 'Como balance me llevo tres cosas: diseñar antes de maquetar, con tokens, nos ahorró rehacer pantallas; dejar las reglas por escrito hizo que todo el sistema se vea uniforme; y el control de acceso también se resuelve en el cliente, con guards por rol, aunque la seguridad real la garantiza la API, que vuelve a validar cada pedido. Sumamos 108 pruebas con Playwright, E2E contra la API real y de interfaz con la API simulada, que GitHub Actions corre en cada Pull Request. Y todo se revisó en celular: estas tres capturas son la app a 375 píxeles.'",
  "handover": "Pase a Germán: Germán compartirá sus conclusiones de Backend."
};
export default slide;
