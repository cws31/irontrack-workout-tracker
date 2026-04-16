import React, { useEffect, useState } from 'react';
import { prApi } from '../../services/api';
import { Trophy, Barbell } from '@phosphor-icons/react';

const typeLabels = { MAX_WEIGHT: 'Max Weight', MAX_REPS: 'Max Reps', MAX_VOLUME: 'Max Volume', MAX_DISTANCE: 'Max Distance', BEST_TIME: 'Best Time' };
const typeColors = { MAX_WEIGHT: '#FF3B30', MAX_REPS: '#007AFF', MAX_VOLUME: '#34C759', MAX_DISTANCE: '#FFD60A', BEST_TIME: '#32ADE6' };
const typeUnits = { MAX_WEIGHT: 'kg', MAX_REPS: 'reps', MAX_VOLUME: 'kg total', MAX_DISTANCE: 'km', BEST_TIME: 'sec' };

export default function Records() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    prApi.getAll().then(res => { setRecords(res.data.data || []); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div>;

  return (
    <div data-testid="records-page" className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Achievements</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">Personal Records</h1>
      </div>

      {records.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-[#111111] border border-white/10 rounded-sm">
          <Trophy size={56} className="text-gray-600 mb-4" />
          <h3 className="font-heading text-2xl text-gray-400 mb-2">No Records Yet</h3>
          <p className="text-gray-500 text-sm">Complete workouts to set personal records</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {records.map(r => {
            const color = typeColors[r.recordType] || '#FF3B30';
            return (
              <div key={r.id} data-testid={`record-card-${r.id}`} className="bg-[#111111] border border-white/10 rounded-sm p-5 hover:border-white/20 transition-colors">
                <div className="flex items-center gap-3 mb-3">
                  <Trophy weight="fill" size={20} style={{ color }} />
                  <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm" style={{ background: `${color}20`, color }}>
                    {typeLabels[r.recordType]}
                  </span>
                </div>
                <h3 className="font-heading text-lg tracking-wider mb-1">{r.exerciseName}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="font-heading text-3xl" style={{ color }}>{r.recordType === 'MAX_REPS' ? r.reps : r.value}</span>
                  <span className="text-sm text-gray-500">{typeUnits[r.recordType]}</span>
                </div>
                {r.reps && r.recordType === 'MAX_WEIGHT' && <p className="text-xs text-gray-400 mt-1">{r.reps} reps at this weight</p>}
                <p className="text-xs text-gray-500 mt-2">{r.achievedDate}</p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
