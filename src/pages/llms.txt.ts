import fuente from '../../docs/textos/llms.md?raw';
import { textoLlms } from '../lib/llms';

export const GET = () => new Response(textoLlms(fuente), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
