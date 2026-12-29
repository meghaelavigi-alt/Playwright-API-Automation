
import { APIRequestContext } from '@playwright/test';
import { bookingPayload } from '../test-data/api-test-data';


// Create a new booking
export async function createBooking(request: APIRequestContext): Promise<number> {

  const response = await request.post('/booking', {
    data: bookingPayload
  });

  if (!response.ok()) {
    throw new Error(`Booking creation failed: ${response.status()}`);
  }

  const responseBody = await response.json();

  return responseBody.bookingid;
}

// Generate authentication token
export async function getAuthToken(request: APIRequestContext): Promise<string> {

  const response = await request.post('/auth', {
    data: {
      username: 'admin',
      password: 'password123'
    }
  });

  if (!response.ok()) {
    throw new Error(`Authentication failed: ${response.status()}`);
  }

  const responseBody = await response.json();

  if (!responseBody.token) {
    throw new Error('Authentication token was not generated');
  }

  return responseBody.token;
}

// Delete a booking
export async function deleteBooking(
  request: APIRequestContext,
  bookingId: number,
  token: string
): Promise<void> {

  const response = await request.delete(`/booking/${bookingId}`, {
    headers: {
      Cookie: `token=${token}`
    }
  });

  if (response.status() !== 201) {
    throw new Error(`Booking deletion failed: ${response.status()}`);
  }
}
