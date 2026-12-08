const slide = {
  "id": 12,
  "type": "frontend-custom",
  "speaker": "matias",
  "speakerLabel": "MG · Frontend",
  "block": "BLOQUE 2 — METODOLOGÍA Y ARQUITECTURA",
  "blockTag": "Bloque 2 · Identidad Visual",
  "title": "Paleta Institucional a partir del Logo",
  "subtitle": "Los colores del escudo, llevados a tokens con contraste accesible para pantalla",
  "images": [
    {
      "src": "assets_presentacion/logo.svg",
      "alt": "Logo del Club Judicial"
    }
  ],
  "html": "Contenido maquetado directamente en presentacion_pps.html (estilos en presentacion_frontend.css)."
};

export const notes = {
  "speaker": "Matías Giménez [Frontend]",
  "content": "<strong>Qué decir:</strong> 'Antes de los módulos, cómo definimos la identidad visual. La paleta sale del escudo del club: el dorado del sol es el color primario, el de la acción principal de cada pantalla; y como blanco sobre dorado da 2,1 a 1, el texto de los botones va en verde, que da 7,4 a 1. El verde de los pinos lo oscurecí casi a negro y reemplaza al negro de las letras: títulos, header y texto, con 15,5 a 1 sobre blanco. El fondo del escudo lo bajé un tono para que las tarjetas blancas se despeguen. Brillo, rayos y anillo quedan afuera porque son detalles de la ilustración, y verde, naranja, rojo y azul se reservan para estados. Todo esto vive como tokens en src/config/colors.js: en las pantallas no se escriben colores sueltos, así que si mañana cambia el dorado, se cambia en un solo lugar.'",
  "handover": "Sigo yo: las reglas que fijamos para aplicar este sistema."
};
export default slide;
