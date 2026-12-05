import { Navbar } from '@/components/Navbar';
import { getWhatsAppLink, getEmailLink } from '@/lib/config';
import { Footer } from '@/components/Footer';
import Image from 'next/image';
import Link from 'next/link';
import { ProjectImageGallery } from '@/components/ProjectImageGallery';

interface Project {
  id: string;
  title: string;
  client: string;
  year?: string;
  category: string;
  description: string;
  challenge?: string[];
  solution?: string;
  results?: string[];
  technicalScope?: string[];
  images: { src: string; alt: string }[];
  visualSummary?: string[];
}

function ProjectVisual({ project }: { project: Project }) {
  return (
    <div className="relative flex aspect-video flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-slate-950 via-slate-800 to-brand p-5 text-white sm:p-7" aria-label={`Alcance del proyecto ${project.client}`}>
      <span aria-hidden="true" className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 text-[9rem] font-black leading-none text-white/10">{project.client.split(' ').map(word => word[0]).join('')}</span>
      <span className="relative text-xs font-semibold uppercase tracking-[0.2em] text-cyan-200">{project.category}</span>
      <div className="relative">
        <p className="text-2xl font-bold sm:text-3xl">{project.client}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.visualSummary?.map((item) => <span key={item} className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-xs">{item}</span>)}
        </div>
      </div>
    </div>
  );
}

const projects: Project[] = [
  {
    id: 'decoratuhome-portal',
    title: 'Pedidos para clientes y administración web',
    client: 'DecoraTuHome',
    category: 'Software a medida',
    description: 'Desarrollamos un portal para que los clientes consulten el catálogo, preparen pedidos y revisen su historial, conectado con la administración web del negocio.',
    challenge: ['Dar a los clientes una forma directa de consultar productos y enviar pedidos'],
    solution: 'Construimos una experiencia para clientes y herramientas web para publicar el catálogo, administrar accesos y revisar los pedidos recibidos.',
    technicalScope: ['Catálogo y cuenta de cliente', 'Preparación y consulta de pedidos', 'Publicación de productos', 'Gestión de pedidos en el panel administrativo'],
    visualSummary: ['Portal de clientes', 'Catálogo', 'Pedidos', 'Administración web'],
    images: [
      { src: '/proyectos/decoratuhome-cliente-inicio.jpg', alt: 'DecoraTuHome: inicio del portal de clientes' },
      { src: '/proyectos/decoratuhome-cliente-catalogo.jpg', alt: 'DecoraTuHome: catálogo de productos en el portal de clientes' },
      { src: '/proyectos/decoratuhome-admin-resumen.jpg', alt: 'DecoraTuHome: resumen de la administración web' },
    ],
  },
  {
    id: 'puntual',
    title: 'Registro personal de asistencia',
    client: 'Puntual',
    category: 'Aplicación móvil y web',
    description: 'Creamos una aplicación Android y una versión web para registrar entradas, consultar el historial y organizar períodos de asistencia.',
    challenge: ['Registrar y consultar la asistencia personal desde distintos dispositivos'],
    solution: 'Conectamos el registro de entradas con un historial y cortes por período para que la información pueda consultarse desde móvil o web.',
    technicalScope: ['Registro y corrección de entradas', 'Historial de asistencia', 'Períodos y cortes', 'Acceso desde Android y web'],
    visualSummary: ['Android', 'Web', 'Entradas', 'Historial'],
    images: [
      { src: '/proyectos/puntual-entrada-anonimizada.jpg', alt: 'Puntual: pantalla de registro de entrada con fecha y hora anonimizadas' },
    ],
  },
  {
    id: 'tonavia',
    title: 'Música colaborativa para eventos',
    client: 'Tonavia',
    category: 'Aplicación web',
    description: 'Desarrollamos la versión inicial de una aplicación web donde el anfitrión abre una sala y los invitados solicitan canciones desde un código QR.',
    challenge: ['Permitir que los invitados participen en la música del evento desde su teléfono'],
    solution: 'Diseñamos el flujo de sala, acceso por QR y cola compartida para anfitrión e invitados. El proyecto se encuentra en desarrollo.',
    technicalScope: ['Sala para el anfitrión', 'Acceso de invitados por QR', 'Solicitudes de canciones', 'Cola musical compartida'],
    images: [
      { src: '/proyectos/tonavia-anfitrion-seguro.jpg', alt: 'Tonavia: panel del anfitrión con controles de música y cola, sin datos de acceso' },
      { src: '/proyectos/tonavia-invitado-seguro.jpg', alt: 'Tonavia: vista móvil del invitado en una sala de demostración, sin código visible' },
      { src: '/proyectos/tonavia-cola-segura.jpg', alt: 'Tonavia: cola musical del anfitrión, sin QR ni código de acceso' },
    ],
  },
  {
    id: 'distribuciones-miguel',
    title: 'Pedidos y distribución en una app',
    client: 'Distribuciones Miguel',
    category: 'Aplicación móvil',
    description: 'Desarrollamos una aplicación móvil con catálogo y pedidos para clientes, además de herramientas de administración, rutas y entregas para la operación.',
    challenge: ['Reunir pedidos de clientes y seguimiento de entregas en una misma aplicación'],
    solution: 'Organizamos la experiencia por funciones: consulta de productos y pedidos para clientes; gestión de pedidos, zonas y rutas para el equipo administrativo.',
    technicalScope: ['Catálogo y detalle de productos', 'Creación y consulta de pedidos', 'Administración de clientes y pedidos', 'Rutas y registro de entregas'],
    visualSummary: ['Catálogo', 'Pedidos', 'Administración', 'Entregas'],
    images: [],
  },
  {
    id: 'kenworth',
    title: 'Red y cableado estructurado',
    client: 'Kenworth Mexicana',
    year: '2024',
    category: 'Cableado Estructurado',
    description: 'Instalamos y probamos 30 puntos de red. El cableado quedó etiquetado y documentado para facilitar el mantenimiento.',
    challenge: [
      'Señal Wi-Fi inestable en algunas áreas',
      'Lentitud en la red al conectar varios equipos',
      'Cableado desordenado y sin estructura definida'
    ],
    solution: 'Se rediseñó la red desde cero, implementando una infraestructura organizada y adecuada al número de usuarios y dispositivos del sitio.',
    results: [
      '30 puntos de red instalados y probados',
      'Cobertura Wi-Fi optimizada en áreas de trabajo',
      'Segmentación de red para mejor desempeño',
      'Reducción de interferencias y caídas de conexión',
      'Cableado etiquetado y documentado para mantenimiento'
    ],
    technicalScope: [
      'Cableado estructurado categoría 6A',
      'Access points para cobertura interna',
      'Enlaces de fibra óptica entre áreas',
      'Organización en rack con patch panel'
    ],
    images: [
      { src: '/vozydatos.png', alt: 'Kenworth - Voz y datos' },
      { src: '/vozydatoswifi.png', alt: 'Kenworth - WiFi' },
      { src: '/switches.png', alt: 'Kenworth - Switches' }
    ],
        },
  {
    id: 'novaprint',
    title: 'Control de acceso y asistencia',
    client: 'Novaprint',
    year: '2025',
    category: 'Biometría',
    description: 'Integramos cinco puntos de acceso con el registro de entradas y salidas del personal.',
    challenge: [
      'Registro manual generaba errores y poca visibilidad sobre horarios',
      'Necesidad de restringir accesos a ciertas áreas',
      'Requerían un registro confiable de eventos'
    ],
    solution: 'Se implementó un sistema de control de acceso y asistencia mediante dispositivos biométricos, conectados a una plataforma central con respaldo en la nube.',
    results: [
      '5 puntos de acceso controlados con biometría',
      'Registro automático de entradas y salidas del personal',
      'Reducción de errores en el control de asistencia',
      'Acceso restringido por áreas autorizadas',
      'Historial de accesos con registro de eventos'
    ],
    technicalScope: [
      'Terminales biométricas (huella y reconocimiento facial)',
      'Configuración de accesos por usuario y horarios',
      'Integración con sistema de control de asistencia',
      'Respaldo de información en la nube',
      'Registro de eventos con evidencia (fotografía)'
    ],
    images: [
      { src: '/biometrico.png', alt: 'Novaprint - Biométrico' },
      { src: '/sistemabiometrico.png', alt: 'Novaprint - Sistema' },
      { src: '/biometricohorarios.png', alt: 'Novaprint - Horarios' }
    ],
        },
  {
    id: 'cliniks',
    title: 'Expedientes y citas en una clínica',
    client: 'Clínica Santa Teresa',
    year: '2025',
    category: 'Software',
    description: 'Reunimos los expedientes, las citas y el inventario de medicamentos en un sistema a medida.',
    challenge: [
      'Control manual de pacientes, consultas e inventario en distintos sistemas',
      'Duplicidad de información y pérdida de tiempo en registros',
      'Dificultad para consultar historiales clínicos',
      'Poco control sobre medicamentos'
    ],
    solution: 'Se desarrolló un sistema integral a la medida que centraliza la información clínica, administrativa y operativa en una sola plataforma accesible en línea.',
    results: [
      'Centralización de información de pacientes en un solo sistema',
      'Consulta rápida de expedientes clínicos',
      'Mejor control de inventario de medicamentos',
      'Reducción de errores en recetas y registros',
      'Acceso al sistema desde distintas áreas de la clínica'
    ],
    technicalScope: [
      'Módulo de expediente clínico electrónico',
      'Gestión de consultas y pacientes',
      'Control de inventario médico',
      'Generación de recetas digitales',
      'Sistema alojado en la nube para acceso remoto'
    ],
    images: [
      { src: '/cliniks.png', alt: 'Cliniks - Dashboard' },
      { src: '/cliniks_pacientes.png', alt: 'Cliniks - Pacientes' },
      { src: '/cliniks_reservaciones.png', alt: 'Cliniks - Reservaciones' }
    ],
        },
  {
    id: 'decotuhome',
    title: 'Ventas e inventario por sucursal',
    client: 'DecoraTuHome',
    year: '2024',
    category: 'Software',
    description: 'Conectamos las ventas y las existencias para que el equipo pueda consultar cada sucursal desde un mismo sistema.',
    challenge: [
      'Sin visibilidad clara de inventario en tiempo real',
      'Dificultad para controlar ventas entre sucursales',
      'Procesos manuales que consumían tiempo del personal',
      'Necesidad de reportes para tomar decisiones'
    ],
    solution: 'Se desarrolló un sistema integral de punto de venta con control de inventario, conectado entre todas las sucursales para tener información unificada y decisiones basadas en datos reales.',
    results: [
      'Inventario actualizado en tiempo real por sucursal',
      'Ventas registradas al instante desde cualquier punto de venta',
      'Reportes de ventas y métricas por sucursal y global',
      'Reducción de errores en conteo de mercancía',
      'Decisiones basadas en datos actualizados'
    ],
    technicalScope: [
      'Punto de venta con terminal bancaria integrada',
      'Lector de código de barras para ágil registro',
      'Dashboard ejecutivo con gráficas y métricas',
      'Arquitectura multi-sucursal con sincronización',
      'Funciona offline y se sincroniza cuando hay conexión'
    ],
    images: [
      { src: '/proyectos/decotuhome_panel.jpeg', alt: 'DecoraTuHome - Panel' },
      { src: '/proyectos/decotuhome_venta.jpeg', alt: 'DecoraTuHome - Venta' },
      { src: '/proyectos/decotuhome_reportes.jpeg', alt: 'DecoraTuHome - Reportes' }
    ],
        },
  {
    id: 'app-mercancia',
    title: 'Registro de mercancía en almacén',
    client: 'Almacén Logístico',
    year: '2023',
    category: 'Desarrollo Móvil',
    description: 'Desarrollamos una aplicación para recibir mercancía por código de barras y registrar movimientos incluso en áreas sin conexión.',
    challenge: [
      'Recepción manual de mercancía con errores frecuentes',
      'Sin forma de validar rápidamente contra órdenes de compra',
      'Operadores sin internet en áreas de almacén',
      'Necesidad de reportes inmediatos de entradas y salidas'
    ],
    solution: 'Se desarrolló una aplicación móvil que permite escanear códigos de barras para validar mercancía, funcionando sin conexión a internet y sincronizando datos automáticamente.',
    results: [
      'Reducción de errores en recepción de mercancía',
      'Validación automática contra órdenes de compra',
      'Funcionamiento offline en áreas sin cobertura',
      'Reportes de entradas y salidas en tiempo real',
      'Sincronización automática cuando hay conexión'
    ],
    technicalScope: [
      'Lector de códigos de barras 1D y 2D integrado',
      'Validación automática contra base de datos',
      'Modo offline-first con sincronización en segundo plano',
      'Panel web administrativo para reportes',
      'Notificaciones push para alertas de validación'
    ],
    images: [
      { src: '/inventario_login.png', alt: 'App - Login' },
      { src: '/inventario_captura.png', alt: 'App - Captura' },
      { src: '/inventario_reporte.png', alt: 'App - Reporte' }
    ],
        },
  {
    id: 'ballotini',
    title: 'Videovigilancia con monitoreo centralizado',
    client: 'Ballotini Panamericana',
    year: '2025',
    category: 'CCTV',
    description: 'Instalamos 24 cámaras y configuramos la grabación continua para que el personal pudiera consultar las imágenes desde un mismo punto.',
    challenge: [
      'Sin visibilidad completa de todas las áreas',
      'Sin sistema centralizado de monitoreo',
      'Necesidad de evidencia ante incidentes',
      'Requieren acceso remoto para supervisar desde cualquier lugar'
    ],
    solution: 'Se implementó un sistema de videovigilancia IP que permite monitorear en tiempo real diferentes áreas, con grabación continua y acceso remoto.',
    results: [
      '24 cámaras instaladas en áreas clave (interior y exterior)',
      'Cobertura completa de zonas operativas y accesos',
      'Monitoreo centralizado desde un solo punto',
      'Grabación continua para consulta de eventos',
      'Acceso remoto desde celular y computadora'
    ],
    technicalScope: [
      'Cámaras IP con visión nocturna',
      'Grabador (NVR) para almacenamiento local',
      'Organización de grabación por eventos y horarios',
      'Acceso remoto seguro desde cualquier dispositivo',
      'Respaldo de información para consulta posterior'
    ],
    images: [
      { src: '/cctv_instalacion.png', alt: 'CCTV - Instalación' },
      { src: '/cctv_monitoreo.png', alt: 'CCTV - Monitoreo' },
      { src: '/cctv_analitica.png', alt: 'CCTV - Analítica' }
    ],
        }
];

const order = ['decoratuhome-portal', 'puntual', 'tonavia', 'distribuciones-miguel', 'ballotini', 'kenworth', 'decotuhome', 'novaprint', 'cliniks', 'app-mercancia'];
const portfolio = [...projects].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));

