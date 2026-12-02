import bressoliumImagen from "./assets/Presentación Bressolium.png";
import imagencv from "./assets/imagencv.png";

export const perfil = {
  nombre: "Bárbara González",
  titulo: "Desarrolladora Frontend (React · TypeScript)",
  sobreMi:
    "Desarrolladora frontend centrada en React y TypeScript, con experiencia previa en fotografía, producción digital y gestión de proyectos. Más de 15 años trabajando en equipos de diseño, postproducción, desarrollo y con clientes me han enseñado a comunicarme con claridad, compartir responsabilidades y adaptarme rápidamente a nuevas herramientas, procesos y entornos, desde estudios creativos hasta equipos de software. Me importan las interfaces limpias, accesibles y cuidadas visualmente, y busco un equipo donde seguir creciendo mientras aporto mis habilidades técnicas, mi mirada para el diseño y mi forma colaborativa de trabajar.",
  contacto: {
    telefono: "676 338 354",
    email: "gonzalezperez.barbara@gmail.com",
    linkedin: "https://www.linkedin.com/in/barbara-gonzalez-perez/",
    github: "https://github.com/barbarabur",
    web: "https://barbarabur.github.io/cv_web/",
  },
};

export const aptitudes = [
  {
    titulo: "Habilidades técnicas",
    items: [
      "Base frontend: React, TypeScript, JavaScript, HTML, CSS, Redux",
      "Estilos e interfaz: Tailwind CSS, Bootstrap, Diseño responsive",
      "También he trabajado con: Angular, Node.js, PHP, Laravel, SQL, AWS",
      "Control de versiones: Git, GitHub, GitLab",
      "Herramientas: Trello, Notion",
      "Metodologías: TDD, Certified Scrum Developer (CSD), Design thinking",
      "Diseño y contenido digital: Adobe Creative Suite",
    ],
  },
  {
    titulo: "Competencias Profesionales",
    items: [
      "Trabajo en equipo y colaboración con perfiles multidisciplinares",
      "Adaptabilidad a nuevos entornos, herramientas y metodologías",
      "Comunicación clara con personas técnicas y no técnicas",
      "Coordinación de equipos y gestión de proyectos",
      "Organización y planificación",
      "Atención al detalle",
    ],
  },
  {
    titulo: "Idiomas",
    tipo: "idiomas",
    items: [
      { nombre: "Inglés", nivel: "C2" },
      { nombre: "Español", nivel: "Nativo" },
      { nombre: "Valenciano", nivel: "B2" },
    ],
  },
  {
    titulo: "Información adicional",
    tipo: "info",
    items: ["Carnet de conducir y vehículo propio"],
  },
];

export const experiencia = [
  {
    empresa: "Sopra Steria",
    puesto: "Desarrolladora Frontend (Prácticas)",
    lugar: "Valencia",
    fechas: "Mar 2026 - may 2026",
    tareas: [
      "Desarrollo de funcionalidades frontend con React y Angular, estilos con Tailwind y Bootstrap e integración de APIs, como parte de un equipo de desarrollo.",
      "Adaptación rápida a una nueva empresa, dos frameworks y el flujo de trabajo del equipo, colaborando a diario e incorporando feedback.",
    ],
  },
  {
    empresa: "Saltarinas S.L.",
    puesto: "Gestora de proyectos",
    lugar: "Valencia",
    fechas: "Feb 2022 - Nov 2024",
    tareas: [
      "Coordinación de equipos multidisciplinares, alineando objetivos, plazos y responsabilidades para entregar proyectos de principio a fin.",
      "Interlocución entre clientes, equipos internos y proveedores, convirtiendo requisitos en tareas y documentación clara.",
      "Gestión de planificación y seguimiento, compras y licitaciones, documentación técnica e informes de proyecto.",
    ],
  },
  {
    empresa: "Estudio Fotográfico Carlos Gutiérrez, Attitude Fotografía, Arena Studio",
    puesto: "Post-producción digital",
    lugar: "Valencia",
    fechas: "Jun 2008 - Feb 2022",
    tareas: [
      "Trabajo durante 14 años en tres estudios, adaptándome a distintos clientes, equipos, flujos de trabajo y estándares técnicos.",
      "Gestión integral de flujos digitales y coordinación del equipo de postproducción.",
      "Diseño de maquetaciones y optimización de recursos digitales para cumplir requisitos técnicos específicos.",
    ],
  },
];

export const educacion = [
  { titulo: "C.F.G.S. Desarrollo de Aplicaciones Web", 
    centro: "CEED-CV", 
    fechas: "Sept 2021 - 2026" },
  {
    titulo: "Licenciatura Comunicación Audiovisual",
    centro: "Universitat Politècnica de València",
    fechas: "Sept 2001 - Jun 2006",
  },
  { titulo: "C.F.G.S Imagen", 
    centro: "Colegio Juan Comenius", 
    fechas: "Sept 1999 - Jun 2001" },
];

