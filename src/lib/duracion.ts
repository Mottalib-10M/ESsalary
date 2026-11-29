/** Durée en mois lue en années et mois, singulier traité à part (« 1 año y 1 mes », « 67 años »). */
export function aniosMeses(m: number, lang: 'es' | 'en' = 'es'): string {
  const a = Math.floor(m / 12), r = m % 12;
  const [ya, yb, ma, mb, y] = lang === 'en' ? ['year', 'years', 'month', 'months', 'and'] : ['año', 'años', 'mes', 'meses', 'y'];
  const anios = `${a} ${a === 1 ? ya : yb}`, meses = `${r} ${r === 1 ? ma : mb}`;
  if (!r) return anios;
  if (!a) return meses;
  return `${anios} ${y} ${meses}`;
}
