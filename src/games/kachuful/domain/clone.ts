export const clone = <T>(o: T): T => JSON.parse(JSON.stringify(o));
