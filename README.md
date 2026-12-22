# Portafolio de Julián Santos

Portafolio en español con proyectos web y móviles, trayectoria profesional y formulario de contacto. La estructura adapta el monorepo y los módulos por capas de [AgendaLab](https://github.com/JulianSantosC/agenda-lab) al alcance de esta página.

## Desarrollo local

Requiere Node.js 22 y npm. Si el proyecto está en Ubuntu (WSL), abre una terminal de Ubuntu o usa **WSL: Reopen Folder in WSL** en VS Code. Ejecuta los comandos desde la raíz del repositorio con Node y npm de Ubuntu. Si usas nvm, activa la versión del proyecto con `nvm use`.

Abre dos terminales en la raíz. Ejecuta `npm ci` una sola vez:

```bash
npm ci
npm run dev:api
# En otra terminal:
npm run dev:web
```

La web abre en http://localhost:3000 y la API en http://localhost:4000. `npm run build` compila los dos proyectos y `npm run typecheck` verifica TypeScript.

## Estructura

- `app/web` contiene Next.js, React y el App Router. Edita los textos y las galerías en `app/web/app/portfolio-data.ts`. Las capturas publicadas están en `app/web/public/portfolio/`.
- `app/backend` contiene NestJS. El módulo `src/modules/contact` organiza el caso de uso y el contrato de correo en `domain`, el adaptador de Resend en `infrastructure` y el controlador y DTO en `transport/http`. La API no almacena mensajes ni requiere Neon o Kysely.

## Correo

Copia `app/backend/.env.example` a `app/backend/.env` y configura `RESEND_API_KEY`, `CONTACT_FROM` con un remitente de un dominio verificado y `CONTACT_TO` con tu correo. Los mensajes llegan a ese buzón y al responder se usa la dirección indicada por la persona que escribió. La API valida los datos del formulario y limita la frecuencia de envío por IP. [Documentación de Resend](https://resend.com/docs/api-reference/emails/send-email)

La URL local de la API se aplica automáticamente en desarrollo. Para usar otro puerto o compilar localmente, copia `app/web/.env.example` a `app/web/.env.local` y ajusta `NEXT_PUBLIC_API_URL`.

## Despliegue

1. En Render, importa el repositorio como Blueprint con `render.yaml`. Configura las tres variables de correo y `WEB_ORIGINS` con la URL exacta del sitio, por ejemplo `https://tu-portafolio.vercel.app`, sin barra final. Si necesitas permitir varios orígenes, sepáralos con comas. Comprueba `/health` en la URL pública de la API. [Monorepos en Render](https://render.com/docs/monorepo-support)
2. En Vercel, importa el mismo repositorio, selecciona Next.js y fija el directorio raíz en `app/web`. Define `NEXT_PUBLIC_API_URL` con la URL HTTPS que asignó Render y vuelve a desplegar si cambias esa variable. [Monorepos en Vercel](https://vercel.com/docs/monorepos)
3. Abre el sitio publicado, envía un mensaje de prueba y verifica que llegue al buzón configurado.
