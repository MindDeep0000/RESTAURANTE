import bcrypt from 'bcryptjs';

// IMPORTANTE: debe ser el mismo algoritmo que usa tu login (/auth).
// Si tu login usa otro, cambia solo este archivo.
export const hashearContrasena = (contrasena) => bcrypt.hash(contrasena, 10);
export const compararContrasena = (contrasena, hash) => bcrypt.compare(contrasena, hash);