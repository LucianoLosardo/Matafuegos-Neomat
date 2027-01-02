import { z } from 'zod';

const emailOpcional = z
  .string()
  .trim()
  .email('El email no tiene un formato válido.')
  .max(150, 'El email no puede superar los 150 caracteres.')
  .or(z.literal(''))
  .optional()
  .transform((val) => (val === '' ? null : val));

const telefonoSchema = z
  .string()
  .trim()
  .min(6, 'El teléfono debe tener al menos 6 caracteres.')
  .max(50, 'El teléfono no puede superar los 50 caracteres.');

const direccionOpcional = z
  .string()
  .trim()
  .max(255, 'La dirección no puede superar los 255 caracteres.')
  .optional()
  .transform((val) => (val === '' ? null : val));

// Para POST /api/clientes (solo admin)
export const crearClienteSchema = z.object({
  razon_social: z
    .string({ required_error: 'La razón social es obligatoria.' })
    .trim()
    .min(2, 'La razón social debe tener al menos 2 caracteres.')
    .max(150, 'La razón social no puede superar los 150 caracteres.'),
  cuit: z
    .string()
    .trim()
    .max(20, 'El CUIT no puede superar los 20 caracteres.')
    .optional()
    .transform((val) => (val === '' ? null : val)),
  telefono: telefonoSchema,
  email: emailOpcional,
  direccion: direccionOpcional,
});

// Para PATCH /api/clientes/:id (admin: puede editar todo)
export const actualizarClienteAdminSchema = z
  .object({
    razon_social: z.string().trim().min(2, 'La razón social debe tener al menos 2 caracteres.').max(150).optional(),
    cuit: z.string().trim().max(20).optional().transform((v) => (v === '' ? null : v)),
    telefono: telefonoSchema.optional(),
    email: emailOpcional,
    direccion: direccionOpcional,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Enviá al menos un campo para actualizar.',
  });

// Para PATCH /api/clientes/:id (operador: SOLO contacto; Zod descarta el resto automáticamente)
export const actualizarClienteOperadorSchema = z
  .object({
    telefono: telefonoSchema.optional(),
    email: emailOpcional,
    direccion: direccionOpcional,
  })
  .refine((data) => Object.keys(data).length > 0, {
    message: 'Enviá al menos un campo de contacto válido para actualizar.',
  });
