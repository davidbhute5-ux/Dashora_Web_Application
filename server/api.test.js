import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { createApiServer } from './api.js';

test('catalogue and order API protects admin actions and keeps inventory consistent', async () => {
  const directory = await mkdtemp(join(tmpdir(), 'dashora-api-'));
  const server = createApiServer({
    dataFile: join(directory, 'store.json'),
    adminKey: 'test-admin-key',
  });
  server.listen(0, '127.0.0.1');
  await new Promise((resolveListen, rejectListen) => {
    server.once('listening', resolveListen);
    server.once('error', rejectListen);
  });
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  const adminHeaders = {
    Authorization: 'Bearer test-admin-key',
    'Content-Type': 'application/json',
  };

  try {
    const catalogueResponse = await fetch(`${baseUrl}/api/products`);
    const catalogue = await catalogueResponse.json();
    assert.equal(catalogueResponse.status, 200);
    assert.equal(catalogue.products.length, 30);
    assert.equal(catalogue.products.find((product) => product.id === 'bananas').stock, 25);

    const unauthorized = await fetch(`${baseUrl}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(unauthorized.status, 401);

    const createProduct = await fetch(`${baseUrl}/api/products`, {
      method: 'POST',
      headers: adminHeaders,
      body: JSON.stringify({
        name: 'Test Pears',
        detail: '3 pcs',
        category: 'fruits',
        price: 80,
        emoji: '🍐',
        image: 'photo-test',
        stock: 5,
      }),
    });
    assert.equal(createProduct.status, 201);
    const createdProduct = (await createProduct.json()).product;

    const updateProduct = await fetch(`${baseUrl}/api/products/${createdProduct.id}`, {
      method: 'PUT',
      headers: adminHeaders,
      body: JSON.stringify({ stock: 6 }),
    });
    assert.equal(updateProduct.status, 200);
    assert.equal((await updateProduct.json()).product.stock, 6);

    const orderResponse = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Customer',
        phone: '9876543210',
        address: '12 Test Street, Bengaluru',
        items: [{ id: 'bananas', quantity: 2, price: 1 }],
      }),
    });
    assert.equal(orderResponse.status, 201);
    const order = (await orderResponse.json()).order;
    assert.equal(order.total, 109);
    assert.equal(order.status, 'pending');

    const insufficientStock = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Customer',
        phone: '9876543210',
        address: '12 Test Street, Bengaluru',
        items: [{ id: 'bananas', quantity: 12 }, { id: 'bananas', quantity: 12 }],
      }),
    });
    assert.equal(insufficientStock.status, 409);

    const protectedOrders = await fetch(`${baseUrl}/api/orders`);
    assert.equal(protectedOrders.status, 401);
    const authorizedOrders = await fetch(`${baseUrl}/api/orders`, { headers: adminHeaders });
    assert.equal((await authorizedOrders.json()).orders[0].id, order.id);

    const invalidTransition = await fetch(`${baseUrl}/api/orders/${order.id}/status`, {
      method: 'PATCH',
      headers: adminHeaders,
      body: JSON.stringify({ status: 'delivered' }),
    });
    assert.equal(invalidTransition.status, 400);

    const cancelledOrder = await fetch(`${baseUrl}/api/orders/${order.id}/status`, {
      method: 'PATCH',
      headers: adminHeaders,
      body: JSON.stringify({ status: 'cancelled' }),
    });
    assert.equal(cancelledOrder.status, 200);
    const inventoryAfterCancel = await fetch(`${baseUrl}/api/products`);
    const productsAfterCancel = (await inventoryAfterCancel.json()).products;
    assert.equal(productsAfterCancel.find((product) => product.id === 'bananas').stock, 25);

    const deletedProduct = await fetch(`${baseUrl}/api/products/${createdProduct.id}`, {
      method: 'DELETE',
      headers: adminHeaders,
    });
    assert.equal(deletedProduct.status, 200);
  } finally {
    await new Promise((resolveClose, rejectClose) => {
      server.close((error) => error ? rejectClose(error) : resolveClose());
    });
    await rm(directory, { recursive: true, force: true });
  }
});
