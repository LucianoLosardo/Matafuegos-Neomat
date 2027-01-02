import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  crearClienteSchema,
  actualizarClienteAdminSchema,
  actualizarClienteOperadorSchema,
} from '../../backend/src/config/cliente.schema.js';

describe('Validación de esquemas de Clientes (Zod)', () => {
  describe('crearClienteSchema', () => {
    it('acepta un cliente válido con razon_social y teléfono', () => {
      const resultado = crearClienteSchema.safeParse({
        razon_social: '  Estudio Pérez SRL  ',
        telefono: '2281 467775',
        email: 'perez@ejemplo.com',
        cuit: '',
      });

      assert.equal(resultado.success, true);
      assert.equal(resultado.data.razon_social, 'Estudio Pérez SRL');
      assert.equal(resultado.data.cuit, null);
    });

    it('rechaza si falta razon_social', () => {
      const resultado = crearClienteSchema.safeParse({
        telefono: '2281 467775',
      });

      assert.equal(resultado.success, false);
    });

    it('rechaza un teléfono muy corto', () => {
      const resultado = crearClienteSchema.safeParse({
        razon_social: 'Juan Pérez',
        telefono: '123',
      });

      assert.equal(resultado.success, false);
    });

    it('rechaza un email con formato inválido', () => {
      const resultado = crearClienteSchema.safeParse({
        razon_social: 'Juan Pérez',
        telefono: '2281 467775',
        email: 'esto-no-es-un-email',
      });

      assert.equal(resultado.success, false);
    });
  });

  describe('Permisos por rol en actualización', () => {
    it('admin puede actualizar razon_social, cuit y contacto', () => {
      const resultado = actualizarClienteAdminSchema.safeParse({
        razon_social: 'Nueva Razón Social SA',
        cuit: '20-12345678-9',
        telefono: '2281 555555',
      });

      assert.equal(resultado.success, true);
      assert.equal(resultado.data.razon_social, 'Nueva Razón Social SA');
      assert.equal(resultado.data.cuit, '20-12345678-9');
    });

    it('operador: descarta campos prohibidos (cuit, razon_social)', () => {
      const resultado = actualizarClienteOperadorSchema.safeParse({
        cuit: '20-99999999-9',
        razon_social: 'Empresa Falsa',
        telefono: '2281 999888',
      });

      assert.equal(resultado.success, true);
      assert.equal(resultado.data.telefono, '2281 999888');
      assert.equal('cuit' in resultado.data, false);
      assert.equal('razon_social' in resultado.data, false);
    });

    it('operador: falla si solo envía campos prohibidos', () => {
      const resultado = actualizarClienteOperadorSchema.safeParse({
        cuit: '20-99999999-9',
      });

      assert.equal(resultado.success, false);
    });
  });
});