const slide = {
  "id": 33,
  "type": "frontend-custom",
  "speaker": "equipo",
  "speakerLabel": "MG · Frontend",
  "block": "BLOQUE 9 — CONCLUSIONES",
  "blockTag": "Bloque 9 · Balance de Rol",
  "title": "Conclusiones",
  "subtitle": "Lo que nos llevamos de cada capa del sistema",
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
  "speaker": "Equipo Completo (Los Tres)",
  "content": "<strong>Qué decir (cada uno su parte, en el orden de las capas):</strong> <br><b>Elenio:</b> 'Llegamos a 40 tablas con 55 claves foráneas. Cada tabla salió de una necesidad real del club; normalizamos para no duplicar datos y desnormalizamos solo donde hacía falta velocidad, como en Deuda_Socio. Y el modelo creció con el sistema en uso: 9 migraciones SQL, primero en test y después en producción, sin perder datos.' <br><b>Germán:</b> 'Logramos una API RESTful modular en Node/Express, con autenticación stateless de doble token JWT y control de roles. Destaco el rollback de las planillas, que protege la contabilidad del club, y las reservas con transacciones atómicas.' <br><b>Matías:</b> 'Diseñar antes de maquetar nos ahorró rehacer pantallas y dejar las reglas por escrito hizo que todo se vea uniforme. Sumamos 108 pruebas con Playwright que GitHub Actions corre en cada Pull Request, y revisamos todo en celular desde 375 píxeles.'",
  "handover": "Sigue el equipo: cerramos con el impacto institucional y las líneas a futuro."
};
export default slide;
