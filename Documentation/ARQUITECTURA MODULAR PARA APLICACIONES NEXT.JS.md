# PROMPT MAESTRO: ARQUITECTURA MODULAR PARA APLICACIONES NEXT.JS

## FILOSOFÍA ARQUITECTURAL

### Principio Central: Configuration-Driven Development (CDD)

**Separación absoluta entre tres capas fundamentales**:

1. **CONFIGURACIÓN** - Single source of truth para contenido, diseño y comportamiento
2. **LÓGICA** - Componentes puros que reciben configuración como props
3. **PRESENTACIÓN** - UI components sin conocimiento del contexto de negocio

**Regla de Oro**: Si un valor puede cambiar según el proyecto, cliente o marca → debe estar en configuración.

---

## ESTRUCTURA DE CARPETAS

```
/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── layout.tsx               # Root layout
│   │   ├── page.tsx                 # Home page
│   │   ├── globals.css              # Global styles
│   │   └── [route]/                 # Additional routes
│   │
│   ├── components/
│   │   ├── ui/                      # Reusable UI primitives
│   │   │   ├── Button.tsx           # Generic button with prop overrides
│   │   │   ├── Card.tsx             # Generic card component
│   │   │   ├── Container.tsx        # Layout wrapper
│   │   │   ├── Input.tsx            # Form input
│   │   │   ├── Textarea.tsx         # Form textarea
│   │   │   └── ...                  # Other primitives
│   │   │
│   │   ├── sections/                # Page sections (config consumers)
│   │   │   ├── Hero.tsx             # ALWAYS imports configs
│   │   │   ├── Features.tsx         # ALWAYS imports configs
│   │   │   ├── Contact.tsx          # ALWAYS imports configs
│   │   │   └── Footer.tsx           # ALWAYS imports configs
│   │   │
│   │   ├── providers/               # Context providers
│   │   │   ├── ThemeProvider.tsx
│   │   │   └── ...
│   │   │
│   │   └── shared/                  # Shared complex components
│   │       ├── Navigation.tsx
│   │       └── ...
│   │
│   ├── config/                      # ⭐ CONFIGURATION LAYER
│   │   ├── content.config.ts        # ALL text content
│   │   ├── theme.config.ts          # ALL design tokens
│   │   ├── routes.config.ts         # Route definitions
│   │   ├── seo.config.ts            # SEO metadata
│   │   └── index.ts                 # Centralized exports
│   │
│   ├── lib/                         # Utilities and helpers
│   │   ├── animations.ts            # GSAP/animation utilities
│   │   ├── smoothScroll.ts          # Scroll behavior
│   │   ├── utils.ts                 # Generic helpers
│   │   └── validation.ts            # Form validation
│   │
│   ├── hooks/                       # Custom React hooks
│   │   ├── useMediaQuery.ts
│   │   ├── useIntersectionObserver.ts
│   │   └── ...
│   │
│   ├── types/                       # TypeScript definitions
│   │   ├── config.types.ts
│   │   ├── component.types.ts
│   │   └── index.ts
│   │
│   └── styles/                      # Additional styles
│       ├── variables.css            # CSS custom properties
│       └── animations.css           # Keyframe animations
│
├── public/                          # Static assets
│   ├── images/
│   ├── videos/
│   ├── fonts/
│   └── icons/
│
├── .env.local                       # Environment variables
├── next.config.js                   # Next.js configuration
├── tailwind.config.js              # Tailwind (opcional)
├── tsconfig.json                   # TypeScript config
└── package.json
```

---

## LAYER 1: CONFIGURACIÓN

### /config/theme.config.ts

**Propósito**: Centralizar TODOS los design tokens del proyecto.

**Estructura requerida**:

