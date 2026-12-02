// Editá estos valores con tus enlaces reales. Para WhatsApp, usá el número
// internacional sin +, espacios ni guiones (por ejemplo: 5491123456789).
window.STUDIO_CONFIG = {
  whatsappNumber: "5493515155333",
  facebookUrl: "https://www.facebook.com/share/1FmYfrEkW4/",
  whatsappMessage: "¡Hola! Bienvenido a Código Creativo Studio. Contanos tu idea con tranquilidad y confianza así podemos organizar una reunión y hacer realidad tu proyecto."
};

// Credifi se muestra en su propio bloque destacado y usa esta galería en el modal.
window.FEATURED_PROJECT = {
  id: "credifi",
  title: "Credifi — La App del Barrio",
  category: "apps",
  categoryLabel: "Apps móviles",
  description: "Desarrollamos Credifi íntegramente desde cero: una solución real para digitalizar cuentas corrientes y el cuaderno de fiado de comercios, emprendedores, spas y profesionales. Permite cobrar con QR, acreditar pagos en efectivo, validar transferencias y enviar recordatorios automáticos por WhatsApp.",
  image: "assets/credifi-1.png",
  media: { type: "image", src: "assets/credifi-1.png", alt: "Credifi — pantalla principal de la app del barrio" },
  gallery: [
    { src: "assets/credifi-1.png", alt: "Credifi — pantalla principal de la app del barrio" },
    { src: "assets/credifi-2.png", alt: "Credifi — gestión de cuentas y saldos" },
    { src: "assets/credifi-3.png", alt: "Credifi — herramientas de gestión para comercios" }
  ]
};

