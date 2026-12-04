import { useState } from 'react';

// Hardcoded for now — real backend with conflict-checking arrives next week
const SPACES = [
  { id: '1', name: 'Room A (4 seats)' },
  { id: '2', name: 'Room B (6 seats)' },
  { id: '3', name: 'Quiet Study Booth (1 seat)' },
];

export default function SpaceBookingPage() {
  const [form, setForm] = useState({
    spaceId: '',
    date: '',
    startTime: '',
    endTime: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (form.startTime >= form.endTime) {
      setError('End time must be after start time.');
      return;
    }

    // Next week this POSTs to /bookings; for now just confirm
    console.log('Booking request:', form);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-md">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Booking requested
        </h1>
        <p className="text-gray-600">
          {SPACES.find((s) => s.id === form.spaceId)?.name} on {form.date} from{' '}
          {form.startTime} to {form.endTime}.
        </p>
        <button
          onClick={() => {
            setSubmitted(false);
            setForm({ spaceId: '', date: '', startTime: '', endTime: '' });
          }}
          className="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-sm text-white"
        >
          Book another
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md">
      <h1 className="text-2xl font-bold text-gray-900 mb-2">
        Book a study space
      </h1>
      <p className="text-sm text-gray-600 mb-6">
        Pick a space, a date, and a time range.
      </p>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Space
          </label>
          <select
            name="spaceId"
            value={form.spaceId}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Select a study space</option>
            {SPACES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Date
          </label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Start
            </label>
            <input
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              End
            </label>
            <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              required
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        </div>
        {error && (
          <p className="rounded-md border border-red-200 bg-red-50 p-2 text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white"
        >
          Request Booking
        </button>
      </form>
    </div>
  );
}
