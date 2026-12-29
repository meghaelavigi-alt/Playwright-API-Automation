
export const bookingPayload = {
  firstname: 'Megha',
  lastname: 'Elavigi',
  totalprice: 1500,
  depositpaid: true,
  bookingdates: {
    checkin: '2027-01-10',
    checkout: '2027-01-15'
  },
  additionalneeds: 'Breakfast'
};

export const updatedBookingPayload = {
  firstname: 'MeghaUpdated',
  lastname: 'ElavigiUpdated',
  totalprice: 2500,
  depositpaid: false,
  bookingdates: {
    checkin: '2027-02-10',
    checkout: '2027-02-15'
  },
  additionalneeds: 'Lunch'
};

export const patchBookingPayload = {
  firstname: 'MeghaPatched'
};
