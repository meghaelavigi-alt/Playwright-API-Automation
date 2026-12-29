
import { test, expect } from '@playwright/test';
import {
  createBooking,
  getAuthToken,
  deleteBooking
} from '../utils/api-utils';
import { updatedBookingPayload } from '../test-data/api-test-data';

test('Verify user can update complete booking using PUT', async ({ request }) => {

  const bookingId = await createBooking(request);

  try {
    const token = await getAuthToken(request);

    const response = await request.put(`/booking/${bookingId}`, {
      data: updatedBookingPayload,
      headers: {
        Cookie: `token=${token}`
      }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.firstname).toBe('MeghaUpdated');
    expect(responseBody.lastname).toBe('ElavigiUpdated');
    expect(responseBody.totalprice).toBe(2500);
    expect(responseBody.depositpaid).toBe(false);

  } finally {
    const token = await getAuthToken(request);
    await deleteBooking(request, bookingId, token);
  }

});
