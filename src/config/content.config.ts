export const siteContent = {
  metadata: {
    title: "CEZ Solar | Central Energética Zárate",
    description:
      "Generación de energía renovable integrada al sistema energético, fortaleciendo el desarrollo productivo y social del territorio.",
    keywords: "energía solar, central energética, Zárate, energía renovable, cooperativa eléctrica, energía limpia",
  },

  navigation: {
    logo: {
      text: "CEZ",
      solar: "SOLAR",
    },
    links: [
      { label: "Inicio", href: "#inicio" },
      { label: "El Proyecto", href: "#proyecto" },
      { label: "Valores", href: "#valores" },
      { label: "Contacto", href: "#contacto", isCta: true },
    ],
  },

  loader: {
    brand: "CEZ SOLAR",
    tagline: "Central Energética Zárate",
    duration: 2500,
  },

  hero: {
    eyebrow: "Cooperativa Eléctrica de Zárate",
    title: "Energía limpia para el futuro",
    subtitle:
      "Generación de energía renovable integrada al sistema energético, fortaleciendo el desarrollo productivo y social del territorio.",
    backgroundVideo: "/videos/Drone_Solar_Panel_Sunset.mp4",
    backgroundImage: "/images/hero-bg.jpg",
    cta: {
      primary: { text: "Conocer el Proyecto", href: "#proyecto" },
      secondary: { text: "Contactanos", href: "#contacto" },
    },
    scrollIndicator: {
      text: "Scroll",
    },
  },

  heroScrolling: {
    sections: [
      {
        id: "intro",
        videoSrc: "/videos/Solar_Farm_Video.mp4",
        eyebrow: "Cooperativa Eléctrica de Zárate • Desde 1935",
        title: "Energía es\nconocimiento.\nConocimiento\nes poder.",
        description: "Una decisión estratégica para quienes planifican a largo plazo.",
      },
      {
        id: "power",
        videoSrc: "/videos/Solar_Farm_Video.mp4",
        eyebrow: "Propuesta de valor",
        title: "Infraestructura\nenergética para\nel desarrollo local",
        description:
          "Generación solar integrada al sistema eléctrico, diseñada para fortalecer la competitividad del territorio.",
        ctaText: "Conocer el proyecto",
        ctaLink: "#proyecto",
      },
    ],
  },

  about: {
    badge: "Nuestra Historia",
    sectionTitle: "Desde 1935 construyendo comunidad",
    intro:
      "La Cooperativa de Electricidad y Servicios Anexos Ltda. de Zárate fue fundada el 12 de mayo de 1935 por un grupo de hombres y mujeres que, mediante el trabajo colectivo, generaron una alternativa solidaria para el suministro de energía eléctrica.",
    description:
      "Hoy, frente a un sistema energético en transformación, la Cooperativa da un paso más mediante la producción de energía renovable de forma local, integrada y confiable.",
    image: "/images/panel-solar.jpg",
    stats: [
      { value: 90, suffix: "", label: "Años de Historia" },
      { value: 100, suffix: "%", label: "Energía Limpia" },
      { value: 5000, suffix: "", label: "Paneles Solares" },
      { value: 2, suffix: "MW", label: "Capacidad Instalada" },
    ],
    missionVision: {
      vision: {
        title: "Visión",
        description:
          "Ser el referente regional en la generación de energía solar, integrada al sistema energético de manera responsable y planificada, como parte del desarrollo productivo y territorial de largo plazo.",
      },
      mission: {
        title: "Misión",
        description:
          "Desarrollar y operar generación de energía solar como parte de la ampliación de servicios de la Cooperativa, fortaleciendo el sistema energético local y acompañando el crecimiento productivo y social del territorio.",
      },
    },
  },

  values: {
    badge: "Nuestros Pilares",
    sectionTitle: "Valores que nos Definen",
    items: [
      {
        number: "01",
        title: "Transparencia y Claridad",
        description:
          "Comunicar de manera clara y verificable cómo funciona la generación solar, sus alcances y límites.",
      },
      {
        number: "02",
        title: "Participación Colectiva",
        description:
          "Tomar decisiones desde una lógica cooperativa, entendiendo la energía como una construcción colectiva.",
      },
      {
        number: "03",
        title: "Eficiencia Energética",
        description:
          "Desarrollar y operar infraestructura de manera responsable, optimizando recursos y asegurando sostenibilidad.",
      },
      {
        number: "04",
        title: "Calidad y Confiabilidad",
        description: "Producir energía estable, segura y confiable para quienes dependen del sistema.",
      },
      {
        number: "05",
        title: "Compromiso Local",
        description:
          "Utilizar la generación energética como herramienta para fortalecer el desarrollo productivo y la calidad de vida del territorio.",
      },
    ],
  },

  cta: {
    title: "Energía limpia para las generaciones futuras",
    subtitle: "Formá parte de la transformación energética de Zárate",
    buttonText: "Contactanos",
    buttonHref: "#contacto",
    backgroundImage: "/images/cta-bg.jpg",
  },

  contact: {
    badge: "Contacto",
    sectionTitle: "Hablemos sobre el futuro energético",
    description:
      "Si tenés consultas sobre el proyecto o querés conocer más sobre cómo participar de la transición energética, estamos para ayudarte.",
    details: [
      { icon: "map-pin", text: "Zárate, Buenos Aires, Argentina" },
      { icon: "phone", text: "+54 3487 123456", href: "tel:+543487123456" },
      { icon: "mail", text: "info@cezsolar.com.ar", href: "mailto:info@cezsolar.com.ar" },
    ],
    form: {
      fields: [
        { name: "name", label: "Nombre completo", type: "text", required: true },
        { name: "email", label: "Email", type: "email", required: true },
        { name: "company", label: "Empresa / Organización", type: "text", required: false },
        { name: "message", label: "Mensaje", type: "textarea", required: true, rows: 4 },
      ],
      submitText: "Enviar Mensaje",
      successMessage: "¡Mensaje Enviado!",
    },
  },

  footer: {
    about: {
      title: "CEZ Solar",
      tagline: "Central Energética Zárate",
      description: "Cooperativa de Electricidad y Servicios Anexos Ltda. de Zárate. Desde 1935 construyendo comunidad.",
      logo: "/images/logo.svg",
    },
    links: {
      title: "Enlaces",
      items: [
        { label: "Inicio", href: "#inicio" },
        { label: "El Proyecto", href: "#proyecto" },
        { label: "Valores", href: "#valores" },
        { label: "Contacto", href: "#contacto" },
      ],
    },
    legal: {
      title: "Legal",
      items: [
        { label: "Términos y Condiciones", href: "#" },
        { label: "Política de Privacidad", href: "#" },
        { label: "Marco Regulatorio", href: "#" },
      ],
    },
    copyright: `© ${new Date().getFullYear()} CEZ Solar - Cooperativa Eléctrica de Zárate. Todos los derechos reservados.`,
  },
} as const;

export type SiteContent = typeof siteContent;
