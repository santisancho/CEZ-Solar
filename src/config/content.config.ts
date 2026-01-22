export const siteContent = {
  metadata: {
    title: "PFZ Solar | Parque Fotovoltaico Zárate",
    description:
      "Energía solar integrada al sistema eléctrico. Previsibilidad, estabilidad y cumplimiento normativo para empresas que planifican a largo plazo.",
    keywords: "energía solar, parque fotovoltaico, Zárate, energía renovable, B2B, cooperativa eléctrica",
  },

  navigation: {
    logo: {
      src: "/images/logo.svg",
      alt: "PFZ Solar - Parque Fotovoltaico Zárate",
      width: 180,
      height: 60,
    },
    links: [
      { label: "Inicio", href: "#hero" },
      { label: "Propuesta", href: "#propuesta" },
      { label: "Beneficios", href: "#beneficios" },
      { label: "Contacto", href: "#contacto" },
    ],
  },

  hero: {
    eyebrow: "Cooperativa Eléctrica de Zárate",
    title: "Decidir mejor también es decidir cómo usar la energía",
    subtitle:
      "Energía solar integrada al sistema eléctrico. Previsibilidad, estabilidad y cumplimiento normativo para empresas que planifican a largo plazo.",
    cta: {
      primary: { text: "Agendar reunión", href: "#reunion" },
      secondary: { text: "Quiero más información", href: "#contacto" },
    },
    stats: [
      { value: "100", suffix: " años", label: "de trayectoria cooperativa" },
      { value: "Mar-Abr", suffix: " 2026", label: "inicio operativo" },
      { value: "Etapa", suffix: " 1", label: "en comercialización" },
    ],
  },

  heroScrolling: {
    sections: [
      {
        id: "intro",
        videoSrc: "/videos/Drone_Solar_Panel_Sunset.mp4",
        title: "Decidir mejor también es decidir cómo usar la energía",
        subtitle: "Cooperativa Eléctrica de Zárate",
        description: "Energía solar integrada al sistema eléctrico",
      },
      {
        id: "power",
        videoSrc: "/videos/Drone_Solar_Panel_Sunset.mp4",
        title: "Energía que potencia tu negocio",
        subtitle: "Infraestructura confiable para energía limpia y previsible",
        description: "Conocé nuestra propuesta y cómo la implementamos por etapas",
        ctaText: "Ver propuesta",
        ctaLink: "#propuesta",
      },
    ],
  },

  propuesta: {
    sectionTitle: "Una decisión estratégica, no un gesto simbólico",
    sectionSubtitle:
      "El Parque Solar no se presenta como un desarrollo tecnológico aislado, sino como un activo energético de largo plazo, integrado al sistema eléctrico.",
    pillars: [
      {
        id: "previsibilidad",
        icon: "chart-line",
        title: "Previsibilidad económica",
        description:
          "Planificar costos energéticos y reducir incertidumbre en su estructura financiera con contratos de largo plazo.",
        color: "primary",
      },
      {
        id: "respaldo",
        icon: "shield-check",
        title: "Respaldo institucional",
        description:
          "Trayectoria de 100 años de la Cooperativa Eléctrica de Zárate garantizando confianza y continuidad operativa.",
        color: "primary",
      },
      {
        id: "simplicidad",
        icon: "zap",
        title: "Simplicidad operativa",
        description:
          "Incorporar energía solar sin alterar su operación actual. Integración transparente al sistema eléctrico existente.",
        color: "secondary",
      },
      {
        id: "sustentabilidad",
        icon: "leaf",
        title: "Sustentabilidad con sentido",
        description:
          "Cumplimiento de criterios ESG como consecuencia de decisiones económicamente sólidas, no como eje discursivo.",
        color: "secondary",
      },
    ],
  },

  about: {
    sectionTitle: "Un parque solar integrado al sistema",
    intro:
      "El Parque Fotovoltaico Zárate forma parte del sistema eléctrico nacional y opera bajo marcos regulatorios vigentes, aportando energía limpia y previsible a empresas que buscan estabilidad y cumplimiento normativo.",
    features: [
      {
        title: "Infraestructura confiable",
        description: "Desarrollo por etapas con inicio operativo en marzo-abril 2026, diseñado como modelo replicable.",
      },
      {
        title: "Integración al sistema",
        description: "Conexión directa al sistema eléctrico nacional bajo marcos regulatorios vigentes.",
      },
      {
        title: "Planificación de largo plazo",
        description: "Proyecto pensado como activo energético estratégico con visión a múltiples etapas de desarrollo.",
      },
    ],
  },

  benefits: {
    sectionTitle: "Beneficios para su empresa",
    sectionSubtitle:
      "La decisión de contratación no responde a un único perfil, sino a un proceso de decisión colegiada.",
    targetRoles: [
      {
        role: "Finanzas",
        icon: "calculator",
        focus: "Previsibilidad, costos y riesgo",
        benefits: [
          "Estabilidad de costos energéticos",
          "Previsibilidad presupuestaria",
          "Planificación a mediano y largo plazo",
        ],
      },
      {
        role: "Operaciones",
        icon: "settings",
        focus: "Confiabilidad y continuidad",
        benefits: ["Continuidad del suministro garantizada", "Sin alteración operativa", "Integración transparente"],
      },
      {
        role: "Dirección",
        icon: "briefcase",
        focus: "Estrategia y reputación",
        benefits: [
          "Decisión estratégica de largo plazo",
          "Fortalecimiento institucional",
          "Alineación con mejores prácticas",
        ],
      },
      {
        role: "Sustentabilidad",
        icon: "target",
        focus: "Cumplimiento y reportes",
        benefits: [
          "Cumplimiento normativo ESG",
          "Datos verificables para reportes",
          "Anticipación a exigencias futuras",
        ],
      },
    ],
  },

  contact: {
    sectionTitle: "Hablemos sobre su estrategia energética",
    sectionSubtitle:
      "Estamos disponibles para explicar cómo funciona la integración al parque solar y responder todas sus consultas.",
    form: {
      title: "Solicitar información",
      fields: [
        { name: "empresa", label: "Empresa", type: "text", required: true, placeholder: "Nombre de su empresa" },
        { name: "nombre", label: "Nombre y apellido", type: "text", required: true, placeholder: "Su nombre completo" },
        { name: "cargo", label: "Cargo", type: "text", required: true, placeholder: "Su posición en la empresa" },
        { name: "email", label: "Email", type: "email", required: true, placeholder: "email@empresa.com" },
        { name: "telefono", label: "Teléfono", type: "tel", required: false, placeholder: "+54 9 11 xxxx xxxx" },
        {
          name: "mensaje",
          label: "Consulta",
          type: "textarea",
          required: true,
          placeholder: "Cuéntenos sobre sus necesidades energéticas...",
        },
      ],
      submitText: "Enviar consulta",
      successMessage: "Gracias por su consulta. Nos contactaremos a la brevedad.",
      errorMessage: "Hubo un error al enviar el formulario. Por favor intente nuevamente.",
    },
    meeting: {
      title: "Agendar reunión",
      description:
        "Reserve una reunión con nuestro equipo técnico-comercial para evaluar cómo el parque solar puede integrarse a su estrategia energética.",
      calendlyUrl: "https://calendly.com/pfz-solar",
      buttonText: "Agendar reunión",
    },
  },

  footer: {
    about: {
      title: "PFZ Solar",
      description:
        "Parque Fotovoltaico Zárate. Desarrollado por la Cooperativa de Electricidad y Servicios Anexos Ltda. de Zárate.",
      logo: "/images/logo.svg",
    },
    contact: {
      title: "Contacto",
      items: [
        { icon: "mail", text: "info@pfzsolar.coop.ar", href: "mailto:info@pfzsolar.coop.ar" },
        { icon: "phone", text: "+54 3487 xxxxxx", href: "tel:+543487xxxxxx" },
        { icon: "map-pin", text: "Zárate, Buenos Aires, Argentina", href: null },
      ],
    },
    legal: {
      copyright: `© ${new Date().getFullYear()} PFZ Solar. Todos los derechos reservados.`,
      links: [
        { label: "Términos y condiciones", href: "#" },
        { label: "Política de privacidad", href: "#" },
      ],
    },
    social: [
      { platform: "linkedin", url: "https://linkedin.com/company/pfz-solar", icon: "linkedin" },
      { platform: "instagram", url: "https://instagram.com/pfzsolar", icon: "instagram" },
    ],
  },
} as const;

export type SiteContent = typeof siteContent;
