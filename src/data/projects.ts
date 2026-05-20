export type Project = {
  number: string;
  title: string;
  year: string;
  category: string;
  description: string;
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Optional path to an image inside /public. Falls back to a typographic placeholder. */
  image?: string;
};

// TODO: Reemplaza estos placeholders con tus proyectos reales (links, screenshots, stack).
export const projects: Project[] = [
  {
    number: '01',
    title: 'Plataforma de gestión comercial',
    year: '2025',
    category: 'Aplicación web',
    description:
      'Sistema fullstack para administración de ventas, inventario y reportes en tiempo real para pequeñas empresas.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'MySQL'],
    liveUrl: '#',
    repoUrl: '#',
  },
  {
    number: '02',
    title: 'Identidad visual para marca local',
    year: '2025',
    category: 'Branding · Web',
    description:
      'Identidad visual completa con landing page interactiva, sistema de tokens y guía de marca documentada.',
    stack: ['Astro', 'Figma', 'Tailwind'],
    liveUrl: '#',
  },
  {
    number: '03',
    title: 'API REST + panel administrativo',
    year: '2024',
    category: 'Backend · Dashboard',
    description:
      'API construida en Laravel con panel de control en React; autenticación, roles y reportes exportables.',
    stack: ['Laravel', 'React', 'MySQL', 'PHP'],
    repoUrl: '#',
  },
  {
    number: '04',
    title: 'Automatización de contenido visual',
    year: '2024',
    category: 'Automatización · Creatividad',
    description:
      'Pipeline en Python que genera contenido para redes sociales a partir de plantillas, integrado con APIs de IA.',
    stack: ['Python', 'Node.js', 'APIs'],
    repoUrl: '#',
  },
];
