import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, products as catalogProducts } from '../src/data/catalog.js';

const orderTransitions = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['packed', 'cancelled'],
  packed: ['delivered', 'cancelled'],
  delivered: [],
  cancelled: [],
};

function readJson(request) {
  return new Promise((resolveBody, reject) => {
    let body = '';
    request.setEncoding('utf8');
    request.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(Object.assign(new Error('Request body is too large.'), { status: 413 }));
        request.destroy();
      }
    });
    request.on('end', () => {
      try {
        resolveBody(body ? JSON.parse(body) : {});
      } catch {
        reject(Object.assign(new Error('Request body must be valid JSON.'), { status: 400 }));
      }
    });
    request.on('error', reject);
  });
}

function validateProduct(product, { isNew = false } = {}) {
  const requiredText = ['name', 'detail', 'category', 'emoji', 'image'];
  if (!product || requiredText.some((field) => typeof product[field] !== 'string' || !product[field].trim())) {
    throw Object.assign(new Error('Name, detail, category, emoji, and image are required.'), { status: 400 });
  }
  if (!categories.some((category) => category.id === product.category)) {
    throw Object.assign(new Error('Choose a valid product category.'), { status: 400 });
  }
  if (!Number.isFinite(product.price) || product.price <= 0 || product.price > 1_000_000) {
    throw Object.assign(new Error('Price must be a positive amount.'), { status: 400 });
  }
  if (!Number.isInteger(product.stock) || product.stock < 0 || product.stock > 1_000_000) {
    throw Object.assign(new Error('Inventory must be a whole number between 0 and 1,000,000.'), { status: 400 });
  }
  if (product.originalPrice !== undefined && product.originalPrice !== null &&
      (!Number.isFinite(product.originalPrice) || product.originalPrice <= product.price)) {
    throw Object.assign(new Error('Original price must be greater than the current price.'), { status: 400 });
  }
  if (!isNew && typeof product.id !== 'string') {
    throw Object.assign(new Error('Product ID is required.'), { status: 400 });
  }
}

