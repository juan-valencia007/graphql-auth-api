# Documentación

## Responsabilidades

- `config/`: variables de entorno y conexión a MongoDB.
- `models/`: colecciones `User`, `Profile` y `AccessLog`.
- `utils/`: contraseñas, JWT y permisos.
- `graphql/typeDefs/`: contrato de la API.
- `graphql/resolvers/`: reglas de negocio.
- `scripts/seedAdmin.js`: creación del primer administrador.

## Seguridad

Las contraseñas se guardan con bcryptjs. Los tokens JWT se validan desde el encabezado `Authorization: Bearer <token>`. Las cuentas se desactivan mediante borrado lógico con `isActive` y `deletedAt`.

## Operaciones GraphQL

- Queries: `me`, `users`.
- Mutations: `register`, `login`, `updateMyProfile`, `deactivateUser`.
- Códigos de error: `UNAUTHENTICATED`, `FORBIDDEN`, `BAD_USER_INPUT` y `NOT_FOUND`.