```typescript
export const themeConfig = {
  colors: {
    primary: { /* brand colors */ },
    secondary: { /* accent colors */ },
    text: { /* text variations */ },
    background: { /* surfaces */ },
    border: { /* dividers */ },
    status: { /* success, error, warning */ }
  },
  
  typography: {
    fonts: { /* font families */ },
    sizes: { /* xs, sm, base, lg, xl, 2xl... */ },
    weights: { /* light, normal, medium, bold */ },
    lineHeights: { /* tight, normal, relaxed */ }
  },
  
  spacing: {
    /* xs, sm, md, lg, xl, 2xl, 3xl, 4xl */
  },
  
  borderRadius: {
    /* sm, md, lg, xl, full */
  },
  
  shadows: {
    /* sm, md, lg, xl */
  },
  
  gradients: {
    /* predefined gradients */
  },
  
  animations: {
    durations: { /* fast, normal, slow */ },
    easings: { /* easeIn, easeOut, easeInOut */ }
  },
  
  breakpoints: {
    /* sm, md, lg, xl, 2xl */
  },
  
  zIndex: {
    /* base, dropdown, sticky, modal, cursor */
  }
} as const;

export type ThemeConfig = typeof themeConfig;
```

**Reglas**:
- ✅ Valores en unidades CSS estándar (px, rem, %)
- ✅ Colors en HEX, RGB y RGBA cuando necesario
- ✅ `as const` para inferencia TypeScript estricta
- ❌ NUNCA hardcodear estos valores en componentes

---

### /config/content.config.ts

**Propósito**: Centralizar TODO el contenido textual y URLs.

**Estructura requerida**:

```typescript
export const siteContent = {
  metadata: {
    title: string,
    description: string,
    keywords: string,
    ogImage: string,
    // ... otros meta tags
  },
  
  navigation: {
    logo: { src, alt, width, height },
    links: [{ label, href }]
  },
  
  // Una sección por cada section del sitio
  sectionName: {
    title: string,
    subtitle?: string,
    content: string | string[],
    cta?: { text, href },
    items?: Array<{
      // estructura específica de items
    }>
  },
  
  footer: {
    // contenido del footer
  },
  
  forms: {
    // labels, placeholders, mensajes
  }
} as const;

export type SiteContent = typeof siteContent;
```

**Reglas**:
- ✅ Organizar por secciones de la página
- ✅ Arrays para listas de items
- ✅ Objetos anidados para estructuras complejas
- ✅ URLs completas para links externos
- ❌ NUNCA texto hardcodeado en sections/

---

### /config/index.ts

**Propósito**: Exportación centralizada de todas las configs.

```typescript
export { themeConfig } from './theme.config';
export { siteContent } from './content.config';
export { routesConfig } from './routes.config';
export { seoConfig } from './seo.config';

export type { ThemeConfig } from './theme.config';
export type { SiteContent } from './content.config';
```

---

## LAYER 2: COMPONENTES UI (Primitivos)

### Ubicación: /components/ui/

**Propósito**: Componentes reutilizables sin conocimiento del negocio.

### Patrón de diseño obligatorio:

```typescript
interface ComponentProps {
  children?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  
  // Props de override OPCIONALES
  customBgColor?: string;
  customTextColor?: string;
  customBorderColor?: string;
  
  className?: string;
  style?: React.CSSProperties;
}

export const Component = ({
  variant = 'primary',
  size = 'md',
  customBgColor,
  customTextColor,
  className = '',
  ...props
}: ComponentProps) => {
  // 1. Importar theme
  const { colors, spacing, typography } = themeConfig;
  
  // 2. Calcular valores con fallback a theme
  const bgColor = customBgColor || (
    variant === 'primary' ? colors.primary.main :
    variant === 'secondary' ? colors.secondary.main :
    'transparent'
  );
  
  const textColor = customTextColor || colors.text.primary;
  
  // 3. Construir estilos usando theme + overrides
  const baseStyles = {
    backgroundColor: bgColor,
    color: textColor,
    padding: spacing[size],
    fontSize: typography.sizes[size],
    fontFamily: typography.fonts.body,
    borderRadius: borderRadius.md,
    transition: animations.durations.normal
  };
  
  // 4. Renderizar con estilos computados
  return (
    <element style={baseStyles} className={className} {...props}>
      {children}
    </element>
  );
};
```

### Reglas para UI Components:

1. **Siempre importar `themeConfig`** para valores default
2. **Aceptar props de override opcionales** para flexibilidad
3. **Nunca hardcodear** colores, spacing, typography
4. **Usar `style={{}}` inline** para precisión de valores del theme
5. **Permitir `className`** para Tailwind utilities adicionales
6. **TypeScript estricto** con interfaces explícitas

---