export function createApiServer({
  dataFile = resolve('server/data/store.json'),
  adminKey = process.env.DASHORA_ADMIN_KEY || 'dashora-local-admin',
} = {}) {
  const storePath = resolve(dataFile);
  mkdirSync(dirname(storePath), { recursive: true });

  if (!existsSync(storePath)) {
    const seed = {
      products: catalogProducts.map((product) => ({ ...product, stock: 25 })),
      orders: [],
    };
    writeFileSync(storePath, JSON.stringify(seed, null, 2));
  }

  function readStore() {
    const store = JSON.parse(readFileSync(storePath, 'utf8'));
    if (!Array.isArray(store.products) || !Array.isArray(store.orders)) {
      throw new Error('The API data file has an invalid format.');
    }
    return store;
  }

  function saveStore(store) {
    const temporaryPath = `${storePath}.${randomUUID()}.tmp`;
    writeFileSync(temporaryPath, JSON.stringify(store, null, 2));
    renameSync(temporaryPath, storePath);
  }

  function send(response, status, payload) {
    response.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    });
    response.end(JSON.stringify(payload));
  }

  function requireAdmin(request) {
    const authorization = request.headers.authorization || '';
    if (authorization !== `Bearer ${adminKey}`) {
      throw Object.assign(new Error('A valid admin key is required.'), { status: 401 });
    }
  }

  return createServer(async (request, response) => {
    const url = new URL(request.url, 'http://localhost');
    const route = url.pathname;
    const method = request.method;

    try {
      if (route === '/api/health' && method === 'GET') {
        return send(response, 200, { status: 'ok' });
      }

      if (route === '/api/products' && method === 'GET') {
        return send(response, 200, { products: readStore().products });
      }

      if (route === '/api/products' && method === 'POST') {
        requireAdmin(request);
        const body = await readJson(request);
        validateProduct(body, { isNew: true });
        const store = readStore();
        const baseId = body.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'product';
        let id = baseId;
        let suffix = 2;
        while (store.products.some((product) => product.id === id)) {
          id = `${baseId}-${suffix}`;
          suffix += 1;
        }
        const product = {
          id,
          name: body.name.trim(),
          detail: body.detail.trim(),
          category: body.category,
          price: body.price,
          ...(body.originalPrice ? { originalPrice: body.originalPrice } : {}),
          emoji: body.emoji.trim(),
          image: body.image.trim(),
          stock: body.stock,
        };
        store.products.push(product);
        saveStore(store);
        return send(response, 201, { product });
      }

      const productMatch = route.match(/^\/api\/products\/([a-z0-9-]+)$/);
      if (productMatch && method === 'PUT') {
        requireAdmin(request);
        const body = await readJson(request);
        const store = readStore();
        const index = store.products.findIndex((product) => product.id === productMatch[1]);
        if (index < 0) return send(response, 404, { error: 'Product not found.' });
        const updated = { ...store.products[index], ...body, id: productMatch[1] };
        if (body.originalPrice === undefined) delete updated.originalPrice;
        validateProduct(updated);
        store.products[index] = {
          id: updated.id,
          name: updated.name.trim(),
          detail: updated.detail.trim(),
          category: updated.category,
          price: updated.price,
          ...(updated.originalPrice ? { originalPrice: updated.originalPrice } : {}),
          emoji: updated.emoji.trim(),
          image: updated.image.trim(),
          stock: updated.stock,
        };
        saveStore(store);
        return send(response, 200, { product: store.products[index] });
      }

      if (productMatch && method === 'DELETE') {
        requireAdmin(request);
        const store = readStore();
        const products = store.products.filter((product) => product.id !== productMatch[1]);
        if (products.length === store.products.length) return send(response, 404, { error: 'Product not found.' });
        store.products = products;
        saveStore(store);
        return send(response, 200, { deleted: productMatch[1] });
      }

      if (route === '/api/orders' && method === 'POST') {
        const body = await readJson(request);
        const name = typeof body.name === 'string' ? body.name.trim() : '';
        const phone = typeof body.phone === 'string' ? body.phone.trim() : '';
        const address = typeof body.address === 'string' ? body.address.trim() : '';
        if (name.length < 2 || name.length > 60 || !/^[6-9]\d{9}$/.test(phone) || address.length < 10 || address.length > 240) {
          return send(response, 400, { error: 'Enter a valid name, 10-digit Indian phone number, and delivery address.' });
        }
        if (!Array.isArray(body.items) || body.items.length === 0) {
          return send(response, 400, { error: 'An order must contain at least one product.' });
        }

        const store = readStore();
        const quantities = new Map();
        for (const requested of body.items) {
          if (!requested || typeof requested.id !== 'string' ||
              !Number.isInteger(requested.quantity) || requested.quantity < 1 || requested.quantity > 100) {
            return send(response, 400, { error: 'The cart contains an invalid product or quantity.' });
          }
          quantities.set(requested.id, (quantities.get(requested.id) || 0) + requested.quantity);
        }

        const orderItems = [];
        for (const [id, quantity] of quantities) {
          const product = store.products.find((item) => item.id === id);
          if (!product || quantity > 100) {
            return send(response, 400, { error: 'The cart contains an invalid product or quantity.' });
          }
          if (product.stock < quantity) {
            return send(response, 409, { error: `${product.name} does not have enough inventory.` });
          }
          orderItems.push({
            id: product.id,
            name: product.name,
            detail: product.detail,
            emoji: product.emoji,
            price: product.price,
            quantity,
          });
        }

        const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const deliveryFee = subtotal === 0 || subtotal >= 299 ? 0 : 25;
        const order = {
          id: `DS-${randomUUID().slice(0, 8).toUpperCase()}`,
          name,
          phone,
          address,
          items: orderItems,
          subtotal,
          deliveryFee,
          total: subtotal + deliveryFee,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };
        for (const item of orderItems) {
          const product = store.products.find((candidate) => candidate.id === item.id);
          product.stock -= item.quantity;
        }
        store.orders.unshift(order);
        saveStore(store);
        return send(response, 201, { order });
      }

      if (route === '/api/orders' && method === 'GET') {
        requireAdmin(request);
        return send(response, 200, { orders: readStore().orders });
      }

      const orderMatch = route.match(/^\/api\/orders\/([A-Z0-9-]+)\/status$/);
      if (orderMatch && method === 'PATCH') {
        requireAdmin(request);
        const body = await readJson(request);
        const store = readStore();
        const order = store.orders.find((item) => item.id === orderMatch[1]);
        if (!order) return send(response, 404, { error: 'Order not found.' });
        if (typeof body.status !== 'string' || !orderTransitions[order.status]?.includes(body.status)) {
          return send(response, 400, { error: 'Choose a valid next order status.' });
        }
        if (body.status === 'cancelled') {
          for (const item of order.items) {
            const product = store.products.find((candidate) => candidate.id === item.id);
            if (product) product.stock += item.quantity;
          }
        }
        order.status = body.status;
        saveStore(store);
        return send(response, 200, { order });
      }

      return send(response, 404, { error: 'API route not found.' });
    } catch (error) {
      if (response.headersSent || response.destroyed) return;
      const status = Number.isInteger(error.status) ? error.status : 500;
      if (status === 500) console.error('Dashora API request failed.', error);
      return send(response, status, { error: status === 500 ? 'The API could not complete this request.' : error.message });
    }
  });
}

const isDirectRun = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const port = Number(process.env.API_PORT || 3001);
  createApiServer().listen(port, '127.0.0.1', () => {
    console.log(`Dashora API listening on http://127.0.0.1:${port}`);
  });
}
