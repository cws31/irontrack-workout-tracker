import React, { useEffect, useState, useCallback } from 'react';
import { adminApi, exerciseApi } from '../../services/api';
import { Plus, Trash, PencilSimple, X } from '@phosphor-icons/react';

const categories = ['STRENGTH', 'CARDIO', 'FLEXIBILITY', 'BALANCE', 'SPORTS'];
const difficulties = ['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT'];
const equipments = ['NONE', 'DUMBBELLS', 'BARBELL', 'MACHINE', 'CABLE', 'KETTLEBELL', 'RESISTANCE_BAND', 'OTHER'];

function ExerciseFormModal({ exercise, onClose, onSave }) {
  const [form, setForm] = useState(exercise || { name: '', description: '', category: 'STRENGTH', muscleGroups: [], difficulty: 'BEGINNER', equipment: 'NONE' });
  const [mgInput, setMgInput] = useState('');

  const addMg = () => { if (mgInput.trim()) { setForm(f => ({ ...f, muscleGroups: [...f.muscleGroups, mgInput.trim()] })); setMgInput(''); } };
  const removeMg = (idx) => setForm(f => ({ ...f, muscleGroups: f.muscleGroups.filter((_, i) => i !== idx) }));

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div data-testid="exercise-form-modal" className="w-full max-w-lg bg-[#111111] border border-white/10">
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <h2 className="font-heading text-2xl tracking-wider">{exercise ? 'Edit Exercise' : 'Add Exercise'}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white"><X size={20} /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="p-6 space-y-4">
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Name</label>
            <input data-testid="exercise-form-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" required />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Description</label>
            <textarea data-testid="exercise-form-desc" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30] h-20 resize-none" />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Category</label>
              <select value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-3 py-3 outline-none text-sm">
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Difficulty</label>
              <select value={form.difficulty} onChange={e => setForm({ ...form, difficulty: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-3 py-3 outline-none text-sm">
                {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Equipment</label>
              <select value={form.equipment} onChange={e => setForm({ ...form, equipment: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-3 py-3 outline-none text-sm">
                {equipments.map(eq => <option key={eq} value={eq}>{eq}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Muscle Groups</label>
            <div className="flex gap-2 mb-2">
              <input value={mgInput} onChange={e => setMgInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addMg())}
                className="flex-1 bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-3 py-2 outline-none text-sm" placeholder="e.g. Chest" />
              <button type="button" onClick={addMg} className="px-3 py-2 bg-white/5 text-gray-400 hover:text-white rounded-sm text-sm">Add</button>
            </div>
            <div className="flex flex-wrap gap-1">
              {form.muscleGroups?.map((mg, i) => (
                <span key={i} className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded-sm flex items-center gap-1">
                  {mg} <button type="button" onClick={() => removeMg(i)} className="text-gray-500 hover:text-[#FF3B30]"><X size={10} /></button>
                </span>
              ))}
            </div>
          </div>
          <button data-testid="save-exercise-form" type="submit"
            className="w-full bg-[#FF3B30] text-white uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#E0352B] transition-colors">
            {exercise ? 'Update Exercise' : 'Create Exercise'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AdminExercises() {
  const [exercises, setExercises] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingExercise, setEditingExercise] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchExercises = useCallback(async () => {
    try {
      const res = await exerciseApi.getAll();
      setExercises(res.data.data || []);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchExercises(); }, [fetchExercises]);

  const handleSave = async (data) => {
    try {
      if (editingExercise) {
        await adminApi.updateExercise(editingExercise.id, data);
      } else {
        await adminApi.createExercise(data);
      }
      setShowModal(false);
      setEditingExercise(null);
      fetchExercises();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => { if (window.confirm('Delete this exercise?')) { await adminApi.deleteExercise(id); fetchExercises(); } };

  const handleEdit = (ex) => { setEditingExercise(ex); setShowModal(true); };

  return (
    <div data-testid="admin-exercises-page" className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#FFD60A]">Administration</span>
          <h1 className="font-heading text-4xl tracking-widest text-white">Exercise Library</h1>
        </div>
        <button data-testid="add-exercise-admin-btn" onClick={() => { setEditingExercise(null); setShowModal(true); }}
          className="flex items-center gap-2 bg-[#FF3B30] text-white uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#E0352B]">
          <Plus weight="bold" size={18} /> Add Exercise
        </button>
      </div>

      {loading ? <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FFD60A] animate-pulse w-1/2" /></div> : (
        <div className="bg-[#111111] border border-white/10 rounded-sm overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10">
                <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Exercise</th>
                <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Category</th>
                <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Difficulty</th>
                <th className="text-left text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Equipment</th>
                <th className="text-right text-xs uppercase tracking-[0.2em] text-gray-400 px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {exercises.map(ex => (
                <tr key={ex.id} data-testid={`admin-exercise-row-${ex.id}`} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium">{ex.name}</p>
                    <p className="text-xs text-gray-500 line-clamp-1">{ex.description}</p>
                  </td>
                  <td className="px-6 py-4"><span className="text-xs text-gray-400">{ex.category}</span></td>
                  <td className="px-6 py-4"><span className="text-xs text-gray-400">{ex.difficulty}</span></td>
                  <td className="px-6 py-4"><span className="text-xs text-gray-400">{ex.equipment}</span></td>
                  <td className="px-6 py-4 text-right">
                    <button data-testid={`edit-exercise-${ex.id}`} onClick={() => handleEdit(ex)} className="p-2 text-gray-500 hover:text-[#007AFF] mr-1"><PencilSimple size={16} /></button>
                    <button data-testid={`delete-exercise-${ex.id}`} onClick={() => handleDelete(ex.id)} className="p-2 text-gray-500 hover:text-[#FF3B30]"><Trash size={16} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && <ExerciseFormModal exercise={editingExercise} onClose={() => { setShowModal(false); setEditingExercise(null); }} onSave={handleSave} />}
    </div>
  );
}
