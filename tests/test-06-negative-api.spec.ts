
import { test, expect } from '@playwright/test';

test.describe('Negative API Tests', () => {

  test('Verify API returns 404 for invalid booking ID', async ({ request }) => {

    const response = await request.get('/booking/invalid-id');

    expect(response.status()).toBe(404);

  });

  test('Verify API rejects request with invalid authentication', async ({ request }) => {

    const response = await request.put('/booking/1', {
      data: {
        firstname: 'Invalid',
        lastname: 'User',
        totalprice: 100,
        depositpaid: true,
        bookingdates: {
          checkin: '2027-01-10',
          checkout: '2027-01-15'
        }
      },
      headers: {
        Cookie: 'token=invalid-token'
      }
    });

    expect(response.status()).toBe(403);

  });

});