export default function ProyectosPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-black text-brand sm:text-5xl">Proyectos de EDM Comunicaciones</h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-700">Conoce proyectos de videovigilancia, redes y aplicaciones desarrolladas para necesidades concretas.</p>

        <nav id="portafolio" aria-label="Elegir un proyecto" className="mt-8 grid scroll-mt-24 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((project) => (
            <a key={project.id} href={`#${project.id}`} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white hover:shadow-md focus-visible:outline-accent">
              <div className="relative aspect-video bg-slate-50">
                {project.images.length > 0 ? <Image src={project.images[0].src} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-contain" /> : <ProjectVisual project={project} />}
              </div>
              <div className="p-5">
                <p className="text-sm text-gray-600">{project.client}</p>
                <h2 className="mt-1 text-xl font-bold text-brand">{project.title}</h2>
                <p className="mt-2 text-gray-700">{project.description}</p>
                <span className="mt-4 inline-block font-semibold text-brand underline underline-offset-4">Ver proyecto</span>
              </div>
            </a>
          ))}
        </nav>

        {portfolio.map((project) => (
          <article id={project.id} key={project.id} className="mt-14 scroll-mt-24 border-t border-gray-200 pt-8">
            <p className="text-sm font-semibold text-gray-600">{project.client} · {project.year ?? project.category}</p>
            <h2 className="mt-2 text-3xl font-bold text-brand">{project.title}</h2>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              {project.images.length > 0 ? <ProjectImageGallery images={project.images} projectTitle={project.title} /> : <div><ProjectVisual project={project} /><p className="mt-2 text-sm text-gray-600">Vista general de las funciones incluidas en la aplicación.</p></div>}
              <div className="space-y-5 text-gray-700">
                <section><h3 className="font-bold text-brand">La necesidad</h3><p>{`${project.challenge?.[0]}.`}</p></section>
                <section><h3 className="font-bold text-brand">Cómo lo resolvimos</h3><p>{project.solution}</p></section>
                <section><h3 className="font-bold text-brand">Qué entregamos</h3><p>{project.description}</p></section>
                <details className="border-y py-3">
                  <summary className="cursor-pointer font-semibold text-brand">Detalles técnicos</summary>
                  <ul className="mt-3 list-disc space-y-1 pl-5">{project.technicalScope?.map(item => <li key={item}>{item}</li>)}</ul>
                </details>
                <a href="#portafolio" className="inline-block font-semibold text-brand underline">Explorar otros proyectos</a>
              </div>
            </div>
          </article>
        ))}
        <footer className="mt-16 flex flex-wrap gap-6 border-t pt-8 font-semibold text-brand underline">
          <Link href="/servicios">Ver nuestros servicios</Link>
          <a href={getWhatsAppLink('Hola EDM Comunicaciones, quiero hablar de un proyecto.')}>Contactar por WhatsApp</a>
          <a href={getEmailLink('Consulta sobre un proyecto', 'Hola EDM Comunicaciones,')}>Enviar correo</a>
        </footer>
      </main>
      <Footer />
    </>
  );
}
