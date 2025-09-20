# API RESTful - Sistema de Tickets (Lab)

## Pasos rápidos
1) Instala dependencias:
```bash
npm install
```
2) Levanta el servidor en desarrollo:
```bash
npm run dev
```
3) Endpoints:
- `GET /tickets?page=1&limit=5` — Lista con paginación.
- `POST /tickets` — Crea ticket. Body: `{ "title": "Problema 1", "description": "..." }`
- `PUT /tickets/:id/assign` — Body: `{ "user": "Tu nombre" }`
- `PUT /tickets/:id/status` — Body: `{ "status": "asignado" }`
- `DELETE /tickets/:id`
- `GET /tickets/:id/notifications` — Historial de notificaciones de un ticket (nuevo).
- `GET /notifications`

## Opcional: Email
Crea `.env` (puedes copiar de `.env.example`) y configura:
```
MAILER_SERVICE=gmail
MAILER_EMAIL=tu_correo@gmail.com
MAILER_SECRET_KEY=tu_password
MAILER_TO=correo_receptor@tecsup.edu.pe
```

## Notas
- El manejo global de errores está en `middlewares/errorHandler.js` y se registra en `app.js`.
- La base de datos se simula con `database/db.json`.
