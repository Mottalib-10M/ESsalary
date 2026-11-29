/**
 * Lit un nombre saisi selon la langue de la page (règle de l'éditeur, 2026-11-29) :
 * en : virgule = milliers, point = décimale (« 30,000 », « 1,234.5 ») ;
 * es : point = milliers, virgule = décimale (« 30.000 », « 1.234,5 »).
 * Un séparateur de milliers qui ne forme pas des groupes de 3 chiffres est lu comme décimale
 * (« 3.5 » en espagnol vaut 3,5 ; « 3,5 » en anglais vaut 3.5). Champ vide : NaN.
 */
export function leerNumero(input: string, lang: string = 'es'): number {
  const c = input.replace(/[^\d.,-]/g, '');
  if (c === '' || c === '-') return NaN;
  const [mil, dec] = lang.startsWith('en') ? [',', '.'] : ['.', ','];
  const grupos = new RegExp(`^-?\\d{1,3}(\\${mil}\\d{3})+(\\${dec}\\d*)?$`);
  let t: string;
  if (c.includes(dec) || grupos.test(c)) t = c.split(mil).join('').replace(dec, '.');
  else { const [ent, ...resto] = c.split(mil); t = resto.length ? `${ent}.${resto.join('')}` : ent; }
  return parseFloat(t);
}
