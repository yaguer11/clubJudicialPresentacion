const slide = {
  "id": 22,
  "type": "frontend-custom",
  "speaker": "matias",
  "speakerLabel": "MG · Frontend",
  "block": "BLOQUE 5 — ESPACIOS Y ALQUILERES",
  "blockTag": "Bloque 5 · Deportes & Alquileres",
  "title": "Frontend: Panel de Alquileres y Espacios",
  "subtitle": "La gestión diaria del encargado de alquileres",
  "routes": [
    "/mis-alquileres",
    "/admin/alquileres",
    "/admin/espacios"
  ],
  "images": [
    {
      "src": "assets_presentacion/frontend/fe_admin_alquileres.jpg",
      "alt": "Gestión de alquileres"
    },
    {
      "src": "assets_presentacion/frontend/fe_mis_alquileres.png",
      "alt": "Mis reservas del socio"
    },
    {
      "src": "assets_presentacion/frontend/fe_admin_espacios.jpg",
      "alt": "Gestión de espacios y accesorios"
    }
  ],
  "html": "Contenido maquetado directamente en presentacion_pps.html (estilos en presentacion_frontend.css)."
};

export const notes = {
  "speaker": "Matías Giménez [Frontend]",
  "content": "<strong>Qué decir:</strong> 'Del lado del panel, alquileres se filtra por estado y fecha, alterna entre tabla y tarjetas, exporta a Excel y permite cargar reservas manuales o cancelar con devolución de seña. Y en espacios se configuran precios por día, horarios, imágenes y accesorios con stock.'",
  "handover": "Pase a Elenio: Pasamos al Módulo de Pagos y Cuotas. Elenio explicará la estructura de cuotas y cajas."
};
export default slide;
