import { useEffect, useState } from 'react';
import { api } from '../../lib/api';

export default function AdminBorrowRequests() {
  const [reqs, setReqs] = useState([]);
  const load = () =>
    api.get('/borrow-requests').then((res) => setReqs(res.data));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    await api.patch(`/borrow-requests/${id}`, { status });
    load();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Manage Borrow Requests</h1>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b">
            <th className="p-2">Book</th>
            <th className="p-2">User</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reqs.map((r) => (
            <tr key={r.id} className="border-b">
              <td className="p-2">{r.bookTitle}</td>
              <td className="p-2">{r.user.email}</td>
              <td className="p-2 font-bold">{r.status}</td>
              <td className="p-2 flex gap-2">
                {r.status === 'REQUESTED' && (
                  <button
                    onClick={() => updateStatus(r.id, 'APPROVED')}
                    className="text-green-600"
                  >
                    Approve
                  </button>
                )}
                {r.status === 'APPROVED' && (
                  <button
                    onClick={() => updateStatus(r.id, 'RETURNED')}
                    className="text-blue-600"
                  >
                    Mark Returned
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
