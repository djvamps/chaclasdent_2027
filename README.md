# DentCare - Next.js 16 Project

Proyecto web para la clínica dental **DentCare**, configurado con el stack detectado:

- **Next.js 16.2.2** (App Router + Turbopack)
- **React 19**
- **Tailwind CSS**
- **Framer Motion** (animaciones)
- **Lenis 1.3.21** (scroll suave)
- **Lucide React** (iconografía)
- **Google Analytics 4 (GA4)** via `next/script`
- **PWA** (`public/manifest.json`)
- **Open Graph** metadata y **Priority Hints** (`fetchPriority="high"`)

## Cómo ejecutarlo en VS Code

1. Descomprime el archivo `.zip` y ábrelo en **VS Code**.
2. Abre la terminal integrada (`Ctrl + ñ` o `Terminal > New Terminal`).
3. Instala las dependencias:
   ```bash
   pnpm install
   # o npm install
   ```
4. (Opcional) Renombra `.env.example` a `.env.local` y coloca tu ID de medición de GA4.
5. Inicia el servidor de desarrollo con Turbopack:
   ```bash
   pnpm dev
   # o npm run dev
   ```
6. Abre `http://localhost:3000` en tu navegador.
