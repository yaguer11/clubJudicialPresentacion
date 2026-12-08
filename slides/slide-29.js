const slide = {
  "id": 29,
  "type": "split",
  "speaker": "german",
  "speakerLabel": "GM · Backend",
  "block": "BLOQUE 7 — NOTICIAS Y PRENSA",
  "blockTag": "Bloque 7 · Prensa & Noticias",
  "title": "Backend: API de Prensa e Imágenes en Railway",
  "subtitle": "Subida con Multer, almacenamiento en Railway y sanitización XSS",
  "cards": [
    {
      "accent": "accent-green",
      "heading": "Gestión Multimedia",
      "list": [
        "Multer en memoria",
        "Almacenamiento en Railway",
        "Sanitización XSS"
      ]
    },
    {
      "accent": "accent-gold",
      "heading": "Endpoints",
      "code": "<span class=\"method m-get\">GET</span> /api/noticias<br><span class=\"method m-post\">POST</span> /api/noticias<br><span class=\"method m-patch\">PATCH</span> /api/noticias/:id"
    }
  ]
};

export const notes = {
  "speaker": "Germán Muñoz [Backend]",
  "content": "<strong>Qué decir:</strong> 'Recibimos las imágenes con Multer en memoria y las guardamos en Railway, junto al backend, que las sirve por URL pública. Aplicamos validaciones contra ataques XSS en el cuerpo y, con el middleware canManageNoticias, restringimos la publicación a los roles ADMIN_NOTICIAS y SUPERADMIN: cualquier otro rol recibe 403.'",
  "handover": "Pase a Matías: Entramos al Bloque 8 de Testing y Despliegue. Matías iniciará con la suite de Playwright."
};
export default slide;
