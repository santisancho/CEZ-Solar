# 🌞 CEZ Solar — Central Energética Zárate

> Sitio web institucional para la cooperativa CEZ Solar, construido con **Next.js 15**, **React 18**, **TypeScript**, **Tailwind CSS**, **GSAP** y **Framer Motion**.

---

## Tabla de Contenidos

1. [Requisitos Previos](#1-requisitos-previos)
2. [Instalación y Primer Inicio](#2-instalación-y-primer-inicio)
3. [Scripts Disponibles](#3-scripts-disponibles)
4. [Estructura del Proyecto](#4-estructura-del-proyecto)
5. [Conceptos Clave para Entender el Proyecto](#5-conceptos-clave-para-entender-el-proyecto)
6. [Cómo Funciona Next.js (Lo Básico)](#6-cómo-funciona-nextjs-lo-básico)
7. [TypeScript en 5 Minutos](#7-typescript-en-5-minutos)
8. [Tailwind CSS — Estilos con Clases de Utilidad](#8-tailwind-css--estilos-con-clases-de-utilidad)
9. [Componentes React — Pensá en Bloques](#9-componentes-react--pensá-en-bloques)
10. [Arquitectura de Componentes del Proyecto](#10-arquitectura-de-componentes-del-proyecto)
11. [Sistema de Configuración Centralizada](#11-sistema-de-configuración-centralizada)
12. [Animaciones (GSAP y Framer Motion)](#12-animaciones-gsap-y-framer-motion)
13. [Hooks Personalizados](#13-hooks-personalizados)
14. [Cómo Agregar o Modificar Contenido](#14-cómo-agregar-o-modificar-contenido)
15. [Cómo Crear un Componente Nuevo](#15-cómo-crear-un-componente-nuevo)
16. [shadcn/ui — Componentes de UI Pre-construidos](#16-shadcnui--componentes-de-ui-pre-construidos)
17. [Archivos de Configuración del Proyecto](#17-archivos-de-configuración-del-proyecto)
18. [Convenciones y Buenas Prácticas](#18-convenciones-y-buenas-prácticas)
19. [Flujo de Trabajo con Git](#19-flujo-de-trabajo-con-git)
20. [Recursos para Seguir Aprendiendo](#20-recursos-para-seguir-aprendiendo)
21. [Problemas Frecuentes](#21-problemas-frecuentes)

---

## 1. Requisitos Previos

### Instalar Node.js

Node.js es el entorno que permite ejecutar JavaScript fuera del navegador. Lo necesitamos para correr Next.js, instalar dependencias, etc.

1. Andá a **[https://nodejs.org](https://nodejs.org)**
2. Descargá la versión **LTS** (Long Term Support) — es la más estable
3. Ejecutá el instalador y seguí los pasos (dejá todo por defecto)
4. Verificá que se instaló correctamente abriendo una terminal (CMD, PowerShell o Git Bash) y escribiendo:

```bash
node --version
# Debería mostrar algo como: v20.x.x

npm --version
# Debería mostrar algo como: 10.x.x
```

> **¿Qué es npm?** Es el "gestor de paquetes" de Node. Pensalo como una tienda de librerías/módulos que podés instalar en tu proyecto. Se instala automáticamente con Node.js.

### Instalar Git

Git es el sistema de control de versiones que usamos para trabajar en equipo.

1. Descargá Git desde **[https://git-scm.com](https://git-scm.com)**
2. Instalalo dejando las opciones por defecto
3. Verificá:

```bash
git --version
# Debería mostrar algo como: git version 2.x.x
```

### Editor de Código

Recomendamos **[Visual Studio Code](https://code.visualstudio.com/)** con estas extensiones:

- **ES7+ React/Redux/React-Native snippets** — Atajos para escribir React más rápido
- **Tailwind CSS IntelliSense** — Autocompletado de clases Tailwind
- **Prettier** — Formateador automático de código
- **ESLint** — Detecta errores y malas prácticas en el código

---

## 2. Instalación y Primer Inicio

### Clonar el repositorio

```bash
# Cloná el proyecto (reemplazá la URL por la del repo real)
git clone <URL_DEL_REPOSITORIO>

# Entrá a la carpeta del proyecto
cd pfzsolar-website
```

### Instalar dependencias

Cuando clonás un proyecto no vienen las librerías incluidas (están listadas en `package.json` pero no descargadas). Para instalarlas:

```bash
npm install
```

> Esto crea una carpeta `node_modules/` con todas las librerías. **Nunca** toques esa carpeta, y **nunca** la subas a Git (ya está en `.gitignore`).

### Iniciar el servidor de desarrollo

```bash
npm run dev
```

Esto arranca un servidor local. Abrí tu navegador en **[http://localhost:3000](http://localhost:3000)** y vas a ver el sitio andando.

> **Hot Reload**: Mientras el servidor está corriendo, cada vez que guardes un archivo, el navegador se actualiza automáticamente mostrando tus cambios. No hace falta recargar manualmente.

### Detener el servidor

Presioná `Ctrl + C` en la terminal donde está corriendo.

---

## 3. Scripts Disponibles

Estos comandos se ejecutan desde la terminal, en la raíz del proyecto:

| Comando              | Qué hace                                                                |
| -------------------- | ----------------------------------------------------------------------- |
| `npm run dev`        | Inicia el servidor de desarrollo (con hot reload)                       |
| `npm run build`      | Genera la versión optimizada para producción (para subir a un servidor) |
| `npm run start`      | Inicia el servidor con la versión de producción (requiere hacer build)  |
| `npm run lint`       | Analiza el código buscando errores y malas prácticas                    |
| `npm run type-check` | Verifica que los tipos de TypeScript estén correctos sin compilar nada  |

---

## 4. Estructura del Proyecto

```
pfzsolar-website/
├── public/                    # Archivos estáticos (imágenes, videos, fuentes)
│   ├── fonts/                 # Tipografías personalizadas
│   ├── images/                # Imágenes del sitio
│   └── videos/                # Videos (ej: background del Hero)
│
├── src/                       # 🔥 TODO el código fuente vive acá
│   ├── app/                   # Páginas y layout de Next.js (App Router)
│   │   ├── globals.css        # Estilos globales (CSS + Tailwind)
│   │   ├── layout.tsx         # Layout principal (envuelve TODAS las páginas)
│   │   └── page.tsx           # Página principal (la home "/")
│   │
│   ├── components/            # Componentes reutilizables
│   │   ├── hero/              # Sub-componentes específicos del Hero
│   │   │   ├── HeroCurtain.tsx
│   │   │   ├── HeroSlide.tsx
│   │   │   ├── HeroStats.tsx
│   │   │   └── index.ts       # Barrel file (re-exporta todo)
│   │   ├── layout/            # Componentes de estructura (Navbar, etc.)
│   │   │   ├── Loader.tsx
│   │   │   ├── Navbar.tsx
│   │   │   └── index.ts
│   │   ├── providers/         # Providers de React (contextos globales)
│   │   │   └── SmoothScrollProvider.tsx
│   │   ├── sections/          # Secciones principales de la página
│   │   │   ├── About.tsx
│   │   │   ├── Contact.tsx
│   │   │   ├── Cta.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Hero.tsx       # Sección Hero (la primera que ves)
│   │   │   ├── Statement.tsx
│   │   │   └── Values.tsx
│   │   └── ui/                # Componentes UI genéricos y reutilizables
│   │       ├── AnimatedCounter.tsx
│   │       ├── AnimatedText.tsx
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       ├── Container.tsx
│   │       ├── CustomCursor.tsx
│   │       ├── GradientBlob.tsx
│   │       ├── Input.tsx
│   │       ├── LazyVideo.tsx
│   │       ├── MagneticButton.tsx
│   │       ├── ScrollIndicator.tsx
│   │       ├── Textarea.tsx
│   │       └── VideoBackground.tsx
│   │
│   ├── config/                # Configuración centralizada
│   │   ├── content.config.ts  # Todo el contenido/textos del sitio
│   │   ├── theme.config.ts    # Colores, tipografías, spacing, etc.
│   │   └── index.ts           # Re-exporta las configs
│   │
│   ├── hooks/                 # Hooks personalizados de React
│   │   ├── useHeroScroll.ts   # Lógica de scroll y animaciones del Hero
│   │   ├── useLoaderProgress.ts # Barra de progreso del loader
│   │   └── index.ts
│   │
│   └── lib/                   # Utilidades y funciones auxiliares
│       ├── animations.ts      # Funciones de animación GSAP reutilizables
│       ├── smoothScroll.ts    # Configuración de Lenis (smooth scroll)
│       └── utils.ts           # Utilidades generales (cn, etc.)
│
├── components.json            # Configuración de shadcn/ui
├── next.config.ts             # Configuración de Next.js
├── package.json               # Dependencias y scripts del proyecto
├── postcss.config.js          # Configuración de PostCSS (para Tailwind)
├── tailwind.config.ts         # Configuración de Tailwind CSS
└── tsconfig.json              # Configuración de TypeScript
```

### ¿Qué es cada carpeta?

| Carpeta           | Para qué sirve                                                                                          |
| ----------------- | ------------------------------------------------------------------------------------------------------- |
| `public/`         | Archivos que se sirven tal cual (imágenes, videos). Accedés a ellos con URLs como `/images/logo.svg`    |
| `src/app/`        | El "router" de Next.js. Cada archivo `page.tsx` dentro de una carpeta crea una ruta/URL automáticamente |
| `src/components/` | Piezas de UI reutilizables. Pensalas como "bloques de LEGO" que armás y combinás                        |
| `src/config/`     | Textos, colores y configuración del sitio. Si querés cambiar un texto, probablemente sea acá            |
| `src/hooks/`      | Lógica reutilizable de React (animaciones, scroll, etc.)                                                |
| `src/lib/`        | Funciones utilitarias que no son componentes ni hooks                                                   |

---

## 5. Conceptos Clave para Entender el Proyecto

### ¿Qué es React?

React es una librería de JavaScript para construir interfaces de usuario. En vez de escribir HTML largo y manipular el DOM con `document.querySelector`, en React creás **componentes** — funciones que devuelven JSX (una mezcla de JavaScript y HTML).

**HTML tradicional:**

```html
<div class="card">
  <h2>Título</h2>
  <p>Descripción</p>
</div>
```

**React (JSX):**

```jsx
function Card() {
  return (
    <div className="card">
      <h2>Título</h2>
      <p>Descripción</p>
    </div>
  );
}
```

> **Diferencias clave**: En JSX usás `className` en vez de `class`, y podés meter JavaScript dentro de las llaves `{}`.

### ¿Qué es Next.js?

Next.js es un **framework** construido sobre React que agrega:

- **Routing automático** — Creás un archivo y automáticamente tenés una URL
- **Server-Side Rendering (SSR)** — Las páginas se pueden renderizar en el servidor (mejor para SEO)
- **Optimización de imágenes y fuentes** — Se cargan más rápido automáticamente
- **Hot Reload** — Ves los cambios al instante mientras desarrollás

### ¿Qué es TypeScript?

TypeScript es JavaScript con **tipos**. Pensalo como JavaScript con un "corrector ortográfico" que te avisa cuando algo puede fallar. Los archivos terminan en `.ts` o `.tsx` (cuando tienen JSX).

### ¿Qué es Tailwind CSS?

En vez de escribir CSS en un archivo separado, en Tailwind usás **clases directamente en el HTML/JSX**:

```jsx
// Sin Tailwind (CSS tradicional)
<div style={{ padding: '1rem', backgroundColor: 'blue', color: 'white' }}>
  Hola
</div>

// Con Tailwind
<div className="p-4 bg-blue-500 text-white">
  Hola
</div>
```

---

## 6. Cómo Funciona Next.js (Lo Básico)

### App Router — El Sistema de Rutas

Next.js usa el sistema de archivos para definir rutas. En este proyecto usamos el **App Router** (carpeta `src/app/`).

```
src/app/
├── layout.tsx    →  Layout que envuelve TODAS las páginas
├── page.tsx      →  La página principal (URL: "/")
├── globals.css   →  Estilos globales
```

**Regla simple:** El archivo `page.tsx` dentro de cualquier carpeta dentro de `src/app/` crea una ruta automáticamente.

| Archivo                        | URL resultante  |
| ------------------------------ | --------------- |
| `src/app/page.tsx`             | `/`             |
| `src/app/about/page.tsx`       | `/about`        |
| `src/app/blog/page.tsx`        | `/blog`         |
| `src/app/blog/[slug]/page.tsx` | `/blog/mi-post` |

> Actualmente el proyecto es una **Single Page Application (SPA)** — todo vive en `page.tsx` y las secciones se navegan con scroll (#anclas).

### layout.tsx — El Envoltorio Global

El archivo `layout.tsx` en `src/app/` es especial: envuelve **todas las páginas**. Acá se definen cosas que son comunes a todo el sitio:

```tsx
// src/app/layout.tsx (simplificado)
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <SmoothScrollProvider>
          {children} {/* ← Acá se renderiza page.tsx */}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
```

- **Fuentes de Google** (Space Grotesk e Inter) se cargan acá
- Los **metadatos** (título, descripción para SEO) se definen acá
- El **SmoothScrollProvider** envuelve todo para que el scroll sea suave

### page.tsx — La Página Principal

```tsx
// src/app/page.tsx (simplificado)
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatementSection />
      <ValuesSection />
      <CtaSection />
      <ContactSection />
      <FooterSection />
    </main>
  );
}
```

Como ves, la página es simplemente una **composición de componentes**, uno debajo del otro.

### "use client" — ¿Qué significa?

Vas a ver `"use client"` al principio de muchos archivos. En Next.js hay dos tipos de componentes:

| Tipo                 | Cuándo se usa                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------- |
| **Server Component** | Por defecto. Se renderiza en el servidor. No puede usar `useState`, `useEffect`, ni eventos del navegador |
| **Client Component** | Se marca con `"use client"`. Puede usar hooks, animaciones, eventos del mouse, etc.                       |

**Regla práctica:** Si tu componente necesita interactividad (clicks, animaciones, estados que cambian), ponés `"use client"` en la primera línea.

---

## 7. TypeScript en 5 Minutos

No te asustes con TypeScript. Es JavaScript con anotaciones de tipos. Acá lo esencial:

### Tipos básicos

```typescript
// JavaScript normal
const nombre = "CEZ Solar";
const año = 1935;
const activo = true;

// TypeScript — le decís qué tipo es cada cosa
const nombre: string = "CEZ Solar";
const año: number = 1935;
const activo: boolean = true;
```

### Interfaces — Describir la forma de un objeto

```typescript
// Definís cómo debe ser un objeto
interface NavLink {
  label: string; // texto del link
  href: string; // URL a donde apunta
  isCta?: boolean; // el ? significa que es OPCIONAL
}

// Ahora TypeScript te avisa si te falta algo
const link: NavLink = {
  label: "Contacto",
  href: "#contacto",
  isCta: true,
};
```

### Props de componentes

```typescript
// Definís qué props acepta un componente
interface ButtonProps {
  children: React.ReactNode;   // lo que va dentro del botón
  variant?: 'primary' | 'secondary';  // solo permite estos valores
  onClick?: () => void;        // función opcional
}

const Button = ({ children, variant = 'primary', onClick }: ButtonProps) => {
  return <button onClick={onClick}>{children}</button>;
};
```

> **Tip:** Si TypeScript te tira un error rojo, leé el mensaje — casi siempre te dice exactamente qué falta o qué está mal.

---

## 8. Tailwind CSS — Estilos con Clases de Utilidad

En este proyecto usamos Tailwind CSS en vez de archivos `.css` separados. Las clases se aplican directamente en el `className`.

### Cheatsheet de clases más usadas

| CSS Tradicional           | Tailwind          | Qué hace                      |
| ------------------------- | ----------------- | ----------------------------- |
| `padding: 1rem`           | `p-4`             | Padding en todos los lados    |
| `padding-top: 2rem`       | `pt-8`            | Padding arriba                |
| `margin: 0 auto`          | `mx-auto`         | Centra horizontalmente        |
| `display: flex`           | `flex`            | Flexbox                       |
| `justify-content: center` | `justify-center`  | Centra items en eje principal |
| `align-items: center`     | `items-center`    | Centra items en eje cruzado   |
| `flex-direction: column`  | `flex-col`        | Dirección columna             |
| `gap: 1rem`               | `gap-4`           | Espacio entre items flex/grid |
| `width: 100%`             | `w-full`          | Ancho completo                |
| `max-width: 1280px`       | `max-w-7xl`       | Ancho máximo                  |
| `font-size: 1.5rem`       | `text-2xl`        | Tamaño de texto               |
| `font-weight: bold`       | `font-bold`       | Negrita                       |
| `color: white`            | `text-white`      | Color de texto                |
| `background-color: blue`  | `bg-blue-500`     | Color de fondo                |
| `border-radius: 0.5rem`   | `rounded-lg`      | Bordes redondeados            |
| `display: none`           | `hidden`          | Ocultar elemento              |
| `position: relative`      | `relative`        | Posición relativa             |
| `position: absolute`      | `absolute`        | Posición absoluta             |
| `overflow: hidden`        | `overflow-hidden` | Esconder lo que se desborda   |

### Responsive Design con Tailwind

Tailwind usa prefijos para pantallas de distinto tamaño. **Los estilos se aplican de móvil hacia arriba** (mobile-first):

```jsx
<h1 className="text-xl md:text-3xl lg:text-5xl">Título Responsive</h1>
```

| Prefijo | Pantalla        | Ancho mínimo |
| ------- | --------------- | ------------ |
| (nada)  | Móvil (default) | 0px          |
| `sm:`   | Tablet pequeña  | 640px        |
| `md:`   | Tablet          | 768px        |
| `lg:`   | Desktop         | 1024px       |
| `xl:`   | Desktop grande  | 1280px       |
| `2xl:`  | Ultra wide      | 1536px       |

### Colores del Proyecto en Tailwind

El proyecto define colores personalizados en `tailwind.config.ts`:

```jsx
<div className="bg-primary-main">     {/* Azul oscuro #0f2a44 */}
<div className="text-primary-contrast"> {/* Blanco crema #f4f6f0 */}
<div className="bg-secondary-orange">  {/* Naranja #d9772b */}
<div className="text-secondary-green">  {/* Verde #5f7d6a */}
```

> **Documentación completa:** [https://tailwindcss.com/docs](https://tailwindcss.com/docs) — Es excelente y tiene buscador.

---

## 9. Componentes React — Pensá en Bloques

### ¿Qué es un componente?

Un componente es una **función que devuelve JSX** (HTML dentro de JavaScript). Pensalo como un bloque de LEGO reutilizable.

```tsx
// components/ui/Badge.tsx
const Badge = ({ text }: { text: string }) => {
  return <span className="px-3 py-1 bg-secondary-orange text-white rounded-full text-sm">{text}</span>;
};

export default Badge;
```

### Props — Cómo le pasás datos a un componente

Las **props** son como los parámetros de una función. Permiten que un componente sea configurable:

```tsx
// Uso del componente
<Button variant="primary" size="lg">
  Contactar
</Button>;

// Dentro del componente, recibe esas props:
const Button = ({ variant, size, children }) => {
  // variant = "primary", size = "lg", children = "Contactar"
};
```

### Estado — Datos que cambian

`useState` es un **hook** de React que permite a un componente "recordar" datos que pueden cambiar:

```tsx
"use client";
import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);
  //     ^valor  ^función para cambiar el valor

  return <button onClick={() => setCount(count + 1)}>Clicks: {count}</button>;
};
```

### Diferencia entre `export default` y `export const`

```tsx
// export default — se importa SIN llaves
export default function MiComponente() { ... }
import MiComponente from "./MiComponente";

// export const — se importa CON llaves (named export)
export const MiComponente = () => { ... }
import { MiComponente } from "./MiComponente";
```

> En este proyecto usamos **named exports** (`export const`) por convención.

---

## 10. Arquitectura de Componentes del Proyecto

El proyecto organiza los componentes en categorías claras:

### `sections/` — Las secciones de la página

Cada archivo es una sección completa visible en la página:

| Componente      | Qué es                                            |
| --------------- | ------------------------------------------------- |
| `Hero.tsx`      | La primera sección con video de fondo y animación |
| `Statement.tsx` | Frase destacada / declaración de misión           |
| `About.tsx`     | Historia de la cooperativa y estadísticas         |
| `Values.tsx`    | Los valores/pilares de la organización            |
| `Cta.tsx`       | Call to Action — invita al usuario a actuar       |
| `Contact.tsx`   | Formulario de contacto e información              |
| `Footer.tsx`    | Pie de página con links y datos legales           |

### `ui/` — Componentes genéricos reutilizables

Son piezas pequeñas que se usan en múltiples lugares:

| Componente                   | Qué hace                                         |
| ---------------------------- | ------------------------------------------------ |
| `Button.tsx`                 | Botón configurable (primary, secondary, outline) |
| `Container.tsx`              | Contenedor centrado con ancho máximo             |
| `AnimatedCounter.tsx`        | Número que cuenta hacia arriba con animación     |
| `AnimatedText.tsx`           | Texto con animación de aparición                 |
| `VideoBackground.tsx`        | Video de fondo optimizado                        |
| `ScrollIndicator.tsx`        | Indicador de "scroll para ver más"               |
| `MagneticButton.tsx`         | Botón con efecto magnético al pasar el mouse     |
| `Input.tsx` / `Textarea.tsx` | Inputs estilizados para formularios              |

### `hero/` — Sub-componentes del Hero

El Hero es la sección más compleja, así que se dividió en partes:

| Componente        | Qué hace                                   |
| ----------------- | ------------------------------------------ |
| `HeroCurtain.tsx` | La "cortina" animada que se abre al cargar |
| `HeroSlide.tsx`   | Cada slide de contenido dentro del Hero    |
| `HeroStats.tsx`   | Las estadísticas con contadores animados   |

### `layout/` — Componentes de estructura

| Componente   | Qué hace                          |
| ------------ | --------------------------------- |
| `Navbar.tsx` | Barra de navegación fija superior |
| `Loader.tsx` | Pantalla de carga inicial         |

### Barrel Files (`index.ts`)

En varias carpetas vas a ver un archivo `index.ts`. Este patrón se llama **barrel file** y simplifica las importaciones:

```typescript
// Sin barrel file — importaciones largas
import { HeroCurtain } from "@/components/hero/HeroCurtain";
import { HeroSlide } from "@/components/hero/HeroSlide";
import { HeroStats } from "@/components/hero/HeroStats";

// Con barrel file — todo desde un solo lugar
import { HeroCurtain, HeroSlide, HeroStats } from "@/components/hero";
```

El `index.ts` simplemente re-exporta:

```typescript
// components/hero/index.ts
export { HeroCurtain } from "./HeroCurtain";
export { HeroSlide } from "./HeroSlide";
export { HeroStats } from "./HeroStats";
```

---

## 11. Sistema de Configuración Centralizada

Una de las cosas más importantes del proyecto es que **todo el contenido y estilos están centralizados** en la carpeta `src/config/`. Esto significa que para cambiar textos, colores o configuración, generalmente no necesitás tocar los componentes.

### `content.config.ts` — Todo el contenido del sitio

```typescript
// src/config/content.config.ts
export const siteContent = {
  metadata: {
    title: "CEZ Solar | Central Energética Zárate",
    description: "Generación de energía renovable...",
  },
  navigation: {
    links: [
      { label: "Inicio", href: "#inicio" },
      { label: "El Proyecto", href: "#proyecto" },
      // ...
    ],
  },
  hero: {
    backgroundVideo: "/videos/Solar_Farm_Video.mp4",
    slides: [
      {
        id: "intro",
        title: "Energía es\nconocimiento.",
        description: "Una decisión estratégica...",
      },
    ],
  },
  // ... más secciones
};
```

**¿Querés cambiar un texto?** Editá `content.config.ts` y listo.

### `theme.config.ts` — Colores, tipografías, espaciado

```typescript
// src/config/theme.config.ts
export const themeConfig = {
  colors: {
    primary: {
      main: "#0f2a44",      // Azul oscuro (principal)
      contrast: "#f4f6f0",  // Blanco crema (contraste)
    },
    secondary: {
      orange: "#d9772b",    // Naranja (acento)
      green: "#5f7d6a",     // Verde (secundario)
    },
  },
  typography: { ... },
  spacing: { ... },
  shadows: { ... },
  animations: { ... },
  // ...
};
```

### Cómo se usan en los componentes

```tsx
import { siteContent, themeConfig } from "@/config";

const MiComponente = () => {
  const { colors } = themeConfig;
  const { hero } = siteContent;

  return (
    <div style={{ color: colors.primary.main }}>
      <h1>{hero.slides[0].title}</h1>
    </div>
  );
};
```

> **El `@/` es un alias** que apunta a `src/`. Así que `@/config` es lo mismo que `src/config`. Está configurado en `tsconfig.json`.

---

## 12. Animaciones (GSAP y Framer Motion)

El proyecto usa dos librerías de animación:

### Framer Motion — Animaciones declarativas (más simples)

Se usa para animaciones sencillas directamente en el JSX:

```tsx
import { motion } from "framer-motion";

// El div aparece con fade in desde abajo
<motion.div
  initial={{ opacity: 0, y: 40 }} // Estado inicial
  animate={{ opacity: 1, y: 0 }} // Estado final
  transition={{ duration: 0.8 }} // Duración
>
  Contenido animado
</motion.div>;
```

**Usado en:** `Statement.tsx`, `Navbar.tsx`, y componentes que necesitan animaciones simples de entrada/salida.

### GSAP — Animaciones complejas y scroll

GSAP es más poderoso y se usa para animaciones complejas, especialmente las que dependen del scroll:

```typescript
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Animar un elemento cuando entra en pantalla
gsap.from(element, {
  opacity: 0,
  y: 60,
  duration: 1,
  scrollTrigger: {
    trigger: element, // elemento que dispara la animación
    start: "top 85%", // cuándo empieza (cuando el top del elemento llega al 85% del viewport)
    toggleActions: "play none none reverse",
  },
});
```

**Usado en:** `Hero.tsx` (toda la secuencia de scroll), `animations.ts` (funciones reutilizables).

### `lib/animations.ts` — Funciones de animación reutilizables

El archivo contiene funciones que podés reutilizar en cualquier componente:

- `revealText()` — Texto que aparece desde abajo
- `fadeInUp()` — Elemento que aparece con fade + movimiento hacia arriba
- `parallaxScroll()` — Efecto parallax al hacer scroll
- `scaleOnScroll()` — Elemento que escala al entrar en vista

---

## 13. Hooks Personalizados

Los hooks son funciones que encapsulan lógica reutilizable. Empiezan siempre con `use`.

### `useLoaderProgress`

Simula una barra de progreso para la carga inicial:

```tsx
const { progress, loadingComplete } = useLoaderProgress();
// progress: número de 0 a 100
// loadingComplete: true/false
```

### `useHeroScroll`

Maneja toda la lógica compleja de scroll del Hero (animación de cortina, transición de slides, etc.). Es el hook más complejo del proyecto — abstrae la lógica de GSAP para que el componente `Hero.tsx` sea más limpio.

### Smooth Scroll — `useSmoothScroll`

Usa la librería **Lenis** para hacer que el scroll de toda la página sea suave y fluido (en vez del scroll "jarky" nativo del navegador).

---

## 14. Cómo Agregar o Modificar Contenido

### Cambiar un texto

1. Abrí `src/config/content.config.ts`
2. Buscá la sección que querés modificar
3. Cambiá el texto
4. Guardá ← el navegador se actualiza solo

**Ejemplo: Cambiar el título del Hero**

```typescript
// Antes
title: "Energía es\nconocimiento.\nConocimiento\nes poder.",

// Después
title: "El futuro es\nla energía\nrenovable.",
```

> El `\n` es un salto de línea.

### Cambiar un color

1. Abrí `src/config/theme.config.ts`
2. Modificá el valor hexadecimal del color
3. Guardá

### Agregar una imagen

1. Poné el archivo en `public/images/`
2. Referencialo en el código como `/images/mi-imagen.jpg` (sin `public` en la ruta)

### Agregar un video

1. Poné el archivo en `public/videos/`
2. Referencialo como `/videos/mi-video.mp4`

---

## 15. Cómo Crear un Componente Nuevo

### Paso a paso

1. **Creá el archivo** en la carpeta correcta de `src/components/`:
   - ¿Es una sección de la página? → `sections/`
   - ¿Es un elemento de UI reutilizable? → `ui/`
   - ¿Es parte del layout general? → `layout/`

2. **Escribí el componente:**

```tsx
// src/components/sections/NuevaSeccion.tsx
"use client"; // Solo si necesitás interactividad

import { themeConfig, siteContent } from "@/config";

export const NuevaSeccion = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-8" style={{ color: themeConfig.colors.primary.main }}>
          Mi Nueva Sección
        </h2>
        <p className="text-lg" style={{ color: themeConfig.colors.text.secondary }}>
          Contenido de la sección...
        </p>
      </div>
    </section>
  );
};
```

3. **Importalo y usalo** en `src/app/page.tsx`:

```tsx
import { NuevaSeccion } from "@/components/sections/NuevaSeccion";

export default function Home() {
  return (
    <main>
      <Hero />
      <StatementSection />
      <NuevaSeccion /> {/* ← Tu nueva sección */}
      <ValuesSection />
      {/* ... */}
    </main>
  );
}
```

---

## 16. shadcn/ui — Componentes de UI Pre-construidos

El proyecto está configurado para usar **[shadcn/ui](https://ui.shadcn.com/)**, una colección de componentes de UI que podés agregar según necesites.

### Agregar un componente de shadcn/ui

```bash
npx shadcn@latest add button
npx shadcn@latest add dialog
npx shadcn@latest add dropdown-menu
```

Esto genera el componente directamente en tu proyecto (en `src/components/ui/`), lo cual te permite personalizarlo libremente.

> **No es una librería que se importa** — los componentes se copian a tu proyecto y son tuyos para modificar.

---

## 17. Archivos de Configuración del Proyecto

| Archivo              | Qué configura                                                                     |
| -------------------- | --------------------------------------------------------------------------------- |
| `package.json`       | Dependencias del proyecto y scripts (`npm run dev`, etc.)                         |
| `next.config.ts`     | Configuración de Next.js (formatos de imagen, headers para cache de videos, etc.) |
| `tsconfig.json`      | Configuración de TypeScript (target ES2020, alias `@/` → `src/`, etc.)            |
| `tailwind.config.ts` | Colores personalizados, fuentes, breakpoints para Tailwind                        |
| `postcss.config.js`  | Configuración de PostCSS (necesario para que Tailwind funcione)                   |
| `components.json`    | Configuración de shadcn/ui (estilo, alias, etc.)                                  |

### El alias `@/`

En `tsconfig.json` tenemos configurado:

```json
{
  "paths": {
    "@/*": ["./src/*"]
  }
}
```

Esto permite escribir imports más limpios:

```typescript
// En vez de esto (rutas relativas que se vuelven un lío):
import { Button } from "../../../components/ui/Button";

// Escribís esto (siempre desde src/):
import { Button } from "@/components/ui/Button";
```

---

## 18. Convenciones y Buenas Prácticas

### Nomenclatura de archivos

- **Componentes:** PascalCase → `MiComponente.tsx`
- **Hooks:** camelCase con prefijo `use` → `useHeroScroll.ts`
- **Utilidades:** camelCase → `animations.ts`
- **Configuración:** kebab-case → `content.config.ts`

### Estructura de un componente

```tsx
"use client"; // 1. Directiva (si es necesaria)

// 2. Imports
import { useState } from "react";
import { themeConfig, siteContent } from "@/config";

// 3. Interfaces/Types
interface MiComponenteProps {
  titulo: string;
  activo?: boolean;
}

// 4. El componente
export const MiComponente = ({ titulo, activo = false }: MiComponenteProps) => {
  // 5. Hooks y estado
  const [count, setCount] = useState(0);

  // 6. Funciones auxiliares
  const handleClick = () => setCount(count + 1);

  // 7. JSX
  return (
    <div>
      <h2>{titulo}</h2>
      <button onClick={handleClick}>Click ({count})</button>
    </div>
  );
};
```

### Reglas de oro

1. **No dupliques textos** — Si un texto aparece en la UI, ponelo en `content.config.ts`
2. **No hardcodees colores** — Usá `themeConfig.colors` o las clases de Tailwind del tema
3. **Componentizá** — Si un bloque de JSX se repite, convertilo en su propio componente
4. **Nombres descriptivos** — `handleSubmit` es mejor que `fn1`
5. **Un componente = un archivo** — Cada componente vive en su propio archivo `.tsx`

---

## 19. Flujo de Trabajo con Git

### Comandos básicos

```bash
# Ver qué archivos cambiaste
git status

# Agregar cambios al "staging area"
git add .                    # todos los archivos
git add src/components/...   # un archivo específico

# Crear un commit (snapshot de tus cambios)
git commit -m "feat: agrega sección de testimonios"

# Subir tus cambios al repositorio remoto
git push

# Traer los cambios del repositorio remoto
git pull
```

### Convención de mensajes de commit

Usamos el formato: `tipo: descripción breve`

| Tipo       | Cuándo                                               |
| ---------- | ---------------------------------------------------- |
| `feat`     | Nueva funcionalidad                                  |
| `fix`      | Corrección de un bug                                 |
| `style`    | Cambios de estilo que no afectan lógica              |
| `refactor` | Reestructuración de código sin cambiar funcionalidad |
| `docs`     | Cambios en documentación                             |
| `chore`    | Tareas de mantenimiento (actualizar deps, etc)       |

**Ejemplos:**

```bash
git commit -m "feat: agrega formulario de contacto"
git commit -m "fix: corrige navbar en mobile"
git commit -m "style: ajusta espaciado en sección Values"
git commit -m "docs: actualiza README"
```

### Flujo recomendado

1. Antes de empezar a trabajar: `git pull` (traé los últimos cambios)
2. Hacé tus modificaciones
3. `git add .`
4. `git commit -m "tipo: descripción"`
5. `git push`

---

## 20. Recursos para Seguir Aprendiendo

### React

- [Tutorial oficial de React](https://react.dev/learn) — Interactivo y en inglés
- [React en español (Midudev)](https://www.youtube.com/playlist?list=PLUofhDIg_38q4D0xNWp7FEHOTcZRWJW-e) — Videos en YouTube

### Next.js

- [Documentación oficial de Next.js](https://nextjs.org/docs) — Muy completa
- [Next.js App Router tutorial](https://nextjs.org/learn) — Tutorial paso a paso

### TypeScript

- [TypeScript para principiantes](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html) — Guía oficial de 5 minutos

### Tailwind CSS

- [Documentación de Tailwind](https://tailwindcss.com/docs) — Excelente con buscador
- [Tailwind Cheat Sheet](https://nerdcave.com/tailwind-cheat-sheet) — Referencia rápida

### GSAP

- [GSAP Getting Started](https://gsap.com/docs/v3/GSAP/) — Documentación oficial
- [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) — Plugin de scroll

### Framer Motion

- [Framer Motion Docs](https://www.framer.com/motion/) — Guía oficial

### Git

- [Git - La guía sencilla](https://rogerdudler.github.io/git-guide/index.es.html) — En español
- [Git Handbook (GitHub)](https://guides.github.com/introduction/git-handbook/) — Conceptos básicos

---

## 21. Problemas Frecuentes

### "No se reconoce el comando npm/node"

Node.js no se instaló correctamente o no se agregó al PATH del sistema. Reinstalá Node.js y asegurate de marcar la opción "Add to PATH" durante la instalación. Después cerrá y volvé a abrir la terminal.

### "Error: Module not found"

Probablemente no instalaste las dependencias. Ejecutá:

```bash
npm install
```

### "Port 3000 is already in use"

Otra aplicación está usando el puerto 3000. Opciones:

```bash
# Opción 1: Usar otro puerto
npx next dev -p 3001

# Opción 2: Cerrar lo que esté usando el puerto 3000
# (en Windows, cerrá la terminal/app que lo esté usando)
```

### "Error de TypeScript al buildear"

Ejecutá `npm run type-check` para ver los errores específicos. TypeScript te dice exactamente qué línea y qué archivo tiene el problema.

### Los estilos de Tailwind no se aplican

1. Verificá que el servidor esté corriendo (`npm run dev`)
2. Verificá que la clase esté bien escrita (sin errores de tipeo)
3. Las clases dinámicas no funcionan en Tailwind. **No hagas esto:**

   ```jsx
   // ❌ MAL — Tailwind no puede detectar clases dinámicas
   className={`text-${color}-500`}

   // ✅ BIEN — Usá la clase completa
   className={color === "red" ? "text-red-500" : "text-blue-500"}
   ```

### GSAP: "Cannot read properties of null"

Casi siempre significa que el `ref` del elemento es `null` cuando la animación intenta ejecutarse. Asegurate de que las animaciones se ejecuten dentro de un `useEffect` (que se ejecuta después de que el DOM existe).

---

## Paleta de Colores del Proyecto

| Color                   | Hex       | Uso                                 |
| ----------------------- | --------- | ----------------------------------- |
| Azul oscuro (primary)   | `#0f2a44` | Color principal, textos, fondos     |
| Blanco crema (contrast) | `#f4f6f0` | Fondos claros, texto sobre oscuro   |
| Naranja (accent)        | `#d9772b` | CTAs, acentos, elementos destacados |
| Verde (secondary)       | `#5f7d6a` | Textos secundarios, badges          |

---

## Tecnologías Principales

| Tecnología    | Versión | Rol                                              |
| ------------- | ------- | ------------------------------------------------ |
| Next.js       | 15.x    | Framework React con SSR y routing                |
| React         | 18.x    | Librería para construir interfaces               |
| TypeScript    | 5.x     | Tipado estático sobre JavaScript                 |
| Tailwind CSS  | 3.x     | Framework CSS utility-first                      |
| GSAP          | 3.x     | Animaciones avanzadas y scroll-based             |
| Framer Motion | 11.x    | Animaciones declarativas para React              |
| Lenis         | 1.x     | Smooth scroll suave para toda la página          |
| Lucide React  | -       | Librería de iconos SVG                           |
| shadcn/ui     | -       | Componentes UI pre-construidos y personalizables |

---

> **¿Tenés dudas?** Revisá esta documentación, consultá los recursos de aprendizaje, y no dudes en preguntar. ¡La mejor forma de aprender es leyendo el código y experimentando!
