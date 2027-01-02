import { pgTable, serial, varchar, boolean, timestamp } from 'drizzle-orm/pg-core';

export const usuarios = pgTable('usuarios', {
  id: serial('id').primaryKey(),
  nombre: varchar('nombre', { length: 100 }).notNull(),
  email: varchar('email', { length: 150 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull(),
  rol: varchar('rol', { length: 20 }).notNull().default('operador'),
  activo: boolean('activo').notNull().default(true),
  createdAt: timestamp('created_at').defaultNow(),
});

export const clientes = pgTable('clientes', {
  id: serial('id').primaryKey(),
  razon_social: varchar('razon_social', { length: 150 }),
  cuit: varchar('cuit', { length: 20 }),
  direccion: varchar('direccion', { length: 255 }),
  telefono: varchar('telefono', { length: 50 }),
  email: varchar('email', { length: 150 }),
  created_at: timestamp('created_at').defaultNow(),
});