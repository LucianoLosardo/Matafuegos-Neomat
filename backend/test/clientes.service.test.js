import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import * as clientesService from '../src/modules/clientes/clientes.service.js';

describe('Lógica de clientes.service.js', () => {
  it('obtenerCliente devuelve el cliente si existe', async () => {
    const clienteMock = { id: 1, nombre: 'Lamoore Marcela', telefono: '2281 467775' };
    const mockModel = { findById: async () => clienteMock };

    const resultado = await clientesService.obtenerCliente(1, mockModel);
    assert.deepEqual(resultado, clienteMock);
  });

  it('obtenerCliente lanza error 404 si no existe', async () => {
    const mockModel = { findById: async () => null };

    await assert.rejects(
      () => clientesService.obtenerCliente(999, mockModel),
      (err) => err.status === 404 && err.message === 'Cliente no encontrado.'
    );
  });

  it('crearCliente traduce error 23505 de PostgreSQL a 409', async () => {
    const mockModel = {
      create: async () => {
        const err = new Error('duplicate key');
        err.cause = { code: '23505' };
        throw err;
      },
    };

    await assert.rejects(
      () =>
        clientesService.crearCliente(
          { nombre: 'Test', telefono: '2281467775' },
          mockModel
        ),
      (err) => err.status === 409
    );
  });

  it('actualizarCliente lanza error 404 si el ID no existe', async () => {
    const mockModel = { update: async () => null };

    await assert.rejects(
      () =>
        clientesService.actualizarCliente(999, { telefono: '2281000000' }, mockModel),
      (err) => err.status === 404
    );
  });

  it('eliminarCliente traduce error 23503 (FK) a 409', async () => {
    const mockModel = {
      remove: async () => {
        const err = new Error('foreign key violation');
        err.cause = { code: '23503' };
        throw err;
      },
    };

    await assert.rejects(
      () => clientesService.eliminarCliente(1, mockModel),
      (err) =>
        err.status === 409 && err.message.includes('matafuegos asociados')
    );
  });
});