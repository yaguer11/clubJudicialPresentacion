const slide = {
  "id": 31,
  "type": "split",
  "speaker": "matias",
  "speakerLabel": "MG · Frontend",
  "block": "BLOQUE 8 — TESTING, CALIDAD Y DESPLIEGUE",
  "blockTag": "Bloque 8 · Calidad de Software",
  "title": "Testing Automatizado con Playwright",
  "subtitle": "Pruebas que usan la app como lo haría una persona: E2E reales y de interfaz",
  "cards": [
    {
      "accent": "accent-gold",
      "heading": "Suite Real",
      "list": [
        "Registro",
        "Login",
        "Reservas",
        "Pagos",
        "CRUDs"
      ]
    },
    {
      "accent": "accent-green",
      "heading": "Suite Mock",
      "list": [
        "page.route()",
        "Estados visuales",
        "Errores 401/403/500"
      ]
    }
  ]
};

export const notes = {
  "speaker": "Matías Giménez [Frontend]",
  "content": "<strong>Qué decir:</strong> 'Para asegurar la calidad escribimos 25 archivos de pruebas con Playwright, 108 pruebas en total, que usan la aplicación como lo haría una persona. Son dos suites distintas. La real tiene 29 pruebas de punta a punta: corre contra la API y una base de datos de prueba, registra un socio, lo aprueba el admin, reserva, paga y cambia datos del perfil. La mock tiene 79 pruebas de interfaz: intercepta las llamadas a la API con respuestas fijas y valida en segundos los estados de pantalla, como los permisos por rol y la caja chica. No las llamo E2E porque no pasan por el backend. Todo se ejecuta automáticamente en cada Pull Request.'",
  "handover": "Pase a Germán: Germán explicará cómo logramos aislar los datos en las pruebas continuas."
};
export default slide;
