const slide = {
  "id": 7,
  "type": "three-layers",
  "speaker": "matias",
  "speakerLabel": "MG · Frontend",
  "block": "BLOQUE 2 — METODOLOGÍA Y ARQUITECTURA",
  "blockTag": "Bloque 2 · Arquitectura Lógica",
  "title": "Arquitectura de 3 Capas",
  "subtitle": "Cliente, API y base de datos: cada capa con una sola responsabilidad",
  "layers": [
    {
      "name": "Capa de presentación",
      "role": "Vista · cliente"
    },
    {
      "name": "Capa de lógica de negocio",
      "role": "Controlador · API REST",
      "cronJobs": [
        "Cada minuto: cancela señas vencidas",
        "Día 1 del mes: suma la cuota a la deuda"
      ]
    },
    {
      "name": "Capa de datos",
      "role": "Modelo · base de datos"
    }
  ]
};

export const notes = {
  "speaker": "Matías Giménez [Frontend]",
  "content": "<strong>Qué decir:</strong> 'El sistema sigue una arquitectura de tres capas. Arriba, la capa de presentación: el portal del socio y el panel de administración, que solo muestran datos y envían pedidos, sin reglas de negocio. En el medio, la capa de lógica de negocio, la API, que valida los permisos por rol, aplica las reglas del club y es la única que decide qué se guarda; además corre tareas programadas: cada minuto cancela las reservas con la seña vencida y el día 1 de cada mes suma la cuota a la deuda de los socios. Abajo, la capa de datos, a la que solo accede la lógica. Como cada capa habla únicamente con la de al lado, podemos cambiar una sin tocar las otras.'",
  "handover": "Pase a Elenio: Elenio presentará los actores del sistema y el modelo de roles."
};
export default slide;
