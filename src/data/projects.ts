export interface Project {
  title: string
  description: string
  tags: string[]
  repoUrl?: string
  liveUrl?: string
}

export const projects: Project[] = [
  {
    title: 'Proyecto de ejemplo',
    description:
      'Describe aquí un proyecto real: qué problema resuelve, qué stack usaste y qué aprendiste.',
    tags: ['React', 'TypeScript', 'Vite'],
    repoUrl: 'https://github.com/tu-usuario/tu-proyecto',
    liveUrl: '',
  },
]
