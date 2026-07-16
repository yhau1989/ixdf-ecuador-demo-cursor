---
name: PostPilot AI MVP
overview: Construir PostPilot AI desde cero dentro de la carpeta code/ -- un MVP frontend de generador de posts de LinkedIn con IA simulada, usando Next.js, TypeScript, Tailwind CSS y shadcn/ui, sin backend, con persistencia en localStorage.
todos:
  - id: init-project
    content: Inicializar proyecto Next.js con TypeScript, Tailwind, shadcn/ui e instalar todas las dependencias
    status: completed
  - id: types-storage
    content: Definir tipos TypeScript y crear capa de persistencia con localStorage (utils + hooks)
    status: completed
  - id: ai-service
    content: "Crear servicio de IA: interface, mock generator con ~15 posts realistas, y prompt builder"
    status: completed
  - id: landing-page
    content: "Construir Landing Page completa: Navbar, Hero, Features, How it Works, Testimonials, Footer"
    status: completed
  - id: dashboard-layout
    content: "Crear layout del Dashboard: sidebar, header, navegacion entre secciones, responsive"
    status: completed
  - id: generator-feature
    content: "Implementar generador de posts: formulario, streaming simulado, skeleton loaders, acciones de post"
    status: completed
  - id: history-favorites
    content: Crear paginas de History y Favorites con listas, previews, empty states
    status: completed
  - id: settings-page
    content: "Implementar Settings: dark mode toggle, animation speed, reset demo data"
    status: completed
  - id: dark-mode
    content: Configurar dark mode completo con CSS variables y persistencia en localStorage
    status: completed
  - id: ux-polish
    content: Agregar toasts, hover animations, transiciones, keyboard shortcuts, responsive final
    status: completed
isProject: false
---

# PostPilot AI - Plan de Implementacion

## Contexto

El proyecto es un **MVP de demostacion** para una conferencia sobre Cursor. Debe parecer un producto real de startup, con UI premium inspirada en Linear/Vercel/Apple. Todo funciona en el frontend con datos en `localStorage`. La carpeta `code/` esta vacia, se construira desde cero.

## Stack Tecnologico

- **Next.js** (App Router, ultima version) + **TypeScript**
- **Tailwind CSS** + **shadcn/ui** (componentes UI)
- **Lucide React** (iconos)
- **React Hook Form** + **Zod** (formularios/validacion)
- **Framer Motion** (animaciones y streaming simulado)

---

## Fase 1: Inicializacion del Proyecto

- Ejecutar `npx create-next-app@latest` dentro de `code/` con TypeScript, Tailwind CSS, App Router
- Inicializar shadcn/ui con `npx shadcn@latest init`
- Instalar dependencias: `framer-motion`, `react-hook-form`, `zod`, `@hookform/resolvers`, `lucide-react`
- Configurar la estructura de carpetas:

```
code/
  src/
    app/              -- Paginas (layout, landing, dashboard)
    components/       -- Componentes reutilizables (UI compartido)
    features/         -- Modulos por funcionalidad
      generator/      -- Formulario de generacion + vista de post
      history/        -- Lista de historial
      favorites/      -- Lista de favoritos
      settings/       -- Pagina de configuracion
    services/         -- Capa de IA (abstraccion + mock)
    hooks/            -- Custom hooks (useLocalStorage, useTheme, etc.)
    lib/              -- Utilidades de libreria (cn, helpers)
    utils/            -- Helpers de localStorage, formateo
    types/            -- Tipos TypeScript globales
    data/             -- Contenido mock (posts de ejemplo, opciones)
```

---

## Fase 2: Tipos y Capa de Datos

Definir en `src/types/`:

- **Post**: id, topic, content, tone, audience, style, length, createdAt, isFavorite
- **UserPreferences**: darkMode, accentColor, animationSpeed
- **GenerateOptions**: topic, audience, tone, style, length

Crear en `src/utils/storage.ts`:

- `getItem<T>(key): T | null` - lectura generica de localStorage
- `setItem<T>(key, value)` - escritura generica
- `removeItem(key)` - eliminacion

Crear en `src/hooks/`:

- `useLocalStorage<T>(key, initialValue)` - hook reactivo para localStorage
- `useTheme()` - dark mode toggle con persistencia
- `usePosts()` - CRUD de posts (generar, favorito, eliminar)

---

## Fase 3: Servicio de IA (Mock)

Crear en `src/services/`:

- **`ai.ts`** - Interface `AIService` con metodo `generatePost(options): Promise<string>`. Exporta la implementacion activa (mock por defecto). Facil de reemplazar por Cursor SDK en el futuro.
- **`mock-generator.ts`** - Implementacion mock con ~15 posts realistas de LinkedIn sobre: Remote Work, React, Next.js, UX, IA, Career Growth, Productivity, Leadership, Startups, Open Source. Retorna contenido variado segun topic/tone/style.
- **`prompt-builder.ts`** - Construye el prompt estructurado a partir de las opciones del usuario.

El mock simula un delay de ~1.5s y luego "streamea" el texto caracter por caracter usando un generador async o callbacks.

---

## Fase 4: Landing Page

Ruta: `src/app/page.tsx` (raiz)

Secciones (componentes en `src/components/landing/`):

1. **Navbar** - Logo "PostPilot AI", boton "Start Demo"
2. **Hero** - Titulo grande, subtitulo, CTA "Start Demo" que navega a `/dashboard`
3. **Features** - Grid de 3-4 cards con iconos Lucide (Generacion IA, Multiples Tonos, Historial, Export)
4. **How it Works** - 3 pasos con iconos numerados
5. **Testimonials** - 3 testimonios ficticios con avatar, nombre, cargo
6. **Footer** - Links minimos, copyright