export const contenido = {
  es: {
    perfil,
    aptitudes,
    experiencia,
    educacion,
    titulos: {
      sobreMi: "_SOBRE_MI",
      aptitudes: "_APTITUDES",
      experiencia: "_EXPERIENCIA_LABORAL",
      educacion: "_EDUCACIÓN",
      menu: {
        perfil: "Sobre mí",
        aptitudes: "Aptitudes",
        educacion: "Educación",
        experiencia: "Experiencia",
        proyectos: "Proyectos",
      },
      idioma: "English version",
      proyectos: "_PROYECTOS_PERSONALES",
    },
    proyectos: {
      descripcion: "Proyectos personales",
      items: [
        {
          nombre: "Bressolium",
          imagen: bressoliumImagen,
          descripcion: "PFG. Diseño, desarrollo y despliegue de un videojuego colaborativo",
          url: "https://github.com/Michelle-Sebi/Bressolium",
        },
        {
          nombre: "CV personal",
          imagen: imagencv,
          descripcion: "Web de muestra con mi Curriculum on-line",
          url: "https://github.com/barbarabur/cv_web",
        },
      ],
    },
  },
  en: {
    perfil: {
      nombre: "Bárbara González",
       titulo: "Frontend Developer (React · TypeScript)",
      sobreMi:
         "Frontend Developer focused on React and TypeScript, with a background in photography, digital production and project management. Over 15 years working in teams of designers, post-producers, developers and clients have taught me to communicate clearly, share responsibility and adapt quickly to new tools, processes and environments, from creative studios to software teams. I care about clean, accessible and visually polished interfaces, and I am looking for a team where I can keep growing while contributing my technical skills, my eye for design and my collaborative way of working.",
      contacto: {
        telefono: "676 338 354",
        email: "gonzalezperez.barbara@gmail.com",
        linkedin: "https://www.linkedin.com/in/barbara-gonzalez-perez/",
        github: "https://github.com/barbarabur",
        web: "https://barbarabur.github.io/cv_web/",
      },
    },
    aptitudes: [
      {
        titulo: "Technical Skills",
        items: [
          "Frontend core: React, TypeScript, JavaScript, HTML, CSS, Redux",
          "Styling & UI: Tailwind CSS, Bootstrap, Responsive design",
          "Also worked with: Angular, Node.js, PHP, Laravel, SQL, AWS",
          "Version control: Git, GitHub, GitLab",
          "Tools: Trello, Notion",
          "Methodologies: TDD, Certified Scrum Developer (CSD), Design thinking",
          "Design & digital content: Adobe Creative Suite",
        ],
      },
      {
        titulo: "Soft skills",
        items: [
          "Teamwork and collaboration with multidisciplinary profiles",
          "Adaptability to new environments, tools and methodologies",
          "Clear communication with technical and non-technical people",
          "Team coordination and project management",
          "Organization and planning",
          "Attention to detail",
        ],
      },
      {
        titulo: "Languages",
        tipo: "idiomas",
        items: [
          { nombre: "English", nivel: "C2" },
          { nombre: "Spanish", nivel: "Native" },
          { nombre: "Valencian", nivel: "B2" },
        ],
      },
      {
        titulo: "Additional information",
        tipo: "info",
        items: ["Full driving license and own vehicle"],
      },
    ],
    experiencia: [
      {
        empresa: "Sopra Steria",
        puesto: "Frontend Developer (Internship)",
        lugar: "Valencia",
        fechas: "Mar 2026 - May 2026",
         tareas: [
           "Worked as part of a development team building front-end features with React and Angular, styled with Tailwind and Bootstrap, and integrating APIs.",
           "Adapted quickly to a new company, two frameworks and the team's workflow, collaborating daily with colleagues and incorporating feedback.",
         ],
      },
      {
        empresa: "Saltarinas S.L.",
        puesto: "Project Manager",
        lugar: "Valencia",
        fechas: "Feb 2022 - Nov 2024",
        tareas: [
           "Coordinated multidisciplinary teams, aligning goals, deadlines and responsibilities to deliver projects end to end.",
           "Acted as the link between clients, internal teams and suppliers, translating requirements into clear tasks and documentation.",
           "Managed planning and tracking, procurement and bidding processes, technical documentation and project reporting.",
        ],
      },
      {
        empresa: "Estudio Fotográfico Carlos Gutiérrez, Attitude Fotografía, Arena Studio",
        puesto: "Digital post-production",
        lugar: "Valencia",
        fechas: "Jun 2008 - Feb 2022",
         tareas: [
           "Worked for 14 years across three studios, adapting to different clients, teams, workflows and technical standards.",
           "Managed digital workflows end to end and coordinated the post-production team.",
           "Designed layouts and optimized digital assets, delivering content that met specific technical requirements.",
         ],
      },
    ],
    educacion: [
      {
        titulo: "Higher Technician in Web Application Development (CFGS Desarrollo de Aplicaciones Web)",
        centro: "CEED-CV",
        fechas: "Sep 2021 - 2026",
      },
      {
        titulo: "Bachelor's Degree in Audiovisual Communication",
        centro: "Universitat Politècnica de València",
        fechas: "Sep 2001 - Jun 2006",
      },
      {
        titulo: "HND in Photography and Audiovisual Imaging (CFGS Imagen)",
        centro: "Colegio Juan Comenius",
        fechas: "Sep 1999 - Jun 2001",
      },
    ],
    titulos: {
      sobreMi: "_ABOUT_ME",
      aptitudes: "_SKILLS",
      experiencia: "_WORK_EXPERIENCE",
      educacion: "_EDUCATION",
      menu: {
        perfil: "About me",
        aptitudes: "Skills",
        educacion: "Education",
        experiencia: "Experience",
        proyectos: "Projects",
      },
      idioma: "Versión española",
      proyectos: "_PERSONAL_PROJECTS",
    },
    proyectos: {
      descripcion: "Personal student projects",
      items: [
        {
          nombre: "Bressolium",
          imagen: bressoliumImagen,
          descripcion: "Final degree project: design, development and deployment of a collaborative video game.",
          url: "https://github.com/Michelle-Sebi/Bressolium",
        },
        {
          nombre: "Personal CV",
          imagen: imagencv,
          descripcion: "Showcase website for my online CV.",
          url: "https://github.com/barbarabur/cv_web",
        },
      ],
    },
  },
};
