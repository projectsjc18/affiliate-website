This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Protección del área Admin (ADMIN_TOKEN)

Esta aplicación incluye un control de acceso sencillo para las rutas /admin mediante la variable de entorno ADMIN_TOKEN. Instrucciones:

- Desarrollo local: crea un archivo .env.local en la raíz y añade:

  ADMIN_TOKEN="tu-token-secreto-aqui"

  Reinicia el servidor de desarrollo (npm run dev) después de cambiar variables de entorno.

- Producción (Vercel, Netlify, Docker, etc.): configura la variable de entorno ADMIN_TOKEN desde el panel de la plataforma; no la guardes en el repositorio.

Cómo usarlo:

- Accede a /admin/login e introduce el token para iniciar sesión. El login crea una cookie HttpOnly llamada admin_token.
- Alternativamente, autentica solicitudes usando la cabecera Authorization: Bearer <ADMIN_TOKEN>.

Recomendaciones de seguridad:

- Usa un token fuerte y único (por ejemplo, 32+ bytes aleatorios).
- Rota el token periódicamente.
- Para producción a largo plazo, implementa un sistema de usuarios/roles (OAuth, proveedor de auth) en vez del token estático.

Si quieres, puedo añadir instrucciones automatizadas para generar un token seguro y cómo configurarlo en Vercel. 
