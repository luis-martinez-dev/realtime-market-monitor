# Realtime Market Monitor ⚡

Microservicio orientado a eventos construido con **Node.js**, **Express** y **Socket.io** que consume cotizaciones externas mediante API REST y transmite actualizaciones de precios de baja latencia a múltiples clientes conectados simultáneamente.

## 🚀 Características Principales
* **Comunicación Bidireccional en Tiempo Real:** Transmisión instantánea (`broadcast`) mediante WebSockets (`Socket.io`) al evento `market:update`.
* **Resiliencia y Alta Disponibilidad:** Manejo de errores con mecanismo automático de respaldo (`fallback`) ante límites de tasa (*rate limits*) de APIs externas.
* **Endpoint REST de Consulta Rápida:** Acceso al último estado en memoria (`GET /api/prices`) y monitoreo de clientes activos (`GET /health`).

## 🛠️ Stack Tecnológico
* **Runtime:** Node.js (v18+)
* **Servidor HTTP / API:** Express.js
* **Tiempo Real:** Socket.io (WebSockets)

## 📦 Instalación y Ejecución

```bash
git clone [https://github.com/luis-martinez-dev/realtime-market-monitor.git](https://github.com/luis-martinez-dev/realtime-market-monitor.git)
cd realtime-market-monitor
npm install
npm start
