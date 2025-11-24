// MAES Ingeniería - Site Constants

export const SITE_CONFIG = {
  name: "MAES Ingeniería",
  email: "maes.electricidad@gmail.com",
  phone: "+56 9 XXXX XXXX", // Update with actual phone
  address: "Viana 837, LOCAL 2, Viña del Mar, Valparaíso, Chile",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3345.155144044346!2d-71.552452424633!3d-33.02604287356047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9689de0adcc6cc05%3A0x979460ab9681fb99!2sViana%20837%2C%20LOCAL%202%2C%202520000%20Vi%C3%B1a%20del%20Mar%2C%20Valpara%C3%ADso!5e0!3m2!1sen!2scl!4v1761614986576!5m2!1sen!2scl",
};

export const NAVIGATION_ITEMS = [
  { id: "inicio", label: "INICIO", href: "#section1" },
  {
    id: "servicios",
    label: "Nuestros Servicios",
    href: "#section2",
    submenu: [
      { id: "cerco-electrico", label: "Cerco Eléctrico", href: "#section2", tabId: "cerco-electrico" },
      { id: "control-acceso", label: "Control de Acceso Automatizado", href: "#section2", tabId: "control-acceso" },
      { id: "respaldo-energia", label: "Sistema de respaldo de energía", href: "#section2", tabId: "respaldo-energia" },
    ]
  },
  { id: "quienes-somos", label: "Quiénes somos", href: "#section3" },
  { id: "cotizacion", label: "Cotización", href: "#section4" },
];

export const HERO_CONTENT = {
  subtitle: "Experiencia, Seguridad y Tecnología Smart",
  title: "Maes Ingenieria",
  videoSrc: "/videos/maes.mp4",
};

export const FEATURES = [
  {
    id: "mision",
    icon: "Target",
    title: "MISIÓN",
    content: "En MAES, nuestra misión es hacer que las personas se sientan seguras y conectadas. A través de tecnología Smart, sistemas eléctricos confiables y control de acceso automatizado, buscamos simplificar la vida de nuestros clientes, garantizando su tranquilidad en todo momento.",
  },
  {
    id: "vision",
    icon: "Eye",
    title: "VISIÓN",
    content: "Nuestra visión es ser reconocidos como una empresa líder en seguridad eléctrica y automatización inteligente en Chile, destacando por nuestra innovación, confiabilidad y servicio al cliente. Buscamos construir entornos más seguros, eficientes y conectados, donde la tecnología trabaje al servicio de las personas.",
  },
  {
    id: "valores",
    icon: "ShoppingCart",
    title: "VALORES",
    content: "En MAES, trabajamos con seguridad, innovación, calidad, confianza y orientación al cliente, para ofrecer soluciones inteligentes que protegen lo que más te importa. Para nosotros, cada proyecto refleja los principios que guían nuestro trabajo: Compromiso con la seguridad, Innovación tecnológica, Calidad y confiabilidad, Responsabilidad y confianza, Orientación al cliente.",
  },
];

export const SERVICES = [
  {
    id: "cerco-electrico",
    title: "Cerco Eléctrico",
    description: "Realizamos instalaciones perimetrales de cerco eléctrico, empezando por proteger desde el perímetro (hogares, condominios, empresas). Energizamos el perímetro con aviso de alarma y balizas para alertar ante cualquier evento. Además, garantizamos el servicio con baterías de respaldo para casos de corte de luz.",
    image: "/images/services/CERCO.JPG",
  },
  {
    id: "control-acceso",
    title: "Control de Acceso Automatizado",
    description: "Ofrecemos soluciones integrales para controlar el acceso en diferentes entornos: Control de accesos peatonales y vehiculares: Instalamos sistemas en condominios, empresas y hogares que mejoran la seguridad, eficiencia y control del lugar. Acceso para residentes y visitas: Los residentes pueden generar claves temporales y programadas para visitantes, con apertura automática registrada, eliminando la intervención manual. Control vehicular por cámara: Nuestra tecnología registra automáticamente las patentes vehiculares mediante reconocimiento de placas, brindando un control rápido y preciso. Control por tag: Identificación automática de vehículos mediante sistemas de tags, garantizando un acceso seguro y automatizado. Optimización de la conserjería: Bitácoras automatizadas que registran todas las entradas y salidas, mejorando la seguridad y gestionando de manera eficiente.",
    image: "/images/services/PORTON.JPG",
  },
  {
    id: "respaldo-energia",
    title: "Sistema de Respaldo de Energía",
    description: "Contamos con sistemas de respaldo que garantizan el funcionamiento de accesos, cámaras y router Wifi en caso de corte de luz, asegurando la continuidad del servicio.",
    image: "/images/services/RESPALDO.JPG",
  },
];

export const ABOUT_CONTENT = {
  subtitle: "Experiencia, Seguridad y Tecnología Smart",
  title: "MAES SEGURIDAD HOY",
  description: [
    "En MAES contamos con una amplia experiencia en el rubro de la electricidad y la automatización. Nuestra propuesta combina seguridad y tecnología de vanguardia para simplificar tu vida y proteger lo que más valoras.",
    "Nos especializamos en tres ejes fundamentales:",
  ],
  points: [
    "Cercos eléctricos perimetrales.",
    "Sistemas de respaldo de energía.",
    "Control de acceso automatizado.",
  ],
  closing: [
    "Cada uno de nuestros servicios está diseñado para adaptarse a las necesidades de hogares, condominios y empresas, integrando todo en una plataforma inteligente y fácil de usar.",
    "MAES: Seguridad y tecnología al servicio de tu tranquilidad.",
    "Protegemos tu hogar, condominio o empresa con soluciones inteligentes que garantizan tu tranquilidad las 24 horas del día.",
  ],
  videoThumbnail: "/images/services/MAESESPALDA.JPG",
  videoSrc: "/videos/MAES1.mp4",
  videoTitle: "CONÓCENOS",
};

export const FOOTER_TEXT = "© Copyright 2025 | Design: by DJOCHAURA";
