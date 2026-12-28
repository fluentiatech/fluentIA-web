// «docs/textos/en/», tal cual: un cambio se hace en el documento y aquí.
import { RUTAS } from '../../../lib/rutas';
import type { es, fichas as fichasEs } from '../es';

export const fichas: typeof fichasEs = {
  web: { nombre: 'Website and shop', ruta: RUTAS.web.en, ver: 'See Website and shop' },
  automatizacion: { nombre: 'Automation', ruta: RUTAS.automatizacion.en, ver: 'See Automation' },
  ia: { nombre: 'AI', ruta: RUTAS.ia.en, ver: 'See AI' },
  medida: { nombre: 'Custom software', ruta: RUTAS.medida.en, ver: 'See Custom software' },
};

export const en: typeof es = {
  saltar: 'Skip to content',
  navegacion: [
    { texto: 'Services', ruta: RUTAS.servicios.en, seccion: '/en/services/' },
    { texto: 'How we work', ruta: RUTAS.comoTrabajamos.en },
    { texto: 'About', ruta: RUTAS.nosotros.en },
  ],
  menu: 'Main menu',
  abrirMenu: 'Menu',
  whatsapp: 'WhatsApp',
  contacto: 'Contact',
  otroIdioma: 'Español',
  cierre: {
    titulo: 'Tell us which task takes up most of your time.',
    texto: 'In 30 minutes we look at how you do it today. Afterwards you get a one-page written summary of what we would do first. It is free.',
    altMaquina: 'The assembled machine: intake, wheel, lens, rollers and tray.',
  },
  diagnostico: {
    boton: 'Book your free assessment',
    mensaje: 'Hello, I would like to book the free 30-minute assessment.',
    ruta: RUTAS.diagnostico.en,
  },
  hojaEjemplo: {
    titulo: 'What we would do first',
    lineas: [
      'Send orders from your website to your business software.',
      'Prepare the invoice from each order.',
      'Let the customer know when their order leaves.',
    ],
    rotulo: 'Example',
  },
  paginaDiagnostico: {
    titulo: 'Free 30-minute assessment for your business | fluentIA',
    descripcion: 'A 30-minute conversation about your business and what can be automated. Afterwards you get a one-page written summary of what we would do first. Free.',
    titular: { grande: '30 minutes', resto: 'and one page with what we would do first' },
    entradilla: 'We talk about your business and the tasks that can be automated. Afterwards you get a one-page written summary. It is free.',
    irFormulario: 'Go to the form',
    whatsapp: 'Book by WhatsApp',
    pasos: {
      titulo: 'What happens when you book',
      escribes: {
        titulo: 'You write to us',
        texto: 'Tell us what your business does and which task takes up most of your time. We reply to arrange a day.',
      },
      hablamos: {
        titulo: 'We talk for 30 minutes',
        texto: 'In person or remotely, by phone or video call. You explain how you work today and we look at what can be automated.',
      },
      recibes: { titulo: 'You get one page', texto: 'A written summary of what we would do first.' },
    },
    formulario: 'Book the assessment',
    boton: 'Send your request',
    preparar: {
      titulo: 'If you want to prepare',
      texto: 'Think about these three things. If you don’t know one of them, we look at it when we talk.',
      lista: [
        {
          titulo: 'Which task you repeat',
          texto: 'Entering orders by hand, preparing invoices, confirming appointments or answering the same emails.',
        },
        { titulo: 'What you do it with', texto: 'The software, spreadsheets or paper you use now.' },
        { titulo: 'Who does it', texto: 'You, someone on your team or several people.' },
      ],
    },
  },
  paginaContacto: {
    titulo: 'Contact us in Albacete | fluentIA',
    descripcion: 'Write to fluentIA using the form, WhatsApp or email. We are based in Albacete and work throughout Spain, remotely and in person.',
    titular: 'Get in touch',
    entradilla: 'Tell us what you need using the form, WhatsApp or email. We are based in Albacete and work throughout Spain, remotely and in person.',
    mensaje: 'Hello, I am writing to you from the fluentIA website.',
    formulario: 'Your message',
    boton: 'Send your message',
    irFormulario: 'Go to the form',
    whatsapp: 'Write by WhatsApp',
    correo: 'Email',
    lugar: { titulo: 'In Albacete and throughout Spain', texto: 'Remotely and in person.' },
    cierre: {
      titulo: 'The assessment is free and takes 30 minutes',
      texto: 'We talk about your business, and afterwards you get a one-page written summary of what we would do first.',
    },
  },
  formulario: {
    campos: {
      nombre: {
        etiqueta: 'Your name or company',
        errores: {
          obligatorio: 'Enter your name or your company’s name.',
          largo: 'Use 120 characters or fewer.',
        },
      },
      email: {
        etiqueta: 'Email address',
        errores: {
          obligatorio: 'Enter your email address so that we can reply.',
          formato: 'Check your email address. It should look like name@company.com.',
          largo: 'Use 254 characters or fewer.',
        },
      },
      necesidad: {
        etiqueta: 'What you need',
        errores: { obligatorio: 'Choose an option. If you are unsure, select ‘I’m not sure’.' },
      },
      mensaje: {
        etiqueta: 'Tell us about it',
        ayuda: 'For example, which task you repeat and what software you use for it. Do not include passwords or your customers’ details.',
        errores: {
          obligatorio: 'Tell us what you need in a sentence or two.',
          largo: 'Your message is too long. Use 2,000 characters or fewer.',
        },
      },
      privacidad: {
        antes: 'I have read the',
        enlace: 'privacy policy (in Spanish, opens in a new tab)',
        despues: 'and I agree that you may use my details to reply to me.',
        errores: { obligatorio: 'Tick the box so that we can use your details to reply to you.' },
        hreflang: 'es',
      },
    },
    necesidades: [
      { valor: 'web', texto: 'A website or an online shop' },
      { valor: 'automatizacion', texto: 'Automating tasks or connecting software' },
      { valor: 'ia', texto: 'Using AI with emails or documents' },
      { valor: 'programa', texto: 'Custom software' },
      {
        valor: 'demo-expedienta',
        texto: 'Expedienta demo (software for accountancy firms in Spain)',
        peticion: 'demo-expedienta',
      },
      { valor: 'no-lo-tengo-claro', texto: 'I’m not sure' },
    ],
    trampa: 'Leave this field empty',
    aviso: 'FLUENTIA DIGITAL, S.L. will use these details to reply to you. If we do not end up working together, we delete them after 12 months. You can ask us to delete them sooner by writing to',
    enviando: 'Sending',
    fallo: 'We could not confirm that your message reached us. What you wrote is still here. Try again, or write to us by WhatsApp or email.',
    whatsapp: 'WhatsApp',
    correo: 'Email',
    rutas: { recibido: RUTAS.recibido.en, privacidad: '/privacidad' },
  },
  recibido: {
    titulo: 'Message received | fluentIA',
    descripcion: 'Confirmation that your message has reached fluentIA.',
    titular: 'We have received your message',
    texto: 'We will reply to the email address you gave us.',
    volver: 'Back to the home page',
  },
  paginaMetodo: {
    titulo: 'How we work, from assessment to training | fluentIA',
    descripcion: 'We start from what you already use, work in stages with a demonstration in each one, leave it running and show your team how to use it.',
    titular: 'What happens from the first conversation until you are using it',
    entradilla: 'First we talk for 30 minutes and send you one page with what we would do. If you decide to go ahead, the work has these four steps.',
    pedimos: 'What we need from you:',
    recibes: 'What you get:',
    pasos: [
      {
        titulo: 'We start from what you already have',
        texto: 'We look at the task with the person who does it: which program they open, what they copy, who they ask and what they do when something is missing. Together we decide what stays as it is and what gets connected.',
        pedimos: 'some time with that person and access to the software involved.',
        recibes: 'the order of the stages, with what goes into each one, and a fixed quote in writing.',
      },
      {
        titulo: 'We work in stages, with a demonstration in each one',
        texto: 'We divide the work into parts that can be tested. At the end of each part you see it working and tell us what is missing or what you would change. We use that to prepare the next one.',
        pedimos: 'at the demonstration, the people who will use it and someone who can make decisions.',
        recibes: 'a part you can already test.',
      },
      {
        titulo: 'We leave it up and running',
        texto: 'We put it to work in your business, with your data and connected to your software. We check the whole task with you, from the first step to the last.',
        pedimos: 'a quiet time in which to make the change.',
        recibes: 'the tool in use.',
      },
      {
        titulo: 'We show you how to use it',
        texto: 'Each person practises their own part: whoever prepares orders learns that, and whoever does the invoicing learns theirs. We also go over what to do when an alert appears. Training is included in the service.',
        pedimos: 'for the people who will use it every day to be there.',
        recibes: 'a team that knows how to use it.',
      },
    ],
    demostracion: {
      notas: [
        'The delivery note comes out right.',
        'The comments field is missing.',
        'Change the order of the list.',
      ],
      rotulo: 'Example',
    },
    altMaquina: 'The assembled machine, up and running.',
    despues: {
      titulo: 'Maintenance is up to you',
      parrafos: [
        'You can look after it yourself with the training you have had, or take out a maintenance contract. It is optional and we discuss it before we finish, once you have seen what gets used and what needs watching.',
        'If you want to add another service later, we connect it to what is already running.',
      ],
    },
    donde: {
      titulo: 'In Albacete and throughout Spain',
      texto: 'We work in person and remotely. Demonstrations can also take place by video call.',
    },
    plazo: {
      titulo: 'How long it takes depends on the work to be done',
      texto: 'It depends on how many programs need connecting, the state of the data and how much time your team can spend on testing. Once the assessment is done, we can talk about dates for something specific.',
    },
    cierre: {
      titulo: 'The first step takes 30 minutes',
      texto: 'In person, by phone or by video call. Bring a task that takes up your time, and afterwards we tell you in writing where we would start.',
    },
  },
  paginaServicios: {
    titulo: 'Services: websites, automation, AI and software | fluentIA',
    descripcion: 'Website and shop, automation, AI and custom software. Four services you can hire separately, connected to the software you already use.',
    titular: 'Four services connected to the software you already use',
    entradilla: 'You can hire just one. If you add another later, we connect it to the first and to the software you already run your business with.',
    usas: {
      titulo: 'What you already use',
      programas: ['Invoicing', 'Stock control', 'Calendar', 'Email', 'Spreadsheets'],
    },
    problemas: {
      titulo: 'Choose by the problem you have',
      nota: 'This is a first guide. In the assessment we look at how you do the task, and the order may turn out different.',
      empezar: 'We would start with',
      lista: [
        {
          ...fichas.web,
          id: 'web',
          problema: 'Orders and enquiries come in by phone and get written down by hand',
          texto: 'Company websites, online shops and booking pages that put each request where your team works.',
        },
        {
          ...fichas.automatizacion,
          id: 'automatizacion',
          problema: 'Someone copies the same data from one program to another',
          texto: 'What you now copy between programs: orders, new customers, invoices and reminders.',
        },
        {
          ...fichas.ia,
          id: 'ia',
          problema: 'Emails and documents pile up unread',
          texto: 'It reads emails and documents, sorts them and prepares a draft for a person to review.',
        },
        {
          ...fichas.medida,
          id: 'medida',
          problema: 'Everyone on the team keeps their own spreadsheet',
          texto: 'A tool of your own for the work you now manage with spreadsheets and paper.',
        },
      ],
    },
    recorrido: {
      titulo: 'One order goes through all four',
      pasos: [
        {
          id: 'web',
          titulo: 'It comes in through the website.',
          texto: 'The customer chooses the product and leaves their details.',
        },
        {
          id: 'automatizacion',
          titulo: 'Automation takes it to your business software.',
          texto: 'It creates the order, prepares the invoice and notifies the customer.',
        },
        {
          id: 'ia',
          titulo: 'AI reads what arrives written some other way.',
          texto: 'It picks out the data from an emailed order and leaves it for you to review.',
        },
        {
          id: 'medida',
          titulo: 'Custom software shows it on one screen.',
          texto: 'Your team sees what needs preparing, what has left and what is waiting for a reply.',
        },
      ],
      hoja: {
        titulo: 'Order',
        rotulo: 'Example',
        campos: [
          { nombre: 'Product', valor: 'Chosen on the website', marcado: false },
          { nombre: 'Invoice', valor: 'Prepared', marcado: true },
          { nombre: 'Customer’s email', valor: 'To review', marcado: true },
          { nombre: 'Status', valor: 'To prepare', marcado: true },
        ],
      },
    },
    tienes: {
      titulo: 'Your invoicing software can stay where it is',
      parrafos: [
        'Before we suggest anything, we look at what you use: invoicing, stock control, calendar, email and spreadsheets. Whatever works stays. Some programs do not allow data to be taken out or put in from outside; if yours is one of them, we tell you and look for another way.',
        'Training on what we install is included. Maintenance afterwards is optional.',
      ],
      enlace: 'See how we work',
      ruta: RUTAS.comoTrabajamos.en,
    },
    cierre: {
      titulo: 'Not sure which of the four you need?',
      texto: 'Tell us about the task. In 30 minutes we look at how you do it, and afterwards you get a one-page written summary of what we would do first.',
    },
  },
  pie: {
    servicios: 'Services',
    fichas: Object.values(fichas),
    sectores: {
      etiqueta: 'Sectors',
      lista: [
        { nombre: 'Shops and crafts', ruta: RUTAS.comercio.en },
        { nombre: 'Manufacturing', ruta: RUTAS.industria.en },
        { nombre: 'Appointment businesses', ruta: RUTAS.citas.en },
      ],
    },
    otros: [{ texto: 'Problems we solve', ruta: RUTAS.soluciones.en }],
    legales: {
      'aviso-legal': 'Legal notice (in Spanish)',
      privacidad: 'Privacy policy (in Spanish)',
      cookies: 'Cookies (in Spanish)',
      'terminos-de-uso': 'Terms of use (in Spanish)',
    },
    lema: 'The technical team for businesses that don’t have one.',
    lugar: 'Made in Albacete',
    financiacion: 'European funding',
    logoUe: 'Co-funded by the European Union',
    logoMinisterio: 'Spanish Ministry of Labour and Social Economy · European Funds',
    logoJunta: 'Regional Government of Castilla-La Mancha',
  },
  legal: {
    enPie: 'Legal pages',
    indice: 'On this page',
    otras: 'The other legal pages',
    portada: 'Back to the home page',
  },
  inicio: {
    titulo: 'Automation, AI and websites for firms in Albacete | fluentIA',
    descripcion: 'Automation, AI, websites and custom software connected to what you already use. Book a free 30-minute assessment.',
    hero: {
      titular: [['Repetitive work'], ['goes to', 'the machine.']],
      entradilla: 'Automation, AI, websites and custom software, connected to what you already use.',
      saltar: 'Skip the animation',
      altMaquina: 'Machine with five modules: intake, wheel, lens, rollers and tray.',
      servicios: 'Services',
      pasos: [
        {
          id: 'web',
          titulo: 'Website and shop',
          lineas: ['Website', 'and shop'],
          frase: 'Where your work arrives.',
          tipo: 'servicio',
        },
        {
          id: 'automatizacion',
          titulo: 'Automation',
          lineas: ['Automation'],
          frase: 'Repeated tasks, with no copying by hand.',
          tipo: 'servicio',
        },
        {
          id: 'ia',
          titulo: 'AI',
          lineas: ['AI'],
          frase: 'It reads, sorts and replies.',
          tipo: 'servicio',
        },
        {
          id: 'medida',
          titulo: 'Custom software',
          lineas: ['Custom', 'software'],
          frase: 'Your admin in one place.',
          tipo: 'servicio',
        },
        {
          id: 'entra',
          titulo: 'Work comes in',
          lineas: ['Work', 'comes in'],
          frase: 'An email, an order or an invoice, as you get them today.',
          tipo: 'resultado',
        },
        {
          id: 'hecho',
          titulo: 'Comes out done',
          lineas: ['Comes out', 'done'],
          frase: 'You check it and you decide.',
          tipo: 'resultado',
        },
      ],
    },
    modulo: {
      titulo: 'You start with one module.',
      texto: 'Each part does one job and connects to the others. You add the one you need today.',
    },
    servicios: {
      titulo: 'What comes in through your website reaches your software with no copying.',
      entradilla: 'We start with the software you already use and connect whatever is missing.',
      web: {
        ...fichas.web,
        texto: 'It takes orders, bookings and enquiries and puts them where your team works.',
      },
      automatizacion: {
        ...fichas.automatizacion,
        texto: 'It moves data from one program to another, prepares the invoice and notifies the customer.',
      },
      ia: {
        ...fichas.ia,
        texto: 'It reads emails and documents, picks out the data and drafts a reply for you to review.',
      },
      medida: {
        ruta: fichas.medida.ruta,
        ver: fichas.medida.ver,
        nombre: ['Custom', 'software'],
        texto: 'It brings together on one screen what you now keep in several spreadsheets.',
      },
      ejemplo: {
        hojas: ['orders.xlsx', 'deliveries.xlsx', 'invoices.xlsx'],
        titulo: 'One screen',
        texto: 'Orders, deliveries and invoices together.',
        rotulo: 'Example',
      },
    },
    metodo: {
      titulo: 'You see it working before we go on',
      enlace: 'See how we work',
      ruta: RUTAS.comoTrabajamos.en,
      pasos: [
        {
          titulo: 'We start from what you already have.',
          texto: 'We look at the task with the person who does it.',
        },
        { titulo: 'We work in stages.', texto: 'Each one includes a demonstration.' },
        { titulo: 'We leave it up and running.', texto: 'With your data and your software.' },
        { titulo: 'We show you how to use it.', texto: 'Training is included.' },
      ],
    },
  },
};
