/** Lo que se publica en /llms.txt: el bloque de docs/textos/llms.md, sin las notas que lo acompañan. */
export function textoLlms(fuente: string): string {
  const bloque = /^```text\n([\s\S]*?)^```$/m.exec(fuente.replace(/\r\n/g, '\n'))?.[1];
  if (!bloque) throw new Error('docs/textos/llms.md: falta el bloque «```text» que se publica');
  if (/\[(PENDIENTE|FALTA)/.test(bloque)) throw new Error('docs/textos/llms.md: el bloque trae algo pendiente');
  return bloque;
}