// Para sumar un ejemplo a la grilla, duplicá un objeto y completá sus datos:
// - category: "apps", "software" o "ai" (controla los filtros).
// - media.type: "image", "video", "youtube" o "facebook".
// - image: portada opcional en assets/ (JPG, PNG o WebP); también sirve como
//   miniatura para un video local o un enlace de YouTube/Facebook.
// - gallery: lista opcional de imágenes { src, alt } para navegar en el modal.
// - video: guardá el MP4 en assets/ y poné la ruta en media.src; media.poster
//   acepta una miniatura opcional. Sin portada, se muestra una vista del video.
// - youtube/facebook: poné el enlace público en media.src; se abrirá incrustado.
//   Sin image, la tarjeta mostrará una portada gráfica de reemplazo.
// Guardá primero las fotos o videos nuevos en assets/ y mantené el resto de
// la estructura de cada objeto. Las imágenes actuales son archivos PNG.
window.PROJECTS = [
  {
    id: "app-pedidos-delivery",
    title: "App de Pedidos y Delivery",
    category: "apps",
    categoryLabel: "Apps móviles",
    description: "Ideal para gastronomía, tiendas o emprendedores. Tus clientes piden desde el celular, pagan rápido y vos recibís todo ordenado sin comisiones de terceros.",
    image: "assets/ejemplo-delivery.png",
    media: { type: "image", src: "assets/ejemplo-delivery.png", alt: "Ejemplo de app de pedidos y delivery" },
    tag: "APP MÓVIL"
  },
  {
    id: "sistema-turnos-online",
    title: "Sistema de Turnos Online",
    category: "software",
    categoryLabel: "Software",
    description: "Ideal para consultorios, estética, peluquerías o canchas. Tus clientes reservan solos las 24 horas y el sistema envía recordatorios automáticos por WhatsApp.",
    image: "assets/ejemplo-turnos.png",
    media: { type: "image", src: "assets/ejemplo-turnos.png", alt: "Ejemplo de sistema de turnos online" },
    tag: "SISTEMA WEB"
  },
  {
    id: "sistema-stock-ventas",
    title: "Sistema de Stock y Ventas",
    category: "software",
    categoryLabel: "Software",
    description: "Ideal para comercios y empresas. Controlá tu caja, mercadería, clientes y ganancias desde cualquier computadora o celular en tiempo real.",
    image: "assets/ejemplo-stock.png",
    media: { type: "image", src: "assets/ejemplo-stock.png", alt: "Ejemplo de sistema de stock y ventas" },
    tag: "SISTEMA WEB"
  },
  {
    id: "asistente-virtual-whatsapp",
    title: "Asistente Virtual con IA para WhatsApp",
    category: "ai",
    categoryLabel: "IA / Automatización",
    description: "Ideal para atención al cliente 24/7. Responde consultas frecuentes, envía catálogos y agenda turnos automáticamente conectando inteligencia artificial con tu WhatsApp.",
    image: "assets/project-ai.svg",
    media: { type: "image", src: "assets/project-ai.svg", alt: "Ilustración de asistente virtual con inteligencia artificial" },
    tag: "IA / AUTOMATIZACIÓN"
  },
  {
    id: "app-turnos-reservas",
    title: "App de Turnos y Reservas Online",
    category: "apps",
    categoryLabel: "Apps móviles",
    description: "Para centros de estética, consultorios y peluquerías, con reservas desde el celular y recordatorios automáticos para cada turno.",
    image: "assets/ejemplo-turnos.png",
    media: { type: "image", src: "assets/ejemplo-turnos.png", alt: "Ejemplo de app de turnos y reservas online" },
    tag: "APP MÓVIL"
  },
  {
    id: "app-pedidos-catalogo",
    title: "App de Pedidos y Catálogo para Comercios",
    category: "apps",
    categoryLabel: "Apps móviles",
    description: "Para gastronomía, tiendas y distribuidoras: mostrales tu catálogo a tus clientes y recibí pedidos directamente por WhatsApp.",
    image: "assets/ejemplo-delivery.png",
    media: { type: "image", src: "assets/ejemplo-delivery.png", alt: "Ejemplo de app de pedidos y catálogo para comercios" },
    tag: "APP MÓVIL"
  },
  {
    id: "software-stock-ventas-caja",
    title: "Sistema de Control de Stock, Ventas y Caja",
    category: "software",
    categoryLabel: "Software",
    description: "Para locales comerciales y emprendimientos: controlá stock, ventas y caja con reportes claros desde cualquier dispositivo.",
    image: "assets/ejemplo-stock.png",
    media: { type: "image", src: "assets/ejemplo-stock.png", alt: "Ejemplo de sistema de control de stock, ventas y caja" },
    tag: "SISTEMA WEB"
  },
  {
    id: "web-institucional-catalogo",
    title: "Web Institucional y Catálogo Interactivo",
    category: "software",
    categoryLabel: "Software",
    description: "Una presencia profesional en Google con fichas de productos u obras y un botón directo para atender consultas por WhatsApp.",
    image: "assets/project-software.svg",
    media: { type: "image", src: "assets/project-software.svg", alt: "Ilustración de una web institucional con catálogo interactivo" },
    tag: "SITIO WEB"
  },
  {
    id: "asistente-virtual-ia",
    title: "Asistente Virtual con IA para Atención al Cliente",
    category: "ai",
    categoryLabel: "IA / Automatización",
    description: "Ofrecé respuestas automáticas las 24 horas y derivá las consultas frecuentes para que cada cliente reciba atención a tiempo.",
    image: "assets/project-ai.svg",
    media: { type: "image", src: "assets/project-ai.svg", alt: "Ilustración de un asistente virtual con IA para atención al cliente" },
    tag: "IA / AUTOMATIZACIÓN"
  },
  {
    id: "generador-contenido-ia",
    title: "Generador de Placas y Catálogos con IA",
    category: "ai",
    categoryLabel: "IA / Automatización",
    description: "Automatizá la creación de contenido comercial y optimizá tus publicaciones para mostrar tus productos y servicios.",
    image: "assets/project-ai.svg",
    media: { type: "image", src: "assets/project-ai.svg", alt: "Ilustración de generación de contenido comercial con IA" },
    tag: "IA / AUTOMATIZACIÓN"
  }
];
