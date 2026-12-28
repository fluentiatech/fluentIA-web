// «docs/textos/en/home.md», tal cual.
import { RUTAS } from '../../../lib/rutas';
import type { preguntas as es } from '../preguntas';
import { en } from './en';

export const preguntas: typeof es = {
  titulo: 'What to know before you book the assessment',
  lista: [
    {
      pregunta: 'How much does it cost?',
      respuesta: 'It depends on the work, and we can be specific after the assessment, which is free. What matters is how many programs need connecting, what state the data is in and how many people will use it. You get a fixed quote in writing. Because we work in stages, you can start with one part.',
    },
    {
      pregunta: 'How long does it take?',
      respuesta: 'It depends on the task, and we can be specific once we have done the assessment. Connecting two programs that can already exchange data takes less time than building a new one. The time your team has to test each stage also counts.',
    },
    {
      pregunta: 'Do I have to change the software I use?',
      respuesta: 'As a rule, no: we start from what you already have. It depends on whether your software allows data to be taken out and put in from outside. If it doesn’t, we tell you before we start and look at the alternatives.',
    },
    {
      pregunta: 'How do you connect one program to another?',
      respuesta: 'With a connection that reads the data in one program and writes it in the next. An order from your website, for example, can create the delivery note in your business software and notify the warehouse. How we do it depends on what each program allows, and that is one of the first things we check.',
    },
    {
      pregunta: 'What happens to my data and my customers’ data?',
      respuesta: 'It is stored in your own databases. Before we start, we agree which data is needed and who can see it, and we take more care with sensitive data, such as health information. If you write to us through the form and we do not end up working together, your request is kept for 12 months.',
    },
    {
      pregunta: 'Will the AI reply to my customers without me seeing it?',
      respuesta: 'Only if you choose to. We usually start with drafts that a person approves. After that you can choose which replies, such as your opening hours or address, go out without review.',
    },
    {
      pregunta: 'I don’t know what I need. Can I still book the assessment?',
      respuesta: 'Yes, that is what it is for. You tell us which task takes up your time and we work out which service fits. You don’t need to prepare anything, although it helps to have the spreadsheet, email or program you are talking about to hand.',
    },
    {
      pregunta: 'Do you work outside Albacete?',
      respuesta: 'Yes, throughout Spain, in person and remotely. The assessment can be a phone call, a video call or a meeting in person. For the rest of the work it depends on the task: some things are best seen in the workshop or at the counter.',
    },
    {
      pregunta: 'What happens after you hand it over?',
      respuesta: 'It is up and running and your team learns how to use it, because training is included. From then on, maintenance is optional. It depends on whether you prefer to look after it yourself or have us carry on.',
    },
  ],
  otra: 'Do you have another question?',
  escribenos: 'Get in touch',
  rutaContacto: RUTAS.contacto.en,
  diagnostico: en.diagnostico,
  enlace: { texto: 'Read the frequently asked questions', ruta: `${RUTAS.inicio.en}#preguntas` },
};
