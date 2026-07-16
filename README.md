# PostPilot AI

> Write engaging LinkedIn posts in seconds.

MVP de demostración construido para la conferencia **IxDF Ecuador × Cursor**, mostrando cómo se puede crear un producto digital con UI premium de forma rápida usando Cursor como herramienta de desarrollo asistido por IA.

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss)

---

## Descripción

**PostPilot AI** es un generador de posts para LinkedIn que simula respuestas de IA con contenido realista. La aplicación funciona completamente en el frontend — sin backend, sin autenticación, sin base de datos — con persistencia en `localStorage`.

### Flujo principal

1. **Landing Page** — Hero, Features, How It Works, Testimonials. CTA: "Start Demo"
2. **Dashboard** — Generador de posts con opciones de audiencia, tono, estilo y longitud
3. **Acciones** — Copiar, favorito, eliminar, regenerar, expandir, acortar, ajustar tono, emojis
4. **Historial / Favoritos** — Posts guardados automáticamente
5. **Settings** — Dark mode, velocidad de animación, reset de datos

---

## Tech Stack

| Categoría | Tecnología |
|-----------|------------|
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Lenguaje | TypeScript (strict) |
| Estilos | Tailwind CSS v4 |
| Componentes | shadcn/ui (base-nova) |
| Iconos | Lucide React |
| Formularios | React Hook Form + Zod |
| Animaciones | Framer Motion |
| Notificaciones | Sonner |
| Tema | next-themes (dark/light) |
| Fuente | Geist (via next/font) |

---

## Inicio rápido

```bash
# Clonar el repositorio
git clone https://github.com/yhau1989/ixdf-ecuador-demo-cursor.git
cd ixdf-ecuador-demo-cursor/code

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

### Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servidor de producción |
| `npm run lint` | Ejecutar ESLint |

---

## Estructura del proyecto

```
ixdf-ecuador-demo-cursor/
├── code/                          # Aplicación Next.js
│   ├── src/
│   │   ├── app/                   # App Router (páginas y layouts)
│   │   │   ├── page.tsx           # Landing Page
│   │   │   └── dashboard/        # Dashboard con sub-páginas
│   │   ├── components/
│   │   │   ├── landing/          # Componentes de la landing
│   │   │   ├── dashboard/        # Sidebar, Header
│   │   │   └── ui/              # shadcn/ui (15 componentes)
│   │   ├── features/
│   │   │   ├── generator/        # Formulario y display del post
│   │   │   └── history/          # Lista de posts (historial/favoritos)
│   │   ├── services/
│   │   │   ├── ai.ts            # Interfaz AIService
│   │   │   ├── mock-generator.ts # Posts realistas simulados
│   │   │   └── prompt-builder.ts # Constructor de prompts
│   │   ├── hooks/               # Custom hooks (localStorage, posts, theme)
│   │   ├── types/               # Tipos TypeScript
│   │   ├── utils/               # Helpers de storage
│   │   └── lib/                 # Utilidad cn()
│   ├── public/                  # Assets estáticos
│   ├── package.json
│   ├── tsconfig.json
│   └── next.config.ts
├── idea.md                       # Visión completa del producto SaaS
├── promt.md                      # Prompt usado para construir el MVP
└── postpilot_ai_mvp_9a12400b.plan.md  # Plan de implementación
```

---

## Arquitectura

### Servicio de IA (Mock)

La interfaz `AIService` en `src/services/ai.ts` abstrae la generación de contenido. Actualmente usa un mock que:

- Selecciona de ~15 posts realistas sobre temas de tecnología (React, Next.js, IA, UX, liderazgo, startups)
- Simula un delay de 1.5s para generación y 600ms para modificaciones
- Implementa streaming simulado con Framer Motion

Esta arquitectura permite reemplazar el mock por una API real (OpenAI, Anthropic, etc.) sin cambios en la UI.

### Persistencia

| Clave localStorage | Contenido |
|-------------------|-----------|
| `postpilot_posts` | Posts generados |
| `postpilot_preferences` | Preferencias (tema, animación) |
| `postpilot_recent_prompts` | Prompts recientes |

---

## Diseño

Inspirado en **Linear**, **Vercel**, **Apple**, **Notion** y **Raycast**:

- Paleta minimalista: blancos y grises neutros
- Color acento: `#4F46E5` (indigo) solo en CTAs y navegación activa
- Tipografía: Geist Sans
- Dark mode completo
- Micro-interacciones con Framer Motion

---

## Contexto del proyecto

Este repositorio fue creado como demostración en vivo para la conferencia **IxDF Ecuador**, ilustrando el flujo de trabajo con **Cursor** para construir productos digitales de forma acelerada.

La documentación en la raíz (`idea.md`) describe una visión SaaS completa con autenticación, Supabase, planes de facturación y analíticas. La implementación en `code/` es intencionalmente un subconjunto funcional: un **frontend demo autocontenido** que no requiere configuración de servicios externos.

---

## Licencia

Este proyecto es una demostración educativa para la conferencia IxDF Ecuador × Cursor.
