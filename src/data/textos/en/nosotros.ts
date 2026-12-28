// «docs/textos/en/about.md» y «home.md», tal cual: un cambio se hace en el documento y aquí.
import { RUTAS } from '../../../lib/rutas';
import type { nosotros as es } from '../nosotros';

export const nosotros: typeof es = {
  titulo: 'Diego Morales, founder of fluentIA in Albacete | fluentIA',
  descripcion: 'I trained as a physicist, used to work at Capgemini and founded fluentIA. We work from Albacete throughout Spain, remotely and in person.',
  titular: 'I’m Diego Morales and I do the work you hire us for',
  carta: {
    lugar: 'Albacete',
    saludo: 'Hello,',
    parrafos: [
      'I trained as a physicist, and before founding fluentIA I worked at Capgemini.',
      'At fluentIA we do automation, artificial intelligence, custom software and websites, connected to what you already use. We work for businesses that don’t have a technical team.',
      'Before you tell someone how your business works, it is reasonable to know who you are telling.',
    ],
  },
  foto: { alt: 'Diego Morales, founder of fluentIA', nombre: 'Diego Morales', cargo: 'founder of fluentIA' },
  linkedin: { texto: 'See my LinkedIn profile (in Spanish)', url: 'https://www.linkedin.com/in/diego-morales-parra-27a666276/' },
  trayectoria: {
    titulo: 'From physics to fluentIA',
    pasos: [
      { paso: 'Physics', texto: 'I trained as a physicist.' },
      { paso: 'Capgemini', texto: 'I worked there before founding fluentIA.' },
      { paso: 'fluentIA', texto: 'I am its founder. The company is in Albacete.' },
    ],
  },
  metodo: {
    titulo: 'How we work at fluentIA',
    puntos: [
      {
        titulo: 'We start from what you already use',
        texto: 'We look at the software, spreadsheets and emails involved and decide with you what stays.',
      },
      {
        titulo: 'We work in stages',
        texto: 'In each one you see a demonstration and tell us what you would change.',
      },
      {
        titulo: 'We leave it up and running',
        texto: 'We show your team how to use it, because training is included.',
      },
      { titulo: 'Maintenance is up to you', texto: 'It is optional.' },
    ],
    enlace: { texto: 'See how we work', ruta: RUTAS.comoTrabajamos.en },
  },
  recibes: {
    titulo: 'What you get and what is yours',
    cosas: [
      {
        cosa: 'One page with what we would do first',
        texto: 'You get it after the assessment, which is free and takes 30 minutes.',
      },
      { cosa: 'A fixed quote', texto: 'You get it in writing.' },
      { cosa: 'The code', texto: 'If we build custom software for you, the code is yours and we hand it over.' },
      { cosa: 'Your data', texto: 'It is stored in your own databases.' },
    ],
  },
  donde: {
    titulo: 'In Albacete and throughout Spain',
    texto: 'We work remotely and in person. The assessment can be in person, by phone or by video call.',
  },
  posdata: { antes: 'PS If you want to ask something first, ', enlace: 'write to us', ruta: RUTAS.contacto.en },
  banda: {
    titulo: 'I’m Diego Morales, founder of fluentIA',
    texto: 'I trained as a physicist and used to work at Capgemini. We work from Albacete throughout Spain, remotely and in person.',
  },
};
