
import { test, expect } from '@playwright/test';
import { createBooking, getAuthToken, deleteBooking } from '../utils/api-utils';

test.describe('GET API Tests', () => {

  test('Verify user can retrieve all booking IDs', async ({ request }) => {

    const startTime = Date.now();

    const response = await request.get('/booking');

    const responseTime = Date.now() - startTime;

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');

    const responseBody = await response.json();

    expect(Array.isArray(responseBody)).toBeTruthy();
    expect(responseBody.length).toBeGreaterThan(0);

    expect(responseTime).toBeLessThan(10000);

    console.log('Total booking IDs:', responseBody.length);
    console.log('Response time:', responseTime, 'ms');
  });

  test('Verify user can retrieve booking by ID', async ({ request }) => {

    const bookingId = await createBooking(request);

    try {
      const response = await request.get(`/booking/${bookingId}`);

      expect(response.status()).toBe(200);

      const responseBody = await response.json();

      expect(responseBody.firstname).toBe('Megha');
      expect(responseBody.lastname).toBe('Elavigi');
      expect(responseBody.totalprice).toBe(1500);

    } finally {
      const token = await getAuthToken(request);
      await deleteBooking(request, bookingId, token);
    }
  });

});