## LAYER 3: SECCIONES (Consumidores de Config)

### Ubicación: /components/sections/

**Propósito**: Secciones de página que SIEMPRE usan configuración.

### Patrón obligatorio:

```typescript
'use client'; // Si usa hooks o interactividad

import { siteContent, themeConfig } from '@/config';
import { UIComponent } from '@/components/ui/UIComponent';
import { Container } from '@/components/ui/Container';
import { motion } from 'framer-motion'; // opcional

export const SectionName = () => {
  // 1. Destructurar configs necesarias
  const { sectionName } = siteContent;
  const { colors, spacing, typography } = themeConfig;
  
  // 2. Lógica de la sección (estado, efectos)
  // ...
  
  // 3. Renderizar usando SOLO valores de config
  return (
    <section
      id="section-id"
      style={{
        backgroundColor: colors.background.light,
        paddingTop: spacing['4xl'],
        paddingBottom: spacing['4xl']
      }}
    >
      <Container>
        <h2 style={{
          color: colors.primary.main,
          fontSize: typography.sizes['4xl'],
          fontFamily: typography.fonts.display,
          marginBottom: spacing.lg
        }}>
          {sectionName.title}
        </h2>
        
        <p style={{
          color: colors.text.primary,
          fontSize: typography.sizes.lg,
          fontFamily: typography.fonts.body
        }}>
          {sectionName.subtitle}
        </p>
        
        <UIComponent
          customBgColor={colors.primary.main}
          customTextColor={colors.text.light}
        >
          {sectionName.cta.text}
        </UIComponent>
      </Container>
    </section>
  );
};
```

### Reglas CRÍTICAS para Sections:

1. ✅ **SIEMPRE** importar `siteContent` y `themeConfig`
2. ✅ **TODO el texto** viene de `siteContent`
3. ✅ **TODOS los estilos** vienen de `themeConfig`
4. ✅ Pasar valores del theme como props a UI components
5. ❌ **CERO** valores hardcodeados permitidos
6. ❌ **NUNCA** texto literal en JSX
7. ❌ **NUNCA** colores en formato `#hex` o `rgb()` inline

---

## ANIMACIONES Y PERFORMANCE

### /lib/animations.ts

**Propósito**: Utilidades reutilizables para animaciones.

**Stack recomendado**:
- **GSAP 3+** con ScrollTrigger para scroll animations
- **Framer Motion** para micro-interacciones React
- **Lenis** para smooth scroll

**Patrón de utilidades**:

```typescript
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Exportar funciones reutilizables
export const fadeInUp = (element: string | HTMLElement, options = {}) => {
  return gsap.from(element, {
    y: 60,
    opacity: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 85%',
      toggleActions: 'play none none reverse'
    },
    ...options
  });
};

export const parallaxScroll = (element: string | HTMLElement, speed = 0.5) => {
  return gsap.to(element, {
    y: () => -ScrollTrigger.maxScroll(window) * speed,
    ease: 'none',
    scrollTrigger: {
      start: 0,
      end: 'max',
      invalidateOnRefresh: true,
      scrub: 0
    }
  });
};

// ... más utilidades
```

### Performance Guidelines:

1. **Lazy loading** de videos y imágenes pesadas
2. **Code splitting** por ruta con Next.js dynamic imports
3. **Animaciones en RAF** (requestAnimationFrame) para smoothness
4. **will-change CSS** solo cuando sea necesario
5. **Intersection Observer** para trigger de animaciones
6. **Debounce/Throttle** en scroll/resize listeners
7. **GPU acceleration** con `transform` y `opacity`

---

## TYPESCRIPT Y TYPE SAFETY

### Principios:

1. **Strict mode** activado en tsconfig.json
2. **Inferencia automática** usando `as const` en configs
3. **Interfaces explícitas** para props de componentes
4. **Type exports** desde configs para reutilización
5. **No any permitido** (usar `unknown` si es necesario)

### Ejemplo de tipado de configs:

```typescript
// config/theme.config.ts
export const themeConfig = {
  colors: {
    primary: { main: '#000000' }
  }
} as const;

export type ThemeConfig = typeof themeConfig;

// Uso en componente
import type { ThemeConfig } from '@/config';

const getColor = (theme: ThemeConfig, path: string) => {
  // TypeScript infiere estructura completa
  return theme.colors.primary.main; // ✅ autocomplete
};
```

