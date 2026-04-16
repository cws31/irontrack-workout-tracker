import React, { useEffect, useState, useCallback } from 'react';
import { templateApi, exerciseApi } from '../../services/api';
import { Plus, Trash, X, Copy, Play, Lightning } from '@phosphor-icons/react';

function TemplateModal({ onClose, onSave, allExercises, template }) {
  const [form, setForm] = useState(template || { name: '', description: '', estimatedDuration: 60, exercises: [] });

  const addExercise = () => {
    setForm(f => ({ ...f, exercises: [...f.exercises, { exerciseId: '', exerciseName: '', targetSets: 3, targetReps: 10, targetWeight: 0, sortOrder: f.exercises.length + 1, notes: '' }] }));
  };

  const removeExercise = (idx) => setForm(f => ({ ...f, exercises: f.exercises.filter((_, i) => i !== idx) }));

  const updateExercise = (idx, field, value) => {
    setForm(f => {
      const ex = [...f.exercises];
      ex[idx] = { ...ex[idx], [field]: field === 'exerciseId' || field === 'exerciseName' || field === 'notes' ? value : Number(value) };
      if (field === 'exerciseId') {
        const found = allExercises.find(e => e.id === value);
        if (found) ex[idx].exerciseName = found.name;
      }
      return { ...f, exercises: ex };
    });
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div data-testid="template-modal" className="w-full max-w-2xl bg-[#111111] border border-white/10 max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-[#111111] border-b border-white/10 p-6 flex items-center justify-between z-10">
          <h2 className="font-heading text-2xl tracking-wider">{template ? 'Edit Template' : 'Create Template'}</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white"><X size={20} /></button>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Template Name</label>
              <input data-testid="template-name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" placeholder="e.g. Push Day" required />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Est. Duration (min)</label>
              <input type="number" value={form.estimatedDuration} onChange={e => setForm({ ...form, estimatedDuration: Number(e.target.value) })}
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30]" />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.2em] text-gray-400 mb-2 block">Description</label>
            <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })}
              className="w-full bg-[#0A0A0A] border border-white/10 rounded-sm text-white px-4 py-3 outline-none focus:border-[#FF3B30] h-16 resize-none" placeholder="Describe your template..." />
          </div>

          <div className="border-t border-white/10 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading text-lg tracking-wider">Exercises</h3>
              <button type="button" onClick={addExercise} className="flex items-center gap-1 text-[#FF3B30] text-sm hover:text-[#E0352B]"><Plus size={16} /> Add</button>
            </div>
            {form.exercises.map((ex, idx) => (
              <div key={idx} className="bg-[#0A0A0A] border border-white/10 rounded-sm p-4 mb-3">
                <div className="flex items-center gap-3 mb-3">
                  <select value={ex.exerciseId} onChange={e => updateExercise(idx, 'exerciseId', e.target.value)}
                    className="flex-1 bg-[#111111] border border-white/10 rounded-sm text-white px-3 py-2 outline-none text-sm">
                    <option value="">Select Exercise</option>
                    {allExercises.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                  </select>
                  <button type="button" onClick={() => removeExercise(idx)} className="text-gray-500 hover:text-[#FF3B30]"><Trash size={16} /></button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">Sets</label>
                    <input type="number" value={ex.targetSets} onChange={e => updateExercise(idx, 'targetSets', e.target.value)}
                      className="w-full bg-[#111111] border border-white/10 rounded-sm text-white px-2 py-1.5 text-sm outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">Reps</label>
                    <input type="number" value={ex.targetReps} onChange={e => updateExercise(idx, 'targetReps', e.target.value)}
                      className="w-full bg-[#111111] border border-white/10 rounded-sm text-white px-2 py-1.5 text-sm outline-none" />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 uppercase">Weight (kg)</label>
                    <input type="number" step="0.5" value={ex.targetWeight} onChange={e => updateExercise(idx, 'targetWeight', e.target.value)}
                      className="w-full bg-[#111111] border border-white/10 rounded-sm text-white px-2 py-1.5 text-sm outline-none" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button data-testid="save-template-btn" type="submit"
            className="w-full bg-[#FF3B30] text-white uppercase tracking-widest font-heading text-lg rounded-sm px-8 py-4 hover:bg-[#E0352B] transition-colors active:scale-95">
            {template ? 'Update Template' : 'Save Template'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function Templates() {
  const [templates, setTemplates] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [tRes, eRes] = await Promise.all([templateApi.getAll(), exerciseApi.getAll()]);
      setTemplates(tRes.data.data || []);
      setExercises(eRes.data.data || []);
    } catch { /* ignore */ }
    setLoading(false);
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  const handleSave = async (data) => {
    try {
      await templateApi.create(data);
      setShowModal(false);
      fetchData();
    } catch (err) { console.error(err); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this template?')) return;
    await templateApi.delete(id);
    fetchData();
  };

  return (
    <div data-testid="templates-page" className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Routines</span>
          <h1 className="font-heading text-4xl tracking-widest text-white">Workout Templates</h1>
        </div>
        <button data-testid="new-template-btn" onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#FF3B30] text-white uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#E0352B] transition-colors active:scale-95">
          <Plus weight="bold" size={18} /> New Template
        </button>
      </div>

      {loading ? <div className="h-1 bg-[#111111] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div> : templates.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 bg-[#111111] border border-white/10 rounded-sm">
          <Copy size={56} className="text-gray-600 mb-4" />
          <h3 className="font-heading text-2xl text-gray-400 mb-2">No Templates Yet</h3>
          <p className="text-gray-500 text-sm mb-4">Save your favorite routines as templates</p>
          <button onClick={() => setShowModal(true)} className="bg-[#FF3B30] text-white uppercase tracking-widest font-heading rounded-sm px-6 py-3 hover:bg-[#E0352B]">Create First Template</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {templates.map(t => (
            <div key={t.id} data-testid={`template-card-${t.id}`} className="bg-[#111111] border border-white/10 rounded-sm p-5 hover:border-white/20 transition-colors group">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-heading text-xl tracking-wider group-hover:text-[#FF3B30] transition-colors">{t.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{t.description}</p>
                </div>
                <Lightning weight="fill" size={20} className="text-[#FFD60A]" />
              </div>
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                <span>{t.exercises?.length || 0} exercises</span>
                <span>{t.estimatedDuration || 0} min</span>
                <span className="font-mono">Used {t.useCount || 0}x</span>
              </div>
              <div className="flex gap-2">
                <button data-testid={`use-template-${t.id}`} className="flex-1 flex items-center justify-center gap-1 bg-[#FF3B30]/10 text-[#FF3B30] text-xs uppercase tracking-widest font-heading rounded-sm px-3 py-2 hover:bg-[#FF3B30]/20 transition-colors">
                  <Play weight="fill" size={12} /> Start
                </button>
                <button onClick={() => handleDelete(t.id)} className="p-2 text-gray-500 hover:text-[#FF3B30] transition-colors"><Trash size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && <TemplateModal onClose={() => setShowModal(false)} onSave={handleSave} allExercises={exercises} />}
    </div>
  );
}
