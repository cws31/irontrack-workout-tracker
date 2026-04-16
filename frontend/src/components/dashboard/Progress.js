import React, { useEffect, useState } from 'react';
import { statsApi } from '../../services/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Progress() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    statsApi.getDashboard().then(res => { setStats(res.data.data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div>;

  return (
    <div data-testid="progress-page" className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Analytics</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">Progress</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
          <h3 className="font-heading text-xl tracking-wider text-white mb-4">Workout Frequency</h3>
          <div className="h-64">
            {stats?.monthlyData && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#555" tick={{ fontSize: 11, fill: '#888' }} />
                  <YAxis stroke="#555" tick={{ fontSize: 11, fill: '#888' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Bar dataKey="count" fill="#FF3B30" name="Workouts" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
          <h3 className="font-heading text-xl tracking-wider text-white mb-4">Training Volume (Minutes)</h3>
          <div className="h-64">
            {stats?.monthlyData && (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#555" tick={{ fontSize: 11, fill: '#888' }} />
                  <YAxis stroke="#555" tick={{ fontSize: 11, fill: '#888' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Line type="monotone" dataKey="minutes" stroke="#007AFF" strokeWidth={2} dot={{ r: 4, fill: '#007AFF' }} name="Minutes" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
        <h3 className="font-heading text-xl tracking-wider text-white mb-4">Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div><p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-1">Total Workouts</p><p className="font-heading text-3xl text-white">{stats?.totalWorkouts || 0}</p></div>
          <div><p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-1">This Week</p><p className="font-heading text-3xl text-[#FF3B30]">{stats?.weeklyWorkouts || 0}</p></div>
          <div><p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-1">Weekly Minutes</p><p className="font-heading text-3xl text-[#007AFF]">{stats?.weeklyMinutes || 0}</p></div>
          <div><p className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-1">Personal Records</p><p className="font-heading text-3xl text-[#FFD60A]">{stats?.personalRecords || 0}</p></div>
        </div>
      </div>
    </div>
  );
}
