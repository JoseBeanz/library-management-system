import { calculateFine } from './fine-calculator';

describe('calculateFine', () => {
  it('returns 0 when returned on time', () => {
    const due = new Date('2026-01-10T00:00:00Z');
    const returned = new Date('2026-01-10T00:00:00Z');
    expect(calculateFine(due, returned)).toBe(0);
  });

  it('returns 0 when returned early', () => {
    const due = new Date('2026-01-10T00:00:00Z');
    const returned = new Date('2026-01-08T00:00:00Z');
    expect(calculateFine(due, returned)).toBe(0);
  });

  it('charges for each day late', () => {
    const due = new Date('2026-01-10T00:00:00Z');
    const returned = new Date('2026-01-13T00:00:00Z');
    expect(calculateFine(due, returned)).toBe(30); // 3 days × 10
  });

  it('honours a custom rate', () => {
    const due = new Date('2026-01-10T00:00:00Z');
    const returned = new Date('2026-01-12T00:00:00Z');
    expect(calculateFine(due, returned, 25)).toBe(50); // 2 days × 25
  });

  it('rounds partial days up', () => {
    const due = new Date('2026-01-10T00:00:00Z');
    const returned = new Date('2026-01-11T01:00:00Z'); // 25h late
    expect(calculateFine(due, returned)).toBe(20); // ceil(1.04) = 2 days
  });
});
