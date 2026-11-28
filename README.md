# Simulacro final — Estancia (frontend)

**Gabriel Cermeño Yance — Grupo 5.** Módulo Angular para registrar una estancia, buscar por reserva y estado, y visualizar cantidades por estado. Parte del proyecto Angular entregado por el profesor.

## Preparación

1. Inicia el [backend de Estancia](https://github.com/CermeGod/simulacro-estancia-backend) con PostgreSQL y sus datos de ejemplo en el puerto 8091.
2. Instala Node.js compatible con Angular 21 y ejecuta:

```bash
npm install --legacy-peer-deps
npm start
```

3. Abre `http://localhost:4200/gabriel`. También está disponible `http://localhost:4200/login`; el enlace de Estancia aparece en esa página.

El formulario obtiene reservas y estados del backend. Los filtros son opcionales y el gráfico agrupa estancias por estado. El proyecto mantiene los componentes de ejemplo del frontend base del profesor.
