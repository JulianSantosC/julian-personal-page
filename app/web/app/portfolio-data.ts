export type View = 'web' | 'mobile';
export type Shot = { src: string; title: string; width: number; height: number };

export interface Project {
  id: string;
  name: string;
  category: string;
  color: string;
  summary: string;
  details: string;
  stack: string[];
  gallery: Partial<Record<View, Shot[]>>;
  links?: { title: string; url: string; hidden?: boolean }[];
}

function shots(folder: string, entries: [string, string, number, number][]): Shot[] {
  return entries.map(([file, title, width, height]) => ({ src: `/portfolio/${folder}/${file}`, title, width, height }));
}

export const projects: Project[] = [
  {
    id: 'agendalab', name: 'AgendaLab', category: 'Plataforma universitaria', color: 'green',
    summary: 'Reserva de laboratorios para la Universidad Nacional de Colombia.',
    details: 'Lideré y participé en el diseño y desarrollo de una plataforma para consultar actividades, verificar disponibilidad y gestionar reservas. Implementamos reglas de horarios y aforos, notificaciones, control de acceso y aislamiento de datos por laboratorio. El sistema valida la disponibilidad ante reservas simultáneas.',
    stack: ['TypeScript', 'Next.js', 'NestJS', 'PostgreSQL'],
    gallery: {
      web: shots('agenda', [
        ['catalogo.png', 'Catálogo de actividades', 1919, 958],
        ['agenda.png', 'Agenda de reservas', 1919, 959],
        ['actividades.png', 'Administración de actividades', 1919, 959],
        ['horario.png', 'Configuración de horarios', 1911, 957],
      ]),
      mobile: shots('agenda', [
        ['mobile-catalogo.png', 'Catálogo de actividades', 423, 866],
        ['mobile-actividad.png', 'Detalle de actividad', 423, 869],
        ['mobile-agenda.png', 'Agenda de reservas', 421, 867],
      ]),
    },
    links: [
      { title: 'Abrir demo', url: 'https://agenda-lab-unal.vercel.app/' },
      { title: 'Ver código', url: 'https://github.com/JulianSantosC/agenda-lab', hidden: true },
    ],
  },
  {
    id: 'incentivos', name: 'Plataforma de incentivos', category: 'Software empresarial', color: 'peach',
    summary: 'Catálogos, puntos y redenciones para programas de Nutresa y Castrol.',
    details: 'Participé en el desarrollo y mantenimiento de una plataforma que reúne metas, puntos, premios y seguimiento de órdenes. También trabajé en la administración de inventarios, reportes en Excel, roles, permisos y despliegues en AWS.',
    stack: ['PHP', 'Laravel', 'Vue.js', 'MySQL', 'AWS'],
    gallery: {
      web: shots('incentivos', [
        ['catalogo.png', 'Catálogo de beneficios', 1513, 961],
        ['login.png', 'Inicio de sesión', 1913, 965],
      ]),
    },
  },
  {
    id: 'finantu', name: 'Finantú', category: 'Finanzas personales', color: 'blue',
    summary: 'Una forma de gestionar cuentas, ingresos y gastos desde web y móvil.',
    details: 'Desarrollé funcionalidades, corregí errores y mejoré validaciones para administrar productos financieros. En la aplicación móvil trabajé en la interfaz y su integración con la lógica de negocio.',
    stack: ['Dart', 'PHP', 'JavaScript', 'MySQL', 'Vue.js'],
    gallery: {
      web: shots('finantu', [
        ['dashboard.png', 'Resumen financiero', 1919, 650],
        ['productos.png', 'Lista de productos', 1901, 445],
        ['ingreso.png', 'Registro de ingresos', 1918, 686],
      ]),
      mobile: shots('finantu', [
        ['mobile.jpg', 'Resumen en la aplicación móvil', 385, 852],
      ]),
    },
  },
  {
    id: 'soy-profe', name: 'Soy Profe', category: 'Tecnología educativa', color: 'lavender',
    summary: 'Encuestas y recomendaciones para conocer y desarrollar el perfil docente.',
    details: 'Participé en el ciclo de desarrollo de la aplicación y en funcionalidades para responder encuestas, consultar el perfil docente y acceder a recomendaciones. También trabajé en la integración de servicios externos del cliente al recorrido.',
    stack: ['Flutter', 'Firebase'],
    gallery: {
      web: shots('soy-profe', [
        ['dashboard.png', 'Panel docente', 1920, 960],
        ['descriptores.png', 'Descriptores del perfil', 1920, 957],
      ]),
      mobile: shots('soy-profe', [
        ['inicio.png', 'Bienvenida', 422, 868],
        ['encuesta.png', 'Encuesta docente', 418, 863],
        ['retroalimentacion.png', 'Retroalimentación', 420, 865],
      ]),
    },
  },
  {
    id: 'serviup', name: 'ServiUp', category: 'Servicios locales', color: 'mint',
    summary: 'Una aplicación que conecta a quienes ofrecen y buscan servicios en Arauca.',
    details: 'Construí con mi equipo una aplicación para publicar solicitudes, postular servicios y comunicarse por chat. Incluimos autenticación, ubicación aproximada con Google Maps y funciones offline para conexiones inestables.',
    stack: ['Flutter', 'Firebase', 'Google Maps'],
    gallery: {
      mobile: shots('serviup', [
        ['inicio.jpg', 'Inicio de sesión', 610, 1356],
        ['prestador.jpg', 'Vista del prestador', 610, 1356],
      ]),
    },
  },
];

export const experience = [
  {
    company: 'Live Loyalty Solutions S.A.S.',
    role: 'Ingeniero de software freelance',
    dates: 'Feb 2026 – Jul 2026 · Remoto',
    description: 'Me encargué de la evolución, el soporte y los despliegues de la plataforma de incentivos para Nutresa en aproximadamente 59 entornos independientes. Desarrollé funcionalidades, resolví incidentes, optimicé consultas, recuperé datos y administré infraestructura en AWS.',
    stack: ['Laravel', 'Vue.js', 'MySQL', 'EC2', 'Aurora', 'RDS', 'Amplify'],
  },
  {
    company: 'AUMENTAR SAS',
    role: 'Programador full stack',
    dates: 'Feb 2024 – Feb 2026 · Tiempo completo',
    description: 'Trabajé en un equipo pequeño desde el análisis hasta el despliegue y el soporte. Contribuí al desarrollo de la plataforma de incentivos y fui uno de los desarrolladores principales de la aplicación web y móvil para la OTRI de la Universidad Distrital Francisco José de Caldas. Administré Firebase, incluida la autenticación, Firestore y el almacenamiento, y coordiné despliegues en distintos entornos.',
    stack: ['Flutter', 'Dart', 'Firebase', 'Laravel', 'Vue.js', 'AWS'],
  },
];