---

## RESPONSIVE DESIGN

### Estrategia mobile-first:

```typescript
// themeConfig.breakpoints
breakpoints: {
  sm: '640px',   // Móvil grande
  md: '768px',   // Tablet
  lg: '1024px',  // Desktop pequeño
  xl: '1280px',  // Desktop estándar
  '2xl': '1536px' // Desktop grande
}

// Uso en componentes
const responsiveStyles = {
  fontSize: 'clamp(1rem, 2vw, 1.5rem)', // Fluid typography
  padding: `clamp(${spacing.md}, 4vw, ${spacing['2xl']})`
};
```

### Media queries pattern:

```typescript
// Hook personalizado
const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(false);
  
  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    
    const listener = () => setMatches(media.matches);
    media.addEventListener('change', listener);
    
    return () => media.removeEventListener('change', listener);
  }, [query]);
  
  return matches;
};

// Uso
const isMobile = useMediaQuery(`(max-width: ${breakpoints.md})`);
```

---

## FORMS Y VALIDACIÓN

### Patrón recomendado:

```typescript
// lib/validation.ts
export const validators = {
  required: (value: string) => value.trim() !== '',
  email: (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
  minLength: (min: number) => (value: string) => value.length >= min,
  // ... más validadores
};

// Hook de formulario
const useForm = (initialValues: Record<string, any>) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const validate = (rules: Record<string, Function[]>) => {
    const newErrors: Record<string, string> = {};
    
    Object.keys(rules).forEach(field => {
      for (const rule of rules[field]) {
        if (!rule(values[field])) {
          newErrors[field] = 'Error message';
          break;
        }
      }
    });
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  return { values, setValues, errors, validate };
};
```

---

## SEO Y METADATA

### /config/seo.config.ts

```typescript
export const seoConfig = {
  defaultTitle: 'Site Title',
  titleTemplate: '%s | Site Name',
  defaultDescription: 'Site description',
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: 'https://site.com',
    site_name: 'Site Name',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630 }]
  },
  twitter: {
    handle: '@handle',
    site: '@site',
    cardType: 'summary_large_image'
  }
};
```

### Uso en layout.tsx:

```typescript
import type { Metadata } from 'next';
import { seoConfig } from '@/config';

export const metadata: Metadata = {
  title: seoConfig.defaultTitle,
  description: seoConfig.defaultDescription,
  openGraph: seoConfig.openGraph,
  // ... resto de metadata
};
```

---

## ESTRUCTURA DE PÁGINA TÍPICA

```typescript
// app/page.tsx
import { Section1 } from '@/components/sections/Section1';
import { Section2 } from '@/components/sections/Section2';
import { Section3 } from '@/components/sections/Section3';
import { Footer } from '@/components/sections/Footer';

export default function Page() {
  return (
    <main>
      <Section1 />
      <Section2 />
      <Section3 />
      <Footer />
    </main>
  );
}
```

**Características**:
- Composición simple de secciones
- Cada sección auto-contenida
- Zero lógica en el page component
- Fácil reordenamiento

---

## TESTING DE MODULARIDAD

### Checklist de validación:

```bash
# 1. Buscar valores hardcodeados
grep -r "#[0-9A-Fa-f]\{6\}" src/components/sections/
grep -r "rgb(" src/components/sections/
grep -r "rgba(" src/components/sections/

# 2. Buscar texto hardcodeado (strings largos)
grep -r '"[A-Z][a-z]\{20,\}"' src/components/sections/

# 3. Verificar imports de config
grep -L "from '@/config'" src/components/sections/*.tsx
```

### Debe retornar 0 resultados en sections/

---

## MIGRACIÓN DE PROYECTO EXISTENTE

### Proceso paso a paso:

1. **Audit phase** - Identificar todos los valores customizables
2. **Config creation** - Crear theme.config.ts y content.config.ts
3. **Extract values** - Mover valores a configs
4. **Refactor components** - Actualizar para usar configs
5. **Type safety** - Agregar tipos TypeScript
6. **Test** - Verificar funcionamiento
7. **Document** - README con estructura

---

## MANTENIMIENTO Y ESCALABILIDAD

