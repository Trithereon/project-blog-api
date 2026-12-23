# Brainstorm

## Troubleshooting

- Prisma error while attempting first `npx prisma migrate dev --name init`:

```bash
Error: P3014

Prisma Migrate could not create the shadow database. Please make sure the database user has permission to create databases. Read more about the shadow database (and workarounds) at https://pris.ly/d/migrate-shadow

Original error:
ERROR: permission denied to create database
   0: schema_core::state::DevDiagnostic
             at schema-engine/core/src/state.rs:314
```

Solved by performing `ALTER ROLE bourassablog CREATEDB;` to grant that permission to the project's postgres user.
