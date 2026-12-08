
export interface Project {
  id: string
  title: string
  stack: string[]
  demoUrl?: string
  repoUrl?: string
  description?: string
  image?: string
}

export const projects: Project[] = [
  {
    id: '4',
    title: 'Burrow',
    stack: ['Kotlin', 'Jetpack Compose', 'Wear OS', 'TypeScript', 'Vercel', 'PostgreSQL'],
    description:
      'Family voice assistant for the Galaxy Watch. Say "I spent $45 on gas" or "remind me to call the doctor on Thursday" and it is saved as an expense, task, event or shopping item. A rule-based Spanish parser (no AI, no tokens), a serverless API on Vercel with encrypted records in Neon Postgres, a shared web app for the family, and a phone app that installs and updates the watch app.'
  },
  {
    id: '5',
    title: 'MazdaLauncher',
    stack: ['Kotlin', 'Android'],
    description:
      'Lightweight home-screen launcher for the Android head unit in my car (800x480, 2 GB RAM). Built to work entirely with the car’s knob and buttons, with an editable app bar, GPS speedometer, photo backgrounds, night mode and themes, and no third-party dependencies.'
  },
  {
    id: '6',
    title: 'Internal Company Hub',
    stack: ['Python', 'FastAPI', 'HTMX', 'DaisyUI', 'PostgreSQL'],
    description:
      'Internal web hub for a company’s team: a generator for technical documents plus small everyday tools. Server-rendered with FastAPI and HTMX, with user accounts, hashed passwords, login rate limiting and deployment to either Vercel or an on-premise Windows server.'
  },
  {
    id: '1',
    title: 'Shorty',
    stack: ['React', 'Vite', 'TypeScript', 'TailwindCSS'],
    image: '/projects/ShortyURL.png',
    repoUrl: 'https://github.com/brahian117/urlshortenerweb',
    demoUrl: 'https://shtu.vercel.app/',
    description:
      'Modern URL shortening web app built with React and TypeScript. Provides a clean UI, fast client-side performance, and seamless integration with a custom REST API for URL creation and redirection.'
  },
  {
    id: '2',
    title: 'URLShortenerAPI',
    stack: ['C#', 'ASP.NET', 'SQL Server', 'EF', 'Azure'],
    image: '/projects/ShortyAPI.png',
    repoUrl: 'https://github.com/brahian117/urlshortenerapi',
    demoUrl: 'https://shtu.vercel.app/',
    description:
      'RESTful API developed with ASP.NET and Entity Framework to manage URL shortening and redirections. Implements persistent storage, scalable architecture, and cloud deployment on Azure.'
  },
  {
    id: '3',
    title: 'PatronusBazar',
    image: '/projects/Patronus.png',
    stack: ['Angular', 'C#', 'TypeScript', 'MySQL', 'CSS'],
    repoUrl: 'https://github.com/Brahian117/PatronusBazar',
    description:
      'Full-stack e-commerce platform inspired by the Harry Potter universe. Built with Angular on the frontend and a C# backend, featuring product management, dynamic views, and database integration with MySQL.'
  }
];