### Reglas de crecimiento:

1. **Nueva feature** → Primero actualizar configs, luego crear componentes
2. **Nueva sección** → Siempre usar patrón de sections/
3. **Nuevo componente** → Verificar si puede ser UI primitive reutilizable
4. **Nueva animación** → Agregar utilidad a lib/animations.ts
5. **Nuevo tema** → Duplicar theme.config con nuevos valores

### Multi-tenancy / White label:

```typescript
// config/themes/brand-a.theme.ts
export const brandATheme = { /* theme config */ };

// config/themes/brand-b.theme.ts
export const brandBTheme = { /* theme config */ };

// config/index.ts
const BRAND = process.env.NEXT_PUBLIC_BRAND || 'default';
export const themeConfig = BRAND === 'brand-a' ? brandATheme : brandBTheme;
```

---

## OPTIMIZACIONES FINALES

### Performance checklist:

- [ ] Images con Next/Image y blur placeholders
- [ ] Videos con lazy loading y poster frames
- [ ] Fonts con `next/font` optimization
- [ ] Lighthouse score 90+ en todas las métricas
- [ ] Bundle size analysis con `@next/bundle-analyzer`
- [ ] Critical CSS inlined
- [ ] Non-critical CSS/JS deferred
- [ ] Service Worker para caching (opcional)

### Accessibility checklist:

- [ ] Semantic HTML tags
- [ ] ARIA labels donde necesario
- [ ] Keyboard navigation funcional
- [ ] Focus states visibles
- [ ] Color contrast WCAG AA mínimo
- [ ] Alt text en todas las imágenes
- [ ] Form labels asociados correctamente

---

## DOCUMENTACIÓN REQUERIDA

### README.md debe incluir:

```markdown
# Project Name

## Architecture
- Configuration-driven design
- Modular component system
- TypeScript strict mode

## Configuration
- `/config/theme.config.ts` - Design tokens
- `/config/content.config.ts` - Site content
- `/config/seo.config.ts` - SEO metadata

## Development
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run lint` - Linting

## Customization
1. Update theme in `/config/theme.config.ts`
2. Update content in `/config/content.config.ts`
3. Changes auto-apply to all components

## Component Guidelines
- UI components: Generic, accept props
- Sections: Always import configs
- Never hardcode values
```

---

## COMANDOS ÚTILES

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "audit:hardcoded": "grep -r '#[0-9A-Fa-f]{6}' src/components/sections/",
    "audit:text": "grep -r '\"[A-Z]' src/components/sections/"
  }
}
```

---

## ERRORES COMUNES A EVITAR

❌ **Hardcodear valores en sections**
```typescript
// MAL
<div style={{ color: '#FF5733' }}>
```

✅ **Usar configuración**
```typescript
// BIEN
<div style={{ color: themeConfig.colors.primary.main }}>
```

---

❌ **Texto literal en componentes**
```typescript
// MAL
<h1>Bienvenido a nuestro sitio</h1>
```

✅ **Usar content config**
```typescript
// BIEN
<h1>{siteContent.hero.title}</h1>
```

---

❌ **Componentes UI con conocimiento del negocio**
```typescript
// MAL - Button.tsx
const Button = () => {
  const { colors } = themeConfig;
  return <button style={{ color: colors.primary.main }}>Submit</button>;
};
```

✅ **Componentes UI agnósticos**
```typescript
// BIEN - Button.tsx
const Button = ({ customColor, children }) => {
  return <button style={{ color: customColor }}>{children}</button>;
};
```

---

## CONCLUSIÓN

Este prompt define una arquitectura **escalable**, **mantenible** y **reutilizable** para proyectos Next.js que permite:

1. ✅ Cambiar todo el diseño editando un solo archivo
2. ✅ Actualizar contenido sin tocar componentes
3. ✅ Reutilizar componentes entre proyectos
4. ✅ Onboarding rápido de nuevos desarrolladores
5. ✅ Testing y QA simplificados
6. ✅ White-labeling sin esfuerzo
7. ✅ Type safety completo con TypeScript
8. ✅ Performance optimizado por defecto

**La clave del éxito**: Disciplina en seguir el patrón de separación entre configuración y lógica desde el inicio del proyecto.