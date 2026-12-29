
import { test, expect } from '@playwright/test';
import { createBooking, getAuthToken } from '../utils/api-utils';

test('Verify user can delete an existing booking', async ({ request }) => {

  const bookingId = await createBooking(request);

  const token = await getAuthToken(request);

  const deleteResponse = await request.delete(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`
    }
  });

  expect(deleteResponse.status()).toBe(201);

  // Verify deleted booking cannot be retrieved
  const getResponse = await request.get(`/booking/${bookingId}`);

  expect(getResponse.status()).toBe(404);

});
