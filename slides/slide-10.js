const slide = {
  "id": 10,
  "type": "split",
  "speaker": "german",
  "speakerLabel": "GM · Backend",
  "block": "BLOQUE 2 — METODOLOGÍA Y ARQUITECTURA",
  "blockTag": "Bloque 2 · Calidad & DevOps",
  "title": "Control de Versiones y Pipeline de CI",
  "subtitle": "Flujo GitFlow protegido y validación automatizada con GitHub Actions",
  "cards": [
    {
      "accent": "accent-green",
      "heading": "GitFlow",
      "list": [
        "Rama main protegida",
        "Pull Requests obligatorios",
        "Revisión cruzada de código"
      ]
    },
    {
      "accent": "accent-gold",
      "heading": "CI/CD",
      "list": [
        "Pipeline en GitHub Actions",
        "Playwright ante cada PR",
        "Merge bloqueado si falla un test"
      ]
    }
  ],
  "code": "# Trigger CI en GitHub Actions\non: [pull_request, push] -> npx playwright test"
};

export const notes = {
  "speaker": "Germán Muñoz [Backend]",
  "content": "<strong>Qué decir:</strong> 'Implementamos GitFlow con la rama main protegida. Todo cambio requirió Pull Request con revisión cruzada. En GitHub Actions configuramos un pipeline de CI que corre las pruebas E2E de Playwright ante cada PR, contra una base de datos de testing réplica, aislada de producción, y con sufijos aleatorios en DNI y usuarios para que ninguna corrida choque con otra. Si un test falla, el merge queda bloqueado para asegurar que no haya regresiones en producción.'",
  "handover": "Pase a Matías: Matías mostrará de dónde sale la identidad visual del sistema."
};
export default slide;
