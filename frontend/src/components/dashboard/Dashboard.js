import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { statsApi, streakApi } from '../../services/api';
import { Barbell, Timer, Trophy, Fire, CalendarCheck } from '@phosphor-icons/react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Link } from 'react-router-dom';

function StatCard({ icon: Icon, label, value, color = '#FF3B30', testId }) {
  return (
    <div data-testid={testId} className="bg-[#111111] border border-white/10 rounded-sm p-6 flex flex-col hover:border-white/20 transition-colors">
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

export default function Dashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [streak, setStreak] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      statsApi.getDashboard(),
      streakApi.getData().catch(() => ({ data: { data: { streak: { currentStreak: 0 } } } }))
    ]).then(([sRes, strRes]) => {
      setStats(sRes.data.data);
      setStreak(strRes.data.data?.streak);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="flex items-center justify-center h-64"><div className="w-full h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div></div>;

  return (
    <div data-testid="dashboard-page" className="space-y-8">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Dashboard</span>
        <h1 className="font-heading text-5xl tracking-widest text-white mt-1">Welcome Back, {user?.firstName}</h1>
        <p className="text-gray-500 mt-1">Here's your training overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <StatCard icon={Barbell} label="Total Workouts" value={stats?.totalWorkouts || 0} color="#FF3B30" testId="stat-total-workouts" />
        <StatCard icon={CalendarCheck} label="This Week" value={stats?.weeklyWorkouts || 0} color="#007AFF" testId="stat-weekly-workouts" />
        <StatCard icon={Timer} label="Weekly Minutes" value={stats?.weeklyMinutes || 0} color="#34C759" testId="stat-weekly-minutes" />
        <StatCard icon={Trophy} label="Personal Records" value={stats?.personalRecords || 0} color="#FFD60A" testId="stat-personal-records" />
        <Link to="/streaks" data-testid="streak-card-link" className="block">
          <div className="bg-[#111111] border border-white/10 rounded-sm p-6 flex flex-col hover:border-[#FF3B30]/30 transition-colors h-full">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-sm flex items-center justify-center bg-[#FF3B30]/15">
                <Fire weight="fill" size={22} className="text-[#FF3B30]" />
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-gray-400">Streak</span>
            </div>
            <span className="font-heading text-4xl tracking-wider text-[#FF3B30]">{streak?.currentStreak || 0}</span>
            <span className="text-xs text-gray-500 mt-1">day streak</span>
          </div>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-[#111111] border border-white/10 rounded-sm p-6">
          <h3 className="font-heading text-xl tracking-wider text-white mb-4">Monthly Activity</h3>
          <div className="h-64">
            {stats?.monthlyData && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="month" stroke="#555" tick={{ fontSize: 11, fill: '#888' }} />
                  <YAxis stroke="#555" tick={{ fontSize: 11, fill: '#888' }} />
                  <Tooltip contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 2 }} labelStyle={{ color: '#fff' }} />
                  <Bar dataKey="count" fill="#FF3B30" name="Workouts" radius={[2, 2, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
          <h3 className="font-heading text-xl tracking-wider text-white mb-4">Recent Workouts</h3>
          <div className="space-y-3">
            {stats?.recentWorkouts?.length > 0 ? stats.recentWorkouts.map((w) => (
              <div key={w.id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                <Fire weight="fill" size={16} className="text-[#FF3B30]" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{w.name}</p>
                  <p className="text-xs text-gray-500">{w.workoutDate}</p>
                </div>
                <span className="text-xs text-gray-400 font-mono">{w.durationMinutes || 0}m</span>
              </div>
            )) : (
              <div className="text-center py-8">
                <Barbell size={40} className="text-gray-600 mx-auto mb-2" />
                <p className="text-gray-500 text-sm">No workouts yet</p>
                <Link to="/workouts" data-testid="start-workout-link" className="text-[#FF3B30] text-sm hover:underline mt-1 inline-block">Start your first workout</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
