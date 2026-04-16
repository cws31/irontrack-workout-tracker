import React, { useEffect, useState, useCallback } from 'react';
import { workoutApi, exerciseApi } from '../../services/api';
import { Plus, Trash, X, Barbell, CalendarCheck } from '@phosphor-icons/react';

function WorkoutModal({ onClose, onSave, allExercises }) {
  const [form, setForm] = useState({ name: '', workoutDate: new Date().toISOString().split('T')[0], durationMinutes: 60, notes: '', status: 'COMPLETED', exercises: [] });

  const addExercise = () => {
    setForm(f => ({ ...f, exercises: [...f.exercises, { exerciseId: '', exerciseName: '', sets: [{ setNumber: 1, reps: 10, weight: 0, completed: true }], notes: '' }] }));
  };

  const removeExercise = (idx) => setForm(f => ({ ...f, exercises: f.exercises.filter((_, i) => i !== idx) }));

  const updateExercise = (idx, field, value) => {
    setForm(f => {
      const ex = [...f.exercises];
      ex[idx] = { ...ex[idx], [field]: value };
      if (field === 'exerciseId') {
        const found = allExercises.find(e => e.id === value);
        if (found) ex[idx].exerciseName = found.name;
      }
      return { ...f, exercises: ex };
    });
  };

  const addSet = (exIdx) => {
    setForm(f => {
      const ex = [...f.exercises];
      const sets = [...ex[exIdx].sets];
      sets.push({ setNumber: sets.length + 1, reps: 10, weight: 0, completed: true });
      ex[exIdx] = { ...ex[exIdx], sets };
      return { ...f, exercises: ex };
    });
  };

  const updateSet = (exIdx, setIdx, field, value) => {
    setForm(f => {
      const ex = [...f.exercises];
      const sets = [...ex[exIdx].sets];
      sets[setIdx] = { ...sets[setIdx], [field]: Number(value) };
      ex[exIdx] = { ...ex[exIdx], sets };
      return { ...f, exercises: ex };
    });
  };

  const removeSet = (exIdx, setIdx) => {
    setForm(f => {
      const ex = [...f.exercises];
      ex[exIdx] = { ...ex[exIdx], sets: ex[exIdx].sets.filter((_, i) => i !== setIdx) };
      return { ...f, exercises: ex };
    });
  };

  const handleSubmit = (e) => { e.preventDefault(); onSave(form); };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div data-testid="workout-modal" className="w-full max-w-2xl bg-[#111111] border border-white/10 max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#111111] border-b border-white/10 p-6 flex items-center justify-between z-10">
          <h2 className="font-heading text-2xl tracking-wider">Log Workout</h2>
          <button data-testid="close-modal" onClick={onClose} className="p-2 text-gray-400 hover:text-white"><X size={20} /></button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Workout Name</label>
              <input data-testid="workout-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" placeholder="e.g. Push Day" required />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Date</label>
              <input data-testid="workout-date" type="date" value={form.workoutDate} onChange={e => setForm({ ...form, workoutDate: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Duration (min)</label>
              <input data-testid="workout-duration" type="number" value={form.durationMinutes} onChange={e => setForm({ ...form, durationMinutes: Number(e.target.value) })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Status</label>
              <select data-testid="workout-status" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]">
                <option value="COMPLETED">Completed</option>
                <option value="IN_PROGRESS">In Progress</option>
                <option value="PLANNED">Planned</option>
              </select>
            </div>
          </div>

          <div className="border-t border-white/10 pt-4 mt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading text-lg tracking-wider">Exercises</h3>
              <button data-testid="add-exercise-btn" type="button" onClick={addExercise} className="flex items-center gap-1 text-[#FF3B30] text-sm hover:text-[#E0352B]">
                <Plus size={16} /> Add Exercise
              </button>
            </div>

            {form.exercises.map((ex, exIdx) => (
              <div key={exIdx} className="bg-[#0A0A0A] border border-white/10 rounded-sm p-4 mb-3">
                <div className="flex items-center gap-3 mb-3">
                  <select data-testid={`exercise-select-${exIdx}`} value={ex.exerciseId} onChange={e => updateExercise(exIdx, 'exerciseId', e.target.value)}
                    className="flex-1 bg-[#111111] border border-white/10 rounded-sm text-white px-3 py-2 outline-none text-sm">
                    <option value="">Select Exercise</option>
                    {allExercises.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                  </select>
                  <button type="button" onClick={() => removeExercise(exIdx)} className="text-gray-500 hover:text-[#FF3B30]"><Trash size={16} /></button>
                </div>

                <div className="space-y-2">
                  {ex.sets.map((set, setIdx) => (
                    <div key={setIdx} className="flex items-center gap-2">
                      <span className="text-xs text-gray-500 w-8 font-mono">#{set.setNumber}</span>
                      <input data-testid={`set-reps-${exIdx}-${setIdx}`} type="number" value={set.reps} onChange={e => updateSet(exIdx, setIdx, 'reps', e.target.value)}
                        className="w-20 bg-[#111111] border border-white/10 rounded-sm text-white px-2 py-1.5 text-sm outline-none" placeholder="Reps" />
                      <span className="text-xs text-gray-500">reps</span>
                      <input data-testid={`set-weight-${exIdx}-${setIdx}`} type="number" step="0.5" value={set.weight} onChange={e => updateSet(exIdx, setIdx, 'weight', e.target.value)}
                        className="w-20 bg-[#111111] border border-white/10 rounded-sm text-white px-2 py-1.5 text-sm outline-none" placeholder="Weight" />
                      <span className="text-xs text-gray-500">kg</span>
                      <button type="button" onClick={() => removeSet(exIdx, setIdx)} className="text-gray-600 hover:text-[#FF3B30] ml-auto"><X size={14} /></button>
                    </div>
                  ))}
                  <button type="button" onClick={() => addSet(exIdx)} className="text-xs text-[#007AFF] hover:text-[#007AFF]/80 mt-1">+ Add Set</button>
                </div>
              </div>
            ))}
          </div>

          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Notes</label>
            <textarea data-testid="workout-notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30] h-20 resize-none" placeholder="How did the workout feel?" />
          </div>

          <button data-testid="save-workout-btn" type="submit"
            className="w-full bg-[#FF3B30] text-white uppercase tracking-widest font-heading text-lg rounded-sm px-8 py-4 hover:bg-[#E0352B] transition-colors active:scale-95">
            Save Workout
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [wRes, eRes] = await Promise.all([workoutApi.getAll(), exerciseApi.getAll()]);
      setWorkouts(wRes.data.data || []);
      setExercises(eRes.data.data || []);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSave = async (data) => {
    try {
      await workoutApi.create(data);
      setShowModal(false);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this workout?')) return;
    await workoutApi.delete(id);
    fetchData();
  };

  const statusColor = { COMPLETED: '#34C759', IN_PROGRESS: '#007AFF', PLANNED: '#FFD60A', CANCELLED: '#FF3B30' };

  return (
    <div data-testid="workouts-page" className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Training Log</span>
          <h1 className="font-heading text-4xl tracking-widest text-white">Workouts</h1>
        </div>
        <button data-testid="new-workout-btn" onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#FF3B30] text-white uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#E0352B] transition-colors active:scale-95">
          <Plus weight="bold" size={18} /> New Workout
        </button>
      </div>

      {loading ? <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div> : workouts.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-[#111111] border border-white/10 rounded-sm">
          <Barbell size={56} className="text-gray-600 mb-4" />
          <h3 className="font-heading text-2xl text-gray-400 mb-2">No Workouts Yet</h3>
          <p className="text-gray-500 text-sm mb-4">Start logging your training</p>
          <button data-testid="first-workout-btn" onClick={() => setShowModal(true)}
            className="bg-[#FF3B30] text-white uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#E0352B]">
            Log First Workout
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {workouts.map(w => (
            <div key={w.id} data-testid={`workout-card-${w.id}`} className="bg-[#111111] border border-white/10 rounded-sm p-5 hover:border-white/20 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-sm bg-[#FF3B30]/10 flex items-center justify-center">
                    <Barbell weight="fill" size={24} className="text-[#FF3B30]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-xl tracking-wider">{w.name}</h3>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><CalendarCheck size={12} /> {w.workoutDate}</span>
                      <span>{w.durationMinutes || 0} min</span>
                      <span className="font-mono px-2 py-0.5 rounded-sm text-[10px] uppercase" style={{ background: `${statusColor[w.status]}20`, color: statusColor[w.status] }}>{w.status}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm text-gray-400">{w.exercises?.length || 0} exercises</span>
                  <button data-testid={`delete-workout-${w.id}`} onClick={() => handleDelete(w.id)} className="p-2 text-gray-500 hover:text-[#FF3B30] transition-colors"><Trash size={16} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && <WorkoutModal onClose={() => setShowModal(false)} onSave={handleSave} allExercises={exercises} />}
    </div>
  );
}
