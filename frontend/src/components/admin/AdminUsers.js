import React, { useEffect, useState, useCallback } from 'react';
import { adminApi } from '../../services/api';
import { Trash, ShieldCheck, ShieldSlash } from '@phosphor-icons/react';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = useCallback(async () => {
    try {
      const res = await adminApi.getUsers();
      setUsers(res.data.data || []);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const handleToggle = async (id, enabled) => { await adminApi.toggleUser(id, !enabled); fetchUsers(); };
  const handleDelete = async (id) => { if (window.confirm('Delete this user?')) { await adminApi.deleteUser(id); fetchUsers(); } };

  if (loading) return <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FFD60A] animate-pulse w-1/2" /></div>;

  return (
    <div data-testid="admin-users-page" className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FFD60A]">Administration</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">User Management</h1>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-sm overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">User</th>
              <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Role</th>
              <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Tier</th>
              <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Status</th>
              <th className="text-right text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} data-testid={`user-row-${u.id}`} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium">{u.firstName} {u.lastName}</p>
                  <p className="text-xs text-gray-500">{u.email}</p>
                </td>
                <td className="px-6 py-4">
                  {u.roles?.map(r => (
                    <span key={r} className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm mr-1 ${r === 'ADMIN' ? 'bg-[#FFD60A]/20 text-[#FFD60A]' : 'bg-white/5 text-gray-400'}`}>{r}</span>
                  ))}
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm ${u.subscriptionTier === 'PREMIUM' ? 'bg-[#FFD60A]/20 text-[#FFD60A]' : 'bg-white/5 text-gray-400'}`}>
                    {u.subscriptionTier}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm ${u.enabled ? 'bg-[#34C759]/20 text-[#34C759]' : 'bg-[#FF3B30]/20 text-[#FF3B30]'}`}>
                    {u.enabled ? 'Active' : 'Disabled'}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button data-testid={`toggle-user-${u.id}`} onClick={() => handleToggle(u.id, u.enabled)}
                    className="p-2 text-gray-500 hover:text-[#007AFF] transition-colors mr-1">
                    {u.enabled ? <ShieldSlash size={16} /> : <ShieldCheck size={16} />}
                  </button>
                  <button data-testid={`delete-user-${u.id}`} onClick={() => handleDelete(u.id)}
                    className="p-2 text-gray-500 hover:text-[#FF3B30] transition-colors"><Trash size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
