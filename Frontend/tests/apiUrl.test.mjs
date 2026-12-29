import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { getApiUrl } from '../src/services/apiUrl.ts';

test('uses same-origin API paths when no base URL is configured', () => {
  assert.equal(getApiUrl('/api/restaurants?languageCode=en', ''), '/api/restaurants?languageCode=en');
});

test('uses the configured API origin, with or without a trailing slash', () => {
  for (const baseUrl of ['https://example.azurewebsites.net', 'https://example.azurewebsites.net/']) {
    assert.equal(getApiUrl('/api/menu/categories?restaurantId=1', baseUrl), 'https://example.azurewebsites.net/api/menu/categories?restaurantId=1');
  }
});

test('rejects API base URLs containing a path or credentials', () => {
  assert.throws(() => getApiUrl('/api/restaurants', 'https://example.azurewebsites.net/api'), /VITE_API_BASE_URL/);
  assert.throws(() => getApiUrl('/api/restaurants', 'https://user:password@example.azurewebsites.net'), /VITE_API_BASE_URL/);
});

test('all frontend services use the configured API origin', async () => {
  const previousBaseUrl = process.env.VITE_API_BASE_URL;
  const previousFetch = globalThis.fetch;
  process.env.VITE_API_BASE_URL = 'https://example.azurewebsites.net/';
  const calls = [];
  globalThis.fetch = async (url, options) => {
    calls.push({ url, method: options?.method ?? 'GET' });
    const body = url.endsWith('/visitors') ? { visitorId: 1 } : [];
    return new Response(JSON.stringify(body), { status: 200 });
  };

  let server;
  try {
    server = await createServer({
      configFile: false,
      root: fileURLToPath(new URL('..', import.meta.url)),
      server: { middlewareMode: true },
      appType: 'custom',
    });
    const restaurants = await server.ssrLoadModule('/src/services/restaurantsService.ts');
    const menu = await server.ssrLoadModule('/src/services/menuService.ts');

    await restaurants.getRestaurants('en');
    await restaurants.getAvailableTables(1, '2027-01-01', '12:00', 2);
    await restaurants.getOrCreateVisitor({ email: 'test@example.com' });
    await restaurants.createReservation({ visitorId: 1 });
    await menu.getMenuCategories(1, 'en');
    await menu.getMenuItems(1, 2, 'en');

    assert.deepEqual(calls, [
      { url: 'https://example.azurewebsites.net/api/restaurants?languageCode=en', method: 'GET' },
      { url: 'https://example.azurewebsites.net/api/reservations/available-tables?restaurantId=1&reservationDate=2027-01-01&reservationTime=12%3A00&requiredCapacity=2', method: 'GET' },
      { url: 'https://example.azurewebsites.net/api/reservations/visitors', method: 'POST' },
      { url: 'https://example.azurewebsites.net/api/reservations/reserve', method: 'POST' },
      { url: 'https://example.azurewebsites.net/api/menu/categories?restaurantId=1&languageCode=en', method: 'GET' },
      { url: 'https://example.azurewebsites.net/api/menu/menuItems?restaurantId=1&categoryId=2&languageCode=en', method: 'GET' },
    ]);
  } finally {
    await server?.close();
    globalThis.fetch = previousFetch;
    if (previousBaseUrl === undefined) {
      delete process.env.VITE_API_BASE_URL;
    } else {
      process.env.VITE_API_BASE_URL = previousBaseUrl;
    }
  }
});
