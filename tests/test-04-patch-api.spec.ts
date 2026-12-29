
import { test, expect } from '@playwright/test';
import {
  createBooking,
  getAuthToken,
  deleteBooking
} from '../utils/api-utils';
import { patchBookingPayload } from '../test-data/api-test-data';

test('Verify user can partially update booking using PATCH', async ({ request }) => {

  const bookingId = await createBooking(request);

  try {
    const token = await getAuthToken(request);

    const response = await request.patch(`/booking/${bookingId}`, {
      data: patchBookingPayload,
      headers: {
        Cookie: `token=${token}`
      }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.firstname).toBe('MeghaPatched');

    // Verify unchanged fields
    expect(responseBody.lastname).toBe('Elavigi');
    expect(responseBody.totalprice).toBe(1500);

  } finally {
    const token = await getAuthToken(request);
    await deleteBooking(request, bookingId, token);
  }

});
