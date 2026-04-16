import React, { useEffect, useState } from 'react';
import { streakApi } from '../../services/api';
import { Fire, Trophy, Medal, Lightning, Star, Crown } from '@phosphor-icons/react';

const BADGE_ICONS = {
  STREAK_3: Fire, STREAK_7: Fire, STREAK_14: Fire, STREAK_30: Lightning,
  STREAK_60: Lightning, STREAK_100: Crown, FIRST_WORKOUT: Star,
  WORKOUTS_10: Medal, WORKOUTS_50: Medal, WORKOUTS_100: Trophy,
  FIRST_PR: Trophy, PR_MASTER: Crown
};
const BADGE_COLORS = {
  STREAK_3: '#FF3B30', STREAK_7: '#FF3B30', STREAK_14: '#FFD60A', STREAK_30: '#FFD60A',
  STREAK_60: '#007AFF', STREAK_100: '#34C759', FIRST_WORKOUT: '#32ADE6',
  WORKOUTS_10: '#007AFF', WORKOUTS_50: '#FFD60A', WORKOUTS_100: '#34C759',
  FIRST_PR: '#FF3B30', PR_MASTER: '#FFD60A'
};

const ALL_BADGES = [
  { type: 'FIRST_WORKOUT', name: 'First Step', desc: 'Complete first workout' },
  { type: 'STREAK_3', name: 'Spark', desc: '3-day streak' },
  { type: 'STREAK_7', name: 'Week Warrior', desc: '7-day streak' },
  { type: 'STREAK_14', name: 'Fortnight Fighter', desc: '14-day streak' },
  { type: 'STREAK_30', name: 'Monthly Machine', desc: '30-day streak' },
  { type: 'STREAK_60', name: 'Iron Will', desc: '60-day streak' },
  { type: 'STREAK_100', name: 'Century Legend', desc: '100-day streak' },
  { type: 'WORKOUTS_10', name: 'Getting Serious', desc: '10 workouts' },
  { type: 'WORKOUTS_50', name: 'Half Century', desc: '50 workouts' },
  { type: 'WORKOUTS_100', name: 'Centurion', desc: '100 workouts' },
  { type: 'FIRST_PR', name: 'Record Breaker', desc: 'First PR' },
  { type: 'PR_MASTER', name: 'PR Master', desc: '10+ PRs' },
];

export default function Streaks() {
  const [streak, setStreak] = useState(null);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    streakApi.getData().then(res => {
      const d = res.data.data;
      setStreak(d?.streak);
      setBadges(d?.badges || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const earnedTypes = new Set(badges.map(b => b.badgeType));

  if (loading) return <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div>;

  return (
    <div data-testid="streaks-page" className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Gamification</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">Streaks & Badges</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#111111] border border-white/10 rounded-sm p-6 text-center">
          <Fire weight="fill" size={40} className="text-[#FF3B30] mx-auto mb-3" />
          <span className="text-xs uppercase tracking-[0.2em] text-gray-400 block mb-1">Current Streak</span>
          <span className="font-heading text-6xl text-[#FF3B30]">{streak?.currentStreak || 0}</span>
          <span className="text-sm text-gray-500 block mt-1">days</span>
        </div>
        <div className="bg-[#111111] border border-white/10 rounded-sm p-6 text-center">
          <Trophy weight="fill" size={40} className="text-[#FFD60A] mx-auto mb-3" />
          <span className="text-xs uppercase tracking-[0.2em] text-gray-400 block mb-1">Longest Streak</span>
          <span className="font-heading text-6xl text-[#FFD60A]">{streak?.longestStreak || 0}</span>
          <span className="text-sm text-gray-500 block mt-1">days</span>
        </div>
        <div className="bg-[#111111] border border-white/10 rounded-sm p-6 text-center">
          <Lightning weight="fill" size={40} className="text-[#007AFF] mx-auto mb-3" />
          <span className="text-xs uppercase tracking-[0.2em] text-gray-400 block mb-1">Total Workout Days</span>
          <span className="font-heading text-6xl text-[#007AFF]">{streak?.totalWorkoutDays || 0}</span>
          <span className="text-sm text-gray-500 block mt-1">days</span>
        </div>
      </div>

      <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
        <h2 className="font-heading text-2xl tracking-wider mb-6">
          Badges <span className="text-sm text-gray-500 font-mono">({badges.length}/{ALL_BADGES.length})</span>
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {ALL_BADGES.map(badge => {
            const earned = earnedTypes.has(badge.type);
            const Icon = BADGE_ICONS[badge.type] || Medal;
            const color = BADGE_COLORS[badge.type] || '#888';
            const earnedBadge = badges.find(b => b.badgeType === badge.type);
            return (
              <div key={badge.type} data-testid={`badge-${badge.type}`}
                className={`flex flex-col items-center p-4 rounded-sm border transition-colors ${earned ? 'bg-[#1A1A1A] border-white/20' : 'bg-[#0A0A0A] border-white/5 opacity-40'}`}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mb-2"
                  style={{ background: earned ? `${color}20` : 'rgba(255,255,255,0.03)' }}>
                  <Icon weight="fill" size={28} style={{ color: earned ? color : '#333' }} />
                </div>
                <span className="text-xs font-heading tracking-wider text-center" style={{ color: earned ? '#fff' : '#444' }}>{badge.name}</span>
                <span className="text-[10px] text-gray-500 text-center mt-0.5">{badge.desc}</span>
                {earned && earnedBadge && (
                  <span className="text-[9px] text-gray-600 mt-1 font-mono">{new Date(earnedBadge.earnedAt).toLocaleDateString()}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