Diseno: fondo blanco, tipografia limpia, mucho whitespace, accent `#4F46E5` solo en CTAs y links.

---

## Fase 5: Dashboard - Layout y Navegacion

Ruta: `src/app/dashboard/layout.tsx`

- **Sidebar** izquierdo con items: Generate, History, Favorites, Settings (iconos Lucide)
- **Header** superior con titulo de seccion actual + toggle dark mode
- **Area principal** que renderiza las sub-paginas
- Responsive: sidebar colapsable en mobile

Sub-rutas:
- `/dashboard` o `/dashboard/generate` - Generador (pagina principal)
- `/dashboard/history` - Historial
- `/dashboard/favorites` - Favoritos
- `/dashboard/settings` - Configuracion

---

## Fase 6: Generador de Posts (Feature Principal)

Ruta: `src/app/dashboard/page.tsx` (o `/dashboard/generate`)

Componentes en `src/features/generator/`:

1. **GeneratorForm** - Formulario con React Hook Form + Zod:
   - Campo de texto: Topic (input)
   - Selects: Audience (Developers, Designers, Managers, General), Tone (Professional, Casual, Inspirational, Educational), Writing Style (Storytelling, Listicle, Opinion, How-to), Length (Short, Medium, Long)
   - Boton "Generate Post" con accent color

2. **PostDisplay** - Muestra el post generado:
   - Animacion de streaming (texto aparece progresivamente con Framer Motion)
   - Skeleton loader durante los 1.5s de espera
   - Barra de acciones del post

3. **PostActions** - Botones de accion:
   - Copy (al clipboard), Favorite (toggle), Delete, Regenerate
   - Modificadores: Expand, Shorten, More Professional, More Friendly, More Technical, Add Emojis, Remove Emojis
   - Cada accion actualiza el contenido instantaneamente via el mock service

---

## Fase 7: Historial y Favoritos

### History (`src/app/dashboard/history/page.tsx`)
- Lista de todos los posts generados (desde localStorage)
- Cada item muestra: titulo/topic, preview (primeros 100 chars), fecha, icono de favorito
- Click en un item lo recarga en el generador
- Empty state con ilustracion cuando no hay posts

### Favorites (`src/app/dashboard/favorites/page.tsx`)
- Misma UI que History pero filtrada solo por `isFavorite === true`
- Empty state dedicado

---

## Fase 8: Settings

Ruta: `src/app/dashboard/settings/page.tsx`

- **Dark Mode** - Toggle switch, persiste en localStorage, aplica clase `dark` en `<html>`
- **Animation Speed** - Slider (Slow / Normal / Fast), controla velocidad del streaming
- **Reset Demo Data** - Boton que limpia todo el localStorage y redirige a landing
- Opcional: selector de accent color

---

## Fase 9: UX y Polish

- **Toast notifications** (shadcn Toast) para: "Post copiado", "Post guardado en favoritos", "Datos reseteados"
- **Skeleton loaders** durante la generacion
- **Hover animations** en cards y botones (scale sutil con Framer Motion)
- **Transiciones suaves** entre paginas/secciones
- **Empty states** bonitos con iconos y texto descriptivo
- **Keyboard shortcuts**: Ctrl+Enter para generar, Ctrl+C para copiar
- **Responsive design** completo (mobile, tablet, desktop)

---

## Fase 10: Dark Mode y Temas

- Configurar Tailwind con `darkMode: 'class'`
- Definir CSS variables para colores en light/dark
- El toggle en Settings y Header cambia la clase y persiste en localStorage
- Todos los componentes deben tener variantes dark

---

## Paleta de Colores

- **Primario**: Blanco (`#FFFFFF`), grises neutrales (Tailwind gray scale)
- **Accent**: `#4F46E5` (Indigo 600) - solo para botones primarios, nav activa, links
- **Dark mode**: Fondo `#0A0A0A`, cards `#1A1A1A`, bordes `#2A2A2A`
- Sin colores rainbow, sin gradientes excesivos

---

## Diagrama de Arquitectura

```mermaid
graph TD
    subgraph pages [Paginas]
        Landing[Landing Page]
        Dashboard[Dashboard Layout]
        Generate[Generate Page]
        History[History Page]
        Favorites[Favorites Page]
        Settings[Settings Page]
    end

    subgraph services [Servicios]
        AIService[ai.ts - Interface]
        MockGen[mock-generator.ts]
        PromptBuilder[prompt-builder.ts]
    end

    subgraph storage [Persistencia]
        LocalStorage[localStorage]
        UseLS[useLocalStorage Hook]
    end

    Landing -->|"Start Demo"| Dashboard
    Dashboard --> Generate
    Dashboard --> History
    Dashboard --> Favorites
    Dashboard --> Settings

    Generate --> AIService
    AIService --> MockGen
    AIService --> PromptBuilder

    Generate --> UseLS
    History --> UseLS
    Favorites --> UseLS
    Settings --> UseLS
    UseLS --> LocalStorage
```

---

## Criterios de Exito

- `npm install && npm run dev` funciona sin configuracion adicional
- La landing page se ve como un producto real de startup
- El generador produce posts realistas con animacion de streaming
- Los datos persisten tras refrescar el navegador
- Dark mode funciona correctamente
- El codigo es limpio, tipado y bien organizado
