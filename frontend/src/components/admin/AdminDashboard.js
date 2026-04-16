import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import { Users, Barbell, ChartBar } from '@phosphor-icons/react';

function StatCard({ icon: Icon, label, value, color }) {
  return (
    <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-sm flex items-center justify-center" style={{ background: `${color}15` }}>
          <Icon weight="fill" size={22} style={{ color }} />
        </div>
        <span className="text-xs uppercase tracking-[0.2em] text-gray-400">{label}</span>
      </div>
      <span className="font-heading text-4xl tracking-wider text-white">{value}</span>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi.getStats().then(res => { setStats(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FFD60A] animate-pulse w-1/2" /></div>;

  return (
    <div data-testid="admin-dashboard" className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FFD60A]">Administration</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">Admin Dashboard</h1>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard icon={Users} label="Total Users" value={stats?.totalUsers || 0} color="#007AFF" />
        <StatCard icon={Barbell} label="Total Workouts" value={stats?.totalWorkouts || 0} color="#FF3B30" />
        <StatCard icon={ChartBar} label="Total Exercises" value={stats?.totalExercises || 0} color="#34C759" />
      </div>
    </div>
  );
}
