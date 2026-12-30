export const skills = [
  {
    category: 'Frontend',
    skills: [
      { name: 'React.js', icon: 'assets/icons/react.svg', description: 'Biblioteca para interfaces de usuario', level: 'intermediate' },
      { name: 'JavaScript', icon: 'assets/icons/js.svg', description: 'Lenguaje de programación web', level: 'intermediate' },
      { name: 'HTML', icon: 'assets/icons/html.svg', description: 'Estructura de páginas web', level: 'intermediate' },
      { name: 'CSS', icon: 'assets/icons/css3.svg', description: 'Estilos y diseño web', level: 'intermediate' },
    ],
  },
  {
    category: 'Backend',
    skills: [
      { name: 'Node.js', icon: 'assets/icons/nodejs.svg', description: 'Entorno de ejecución de JavaScript para backend', level: 'basic' },
      { name: 'Express.js', icon: 'assets/icons/express.svg', description: 'Framework para Node.js', level: 'basic' },
      { name: 'PHP', icon: 'assets/icons/php.svg', description: 'Lenguaje para desarrollo web del lado del servidor', level: 'basic' },
    ],
  },
  {
    category: 'Bases de Datos',
    skills: [
      { name: 'MySQL', icon: 'assets/icons/sql.svg', description: 'Base de datos relacional', level: 'basic' },
    ],
  },
  {
    category: 'Gestión',
    skills: [
      { name: 'Git', icon: 'assets/icons/git.svg', description: 'Control de versiones', isTool: true },
      { name: 'GitHub', icon: 'assets/icons/github.svg', description: 'Plataforma de colaboración', isTool: true },
      { name: 'VS Code', icon: 'assets/icons/vscode.svg', description: 'Editor de código', isTool: true },
      { name: 'Slack', icon: 'assets/icons/slack.svg', description: 'Comunicación y colaboración', isTool: true },
      { name: 'Jira', icon: 'assets/icons/jira.svg', description: 'Gestión de proyectos y tareas', isTool: true },
    ],
  },
];

export const additionalSkills = [
  { key: 'operatingSystems', items: ['Windows', 'Linux', 'Mac'] },
  { key: 'office', items: ['Word', 'Excel', 'PowerPoint'] },
  { key: 'languages', items: ['Español (nativo)'] },
];
