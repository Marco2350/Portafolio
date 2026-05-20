export type SkillGroup = {
  category: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    category: 'Lenguajes',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'PHP',
      'Python',
      'SQL',
    ],
  },
  {
    category: 'Frontend',
    items: [
      'React',
      'Next.js',
      'Tailwind CSS',
      'Responsive Design',
      'Accesibilidad Web',
      'SEO Técnico',
    ],
  },
  {
    category: 'Backend',
    items: [
      'Node.js',
      'Laravel',
      'APIs REST',
      'Autenticación',
      'Validación de datos',
      'Manejo de archivos',
    ],
  },
  {
    category: 'Bases de Datos',
    items: [
      'MySQL',
      'PostgreSQL',
      'Diseño de bases de datos',
      'Relaciones y consultas SQL',
    ],
  },
  {
    category: 'Herramientas',
    items: [
      'Git & GitHub',
      'Vercel',
      'Figma',
      'Visual Studio Code',
      'Postman',
      'npm',
    ],
  },
  {
    category: 'DevOps & Deploy',
    items: [
      'Deploy en Vercel',
      'Variables de entorno',
      'Dominios y DNS',
      'Linux básico',
      'Docker básico',
    ],
  },
  {
    category: 'IT & Infraestructura',
    items: [
      'Redes',
      'Soporte técnico',
      'Infraestructura tecnológica',
      'Instalación de cámaras de seguridad',
      'Mantenimiento de equipos',
      'Cableado estructurado',
      'Configuración de routers',
    ],
  },
];
