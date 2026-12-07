// Helpers the sections share.
export const plural = (n: number, one: string, many = one + 's') => `${n} ${n === 1 ? one : many}`;
/** 1st, 2nd, 3rd, 4th … 11th, 12th, 13th, 21st. */
export const nth = (n: number) =>
  n + (n % 100 >= 11 && n % 100 <= 13 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th'));
