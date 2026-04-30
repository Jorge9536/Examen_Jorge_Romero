# Examen practico: Arquitectura por capas

Se proporciona un proyecto desarrollado bajo arquitectura monolitica.
El objetivo es transformar este proyecto aplicando arquitectura por capas,
reorganizando correctamente la estructura y responsabilidades del sistema.

## Pasos a seguir

- Clonar el repositorio desde la siguiente URL: [{URL}](https://github.com/jgsotog/Examen_2P.git)
- Crear una nueva rama con el nombre: `examen_nombre_apellido`
- Analizar el proyecto actual (arquitectura monolitica).
- Reorganizar el codigo aplicando arquitectura por capas.
- Verificar que el sistema continue funcionando correctamente.
- Realizar un commit final con el mensaje: `Entrega examen arquitectura`
- No realizar ningun commit adicional despues de la entrega.

## Alcance tecnico esperado

- Partir del proyecto monolitico actual.
- Separar responsabilidades en capas y modulos.
- Organizar por lo menos en: `models/`, `controllers/`, `routes/`, `middlewares/`.
- Mantener sin cambios estructurales: `config/config.json` y carpeta `migrations/`.
- No cambiar la funcionalidad ni las rutas existentes de la API.
- Conservar autenticacion JWT para login y proteccion de rutas.

## Criterios de evaluacion

- La arquitectura por capas esta correctamente aplicada.
- La rama y el commit final cumplen el formato solicitado.
- El proyecto compila y levanta sin errores.
- Login funciona y devuelve token valido.
- Las rutas protegidas requieren token.
- CRUD de usuarios, zapatos y medias funciona.

## Checklist de verificacion minima

- `npx sequelize-cli db:migrate`
- `npm run start`
- `GET /health`
- `POST /api/auth/login`
- `GET /api/usuarios` con token
- `GET /api/zapatos` con token
- `GET /api/medias` con token