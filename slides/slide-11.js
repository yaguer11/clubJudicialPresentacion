const slide = {
  "id": 11,
  "type": "frontend-custom",
  "speaker": "matias",
  "speakerLabel": "MG · Frontend",
  "block": "BLOQUE 2 — METODOLOGÍA Y ARQUITECTURA",
  "blockTag": "",
  "title": "Sistema de Diseño Basado en Tokens",
  "subtitle": "",
  "html": "Contenido maquetado directamente en presentacion_pps.html (estilos en presentacion_frontend.css)."
};

export const notes = {
  "speaker": "Matías Giménez [Frontend]",
  "content": "<strong>Qué decir:</strong> 'Para que 34 páginas se vean como un solo producto, armé un sistema de diseño basado en tokens dentro de src/config. A la izquierda está theme.js: cada valor tiene un nombre con significado, como primary para el dorado, radius.card para las tarjetas o spacing en base 4. En App.jsx esos tokens se pasan a createTheme de Material UI, y a la derecha se ve una pantalla armada solo con ellos. Miren qué pasa si cambio un token: cambia el color principal y se actualizan juntos los botones, los precios y los indicadores; cambio el radio de las tarjetas y todas se ajustan. La regla es simple: en las pantallas no se escriben valores sueltos, solo tokens. Si mañana cambia el dorado, se cambia en un único lugar.'",
  "handover": "Sigo yo: de dónde sale la paleta de colores."
};
export default slide;
