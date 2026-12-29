
import { test, expect } from '@playwright/test';
import { bookingPayload } from '../test-data/api-test-data';
import { getAuthToken, deleteBooking } from '../utils/api-utils';

test('Verify user can create a new booking', async ({ request }) => {

  const response = await request.post('/booking', {
    data: bookingPayload
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();

  expect(responseBody.bookingid).toBeTruthy();
  expect(responseBody.booking.firstname).toBe(bookingPayload.firstname);
  expect(responseBody.booking.lastname).toBe(bookingPayload.lastname);
  expect(responseBody.booking.totalprice).toBe(bookingPayload.totalprice);

  const bookingId = responseBody.bookingid;

  console.log('Created Booking ID:', bookingId);

  const token = await getAuthToken(request);
  await deleteBooking(request, bookingId, token);

});
