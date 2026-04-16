import React, { useEffect, useState } from 'react';
import { exerciseApi } from '../../services/api';
import { MagnifyingGlass, Barbell, Lightning, PersonSimpleRun, Heart } from '@phosphor-icons/react';

const categoryIcons = { STRENGTH: Barbell, CARDIO: PersonSimpleRun, FLEXIBILITY: Heart, BALANCE: Lightning, SPORTS: Lightning };
const categoryColors = { STRENGTH: '#FF3B30', CARDIO: '#007AFF', FLEXIBILITY: '#34C759', BALANCE: '#FFD60A', SPORTS: '#32ADE6' };

export default function Exercises() {
  const [exercises, setExercises] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    exerciseApi.getAll().then(res => { const d = res.data.data || []; setExercises(d); setFiltered(d); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let f = exercises;
    if (category !== 'ALL') f = f.filter(e => e.category === category);
    if (search) f = f.filter(e => e.name.toLowerCase().includes(search.toLowerCase()));
    setFiltered(f);
  }, [search, category, exercises]);

  const categories = ['ALL', 'STRENGTH', 'CARDIO', 'FLEXIBILITY', 'BALANCE'];

  return (
    <div data-testid="exercises-page" className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Exercise Library</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">Exercises</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <MagnifyingGlass size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input data-testid="exercise-search" value={search} onChange={e => setSearch(e.target.value)}
            className="w-full bg-[#111111] border border-white/10 rounded-sm text-white pl-10 pr-4 py-3 outline-none focus:border-[#FF3B30]" placeholder="Search exercises..." />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(c => (
            <button key={c} data-testid={`cat-filter-${c.toLowerCase()}`} onClick={() => setCategory(c)}
              className={`px-4 py-2 text-xs uppercase tracking-widest font-heading rounded-sm transition-colors ${category === c ? 'bg-[#FF3B30] text-white' : 'bg-[#111111] border border-white/10 text-gray-400 hover:text-white'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(ex => {
            const Icon = categoryIcons[ex.category] || Barbell;
            const color = categoryColors[ex.category] || '#FF3B30';
            return (
              <div key={ex.id} data-testid={`exercise-card-${ex.id}`} className="bg-[#111111] border border-white/10 rounded-sm p-5 hover:border-white/20 transition-colors group">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-sm flex items-center justify-center" style={{ background: `${color}15` }}>
                    <Icon weight="fill" size={20} style={{ color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading text-lg tracking-wider group-hover:text-[#FF3B30] transition-colors">{ex.name}</h3>
                    <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-sm font-mono" style={{ background: `${color}20`, color }}>{ex.category}</span>
                  </div>
                </div>
                <p className="text-sm text-gray-400 mb-3 line-clamp-2">{ex.description}</p>
                <div className="flex flex-wrap gap-1">
                  {ex.muscleGroups?.map(mg => (
                    <span key={mg} className="text-[10px] bg-white/5 text-gray-400 px-2 py-0.5 rounded-sm">{mg}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/5">
                  <span className="text-xs text-gray-500">{ex.difficulty}</span>
                  <span className="text-xs text-gray-500">{ex.equipment}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
