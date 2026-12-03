window.Portfolio = window.Portfolio || {};
Portfolio.data = {
  profile: {
    name: 'Miguel Ángel Pérez García',
    photo: 'assets/images/perfil.jpeg', 
    github: 'https://github.com/peres12478?tab=repositories', 
    about: [
      'Tengo 17 años , nací el 19 de abril de 2009 desde pequeño me ha encantado el área de las ciencias exactas por lo que siempre me he encaminado por este camino.',
      'Quiero ser un gran ingeniero en sistemas , quiero graduarme de la UCO y actualmete estoy buscando una beca para poder estudiar allí , yo no solo quiero quedarme como ingeniero si no que tambien quiero ampliar mis conocimientos hasta las espcialidades de inteligencia artificial y ciberseguridad ampliando en gran medida mis conocimientos'
    ]
  },
  skills: [
    { name: 'Desarrollo web', items: [
      { name:'HTML5', logo:'html5', level:80, description:'Lenguaje de marcado que estructura el contenido de las páginas web.', use:'Organizar textos, enlaces, imágenes, formularios y otros elementos de una página.' },
      { name:'CSS3', logo:'css3', level:80, description:'Lenguaje de hojas de estilo que define la apariencia de los documentos HTML.', use:'Diseño visual, distribuciones, animaciones y adaptación a diferentes pantallas.' },
      { name:'JavaScript', logo:'javascript', level:80, description:'Lenguaje de programación que permite incorporar comportamiento dinámico a las páginas web.', use:'Eventos, interfaces interactivas, validaciones y manipulación del DOM.' },
      
    ]},
    { name:'Lenguajes de programación', items: [
      { name:'Python', logo:'python', level:75, description:'Lenguaje de programación de propósito general con una sintaxis legible.', use:'Automatización, inteligencia artificial, ciencia de datos y visión artificial.' },
      { name:'Java', logo:'java', level:60, description:'Lenguaje de programación multiplataforma con soporte para programación orientada a objetos.', use:'Aplicaciones, servicios y sistemas empresariales.' },
      { name:'C#', logo:'csharp', level:80, description:'Lenguaje de programación de propósito general del ecosistema .NET.', use:'Aplicaciones de escritorio, servicios web y videojuegos.' },
      { name:'C++', logo:'cplusplus', level:60, description:'Lenguaje de programación que permite un control detallado de los recursos del sistema.', use:'Robótica, sistemas embebidos y software de alto rendimiento.' }
    ]},
    { name:'Herramientas y tecnologías', items: [
      { name:'Git y GitHub', logo:'github', level:85, description:'Git es un sistema de control de versiones. GitHub permite alojar repositorios y colaborar.', use:'Gestionar versiones, compartir código y trabajar en equipo.' },
      { name:'Arduino', logo:'arduino', level:70, description:'Plataforma electrónica de desarrollo basada en hardware y software abiertos.', use:'Sensores, robótica, automatización y prototipos.' },
      { name:'OpenCV', logo:'opencv', level:75, description:'Biblioteca de código abierto para procesamiento de imágenes y visión artificial.', use:'Detección, inspección visual y análisis de imágenes.' },
      { name:'VS Code', logo:'vscode', level:90, description:'Editor de código fuente extensible.', use:'Escritura, organización y depuración de código.' }
    ]},
    { name:'Idiomas', items: [
      { name:'Inglés', logo:'english', level:50, languageLevel:'Por definir', description:'Idioma de gran importancia para la comunicación internacional, la ciencia y la tecnología.', use:'Leer documentación técnica, estudiar y comunicarse.' }
    ]}
  ],
  // Set sampleLevels to false only once all levels have been reviewed.
  sampleLevels: false,
  projects: [
    { name:'V.I.T.A', category:'Visión artificial', description:' control y calidad de fechas de vencimiento por medio de Vision artificial Utilizando librerias como Pytorch , OpenCV permitiendo asi un control de calidad.', technologies:['OpenCv','Python','Yolo'], repository:'https://github.com/peres12478/V.I.T.A', private:false },
    { name:'Parqueadero-Inteligente', category:'Visión artificial', description:'Deteccion automatica de placas de vehiculo para ingresarlas en un servidor web dado por una Esp32 y asi poder acceder a su informacion cuando sea siempre y cuando esten conectados ala misma red.', technologies:['Python','OpenCV','Arduino','Yolo'], repository:'https://github.com/peres12478/Parqueadero-Inteligente', private:false },
    { name:'The-Traument', category:'VideoJuego', description:'Proyecto personal de un videojuego desarrollado en Unity.', technologies:['c#'], repository:'https://github.com/peres12478/The-Traument', private:true },
    { name:'Astro-School', category:'Software', description:'istema de creación de profesores y estudiantes integrada a una base de datos.', technologies:['java','SQL'], repository:'https://github.com/peres12478/Astro-School', private:false },
    { name:'Proyecto-Angular', category:'Software', description:'Sistema de practica en angular probando distintas funciones .', technologies:['TypeScript','Html' , 'Angular' , 'CSS'], repository:'https://github.com/peres12478/Proyecto_Angular', private:false }
  ],
  experience: [
    { role:'Programador', organization:'Nutreo', date:'Fecha de inicio : 12/03/2026', logo:'assets/images/Nutreo.jpg', description:'Para esta empresa se creo el repositorio V.I.T.A.', details:'Miguel Ángel es el programador del equipo desarollando la herramienta para el control de la calidad de fechas de vencimiento , Miguel Ángel mas puntualmente entreno el modelo Yolo , programo el sistema .', technologies:['Python','Trabajo en equipo', 'Yolo' , 'OpenCv' , 'Pytorch' , 'Gestion empresarial'] },
    { role:'Programador', organization:'Spixers', date:'Fecha de ingreso : 04/03/2024', logo:'', description:'Aqui se recopilan multiples proyectos tanto de electronica , diseño , programacion ya que esta es una entidad educativa la cual se enfoca en el desarollo hablidades con la robotica.', details:'A la hora de tomar un cargo dentro del equipo yo elijó el rol de programador o Ingeniero de sistemas ya que me encargo de lo que es la creacion y desarollo del software que se va utilizar en el reto asignado.', technologies:['VsCode','Trabajo en Equipo' , 'Oneshape' , 'Microcontroladores (Arduino , Esp32)'] }
  ],
  interests: [
    { name:'Astronomía', icon:'orbit', subtitle:'Exploración del universo', reason:'La astronomia es simplemente una rama de la Física la cual quiere explicar esos fenomenos que no son visibles a simple vista , y eso es lo que me encanta de la Astronomia que me permire comprender esos objetos , cuerpos inmensos presentes en el universo destacando asi los agujeros negros.' },
    { name:'Matemáticas', icon:'sigma', subtitle:'Razonamiento y lógica', reason:'Las Matemáticas son ese lenguaje complejo y fascinante el cual me permite comprender el universo y como funciona.' },
    { name:'Física', icon:'atom', subtitle:'Comprender la naturaleza', reason:'Si las Matemáticas son el lenguaje , la fisica es la materia ya que para mi Física es la materia que me brinda esas herramientas numericas para poder comprobar el mundo esto por medio de formulas y explicaciones a esos fenomenos fascinantes que no son tan simples como aparentan.' },
    { name:'Aprendizaje continuo', icon:'book-open', subtitle:'Curiosidad intelectual', reason:'Disfruto estudiar, investigar y adquirir conocimientos que me permitan comprender diferentes disciplinas.' }
  ]
};
