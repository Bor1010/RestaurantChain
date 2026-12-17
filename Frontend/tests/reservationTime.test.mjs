import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { getRestaurantDateTime, isFutureReservation } from '../src/pages/TableReservations/reservationTime.ts';

test('uses the restaurant date and time instead of UTC', () => {
  assert.deepEqual(getRestaurantDateTime(new Date('2026-12-11T22:30:00Z')), {
    date: '2026-12-12',
    time: '00:30:00',
  });
  assert.deepEqual(getRestaurantDateTime(new Date('2026-07-01T10:00:00Z')), {
    date: '2026-07-01',
    time: '13:00:00',
  });
});

test('accepts only future reservation slots', () => {
  const now = new Date('2026-12-11T12:30:00Z');
  assert.equal(isFutureReservation('2026-12-10', '21:30', now), false);
  assert.equal(isFutureReservation('2026-12-11', '13:00', now), false);
  assert.equal(isFutureReservation('2026-12-11', '14:30', now), false);
  assert.equal(isFutureReservation('2026-12-11', '17:00', now), true);
  assert.equal(isFutureReservation('2026-12-12', '13:00', now), true);
});
