/**
 * Compute the overdue fine.
 * Pure: same inputs → same output, no I/O, no side effects.
 *
 * @param dueDate    when the book was due back
 * @param returnDate when it was actually returned
 * @param ratePerDay currency units charged per day late (default 10)
 * @returns          total fine; 0 if returned on time
 */
export function calculateFine(
  dueDate: Date,
  returnDate: Date,
  ratePerDay = 10,
): number {
  const msPerDay = 1000 * 60 * 60 * 24;
  const daysLate = Math.max(
    0,
    Math.ceil((returnDate.getTime() - dueDate.getTime()) / msPerDay),
  );
  return daysLate * ratePerDay;
}
