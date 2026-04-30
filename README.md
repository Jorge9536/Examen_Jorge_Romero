# Examen_2P API

API REST construida con Express, Sequelize y PostgreSQL.

## Tecnologias

- Node.js
- Express
- Sequelize
- PostgreSQL
- JWT para autenticacion

## Requisitos

- Node.js 18 o superior
- PostgreSQL activo

## Instalacion

1. Instala dependencias:

```bash
npm install
```

2. Revisa credenciales de base de datos en `config/config.json`.

3. Ejecuta migraciones:

```bash
npx sequelize-cli db:migrate
```

## Variables de entorno (opcional)

Puedes crear un archivo `.env` en la raiz del proyecto:

```env
PORT=3000
JWT_SECRET=mi_clave_secreta
JWT_EXPIRES_IN=2h
NODE_ENV=development
```

Si no defines `JWT_SECRET`, el proyecto usa un valor por defecto para desarrollo.

## Ejecutar la aplicacion

Modo normal:

```bash
npm run start
```

Modo desarrollo (con recarga):

```bash
npm run dev
```

Base URL local:

```text
http://localhost:3000
```

## Verificar estado

```http
GET /health
```

Respuesta esperada:

```json
{ "ok": true }
```

## Endpoints de autenticacion

### Registrar usuario

```http
POST /api/auth/register
```

Body:

```json
{
  "nombre": "Prueba",
  "email": "prueba@mail.com",
  "password": "123456",
  "rol": "admin"
}
```

### Login

```http
POST /api/auth/login
```

Body:

```json
{
  "email": "prueba@mail.com",
  "password": "123456"
}
```

La respuesta incluye `token`. Ese token se usa en rutas protegidas.

## Rutas protegidas con JWT

Agregar header:

```http
Authorization: Bearer TU_TOKEN
```

### Usuarios

- `GET /api/usuarios`
- `GET /api/usuarios/:id`
- `POST /api/usuarios`
- `PUT /api/usuarios/:id`
- `DELETE /api/usuarios/:id`

### Zapatos

- `GET /api/zapatos`
- `GET /api/zapatos/:id`
- `POST /api/zapatos`
- `PUT /api/zapatos/:id`
- `DELETE /api/zapatos/:id`

### Medias

- `GET /api/medias`
- `GET /api/medias/:id`
- `POST /api/medias`
- `PUT /api/medias/:id`
- `DELETE /api/medias/:id`

## Ejemplo rapido con curl

1. Login para obtener token:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"prueba@mail.com\",\"password\":\"123456\"}"
```

2. Consultar zapatos con token:

```bash
curl http://localhost:3000/api/zapatos \
  -H "Authorization: Bearer TU_TOKEN"
```

## Notas

- Si recibes `401`, revisa que el token este presente y vigente.
- Si falla la conexion, valida host, usuario, password y base de datos en `config/config.json`.