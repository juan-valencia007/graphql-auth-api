# API GraphQL

Backend GraphQL con Apollo Server, MongoDB/Mongoose, JWT y bcryptjs.

## Puesta en marcha

1. Instala Node.js 20 o superior.
2. Ejecuta `npm install`.
3. Copia `.env.example` como `.env` y completa `MONGODB_URI` y `JWT_SECRET`.
4. Ejecuta `npm run seed:admin` para crear el administrador inicial.
5. Ejecuta `npm run dev` y abre `http://localhost:4000/`.

Las operaciones disponibles son `register`, `login`, `me`, `users`, `updateMyProfile` y `deactivateUser`.

