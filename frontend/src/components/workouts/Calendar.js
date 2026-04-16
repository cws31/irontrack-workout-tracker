import React, { useEffect, useState, useCallback } from 'react';
import { statsApi } from '../../services/api';
import { CaretLeft, CaretRight, Barbell } from '@phosphor-icons/react';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function Calendar() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [workouts, setWorkouts] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCalendar = useCallback(async () => {
    setLoading(true);
    try {
      const res = await statsApi.getCalendar(year, month);
      setWorkouts(res.data.data || []);
    } catch { /* ignore */ }
    setLoading(false);
  }, [year, month]);

  useEffect(() => { fetchCalendar(); }, [fetchCalendar]);

  const prevMonth = () => {
    if (month === 1) { setMonth(12); setYear(y => y - 1); }
    else setMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (month === 12) { setMonth(1); setYear(y => y + 1); }
    else setMonth(m => m + 1);
  };

  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const getWorkoutsForDay = (day) => {
    const dateStr = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return workouts.filter(w => w.date === dateStr);
  };

  const isToday = (day) => day === today.getDate() && month === today.getMonth() + 1 && year === today.getFullYear();

  const selectedWorkouts = selected ? getWorkoutsForDay(selected) : [];

  return (
    <div data-testid="calendar-page" className="space-y-6">
      <div>
        <span className="text-xs uppercase tracking-[0.2em] text-[#FF3B30]">Schedule</span>
        <h1 className="font-heading text-4xl tracking-widest text-white">Workout Calendar</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-[#111111] border border-white/10 rounded-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <button data-testid="cal-prev" onClick={prevMonth} className="p-2 text-gray-400 hover:text-white transition-colors"><CaretLeft weight="bold" size={20} /></button>
            <h2 className="font-heading text-2xl tracking-wider">{MONTHS[month - 1]} {year}</h2>
            <button data-testid="cal-next" onClick={nextMonth} className="p-2 text-gray-400 hover:text-white transition-colors"><CaretRight weight="bold" size={20} /></button>
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {DAYS.map(d => <div key={d} className="text-center text-xs uppercase tracking-widest text-gray-500 py-2">{d}</div>)}
          </div>

          {loading ? <div className="h-1 bg-[#0A0A0A] overflow-hidden"><div className="h-full bg-[#FF3B30] animate-pulse w-1/2" /></div> : (
            <div className="grid grid-cols-7 gap-1">
              {cells.map((day, i) => {
                if (!day) return <div key={`e-${i}`} className="aspect-square" />;
                const dayWorkouts = getWorkoutsForDay(day);
                const hasWorkout = dayWorkouts.length > 0;
                const todayClass = isToday(day) ? 'ring-1 ring-[#007AFF]' : '';
                const selectedClass = selected === day ? 'bg-[#FF3B30]/20 border-[#FF3B30]' : '';
                return (
                  <button key={day} data-testid={`cal-day-${day}`} onClick={() => setSelected(day)}
                    className={`aspect-square flex flex-col items-center justify-center rounded-sm border border-white/5 hover:border-white/20 transition-colors relative ${todayClass} ${selectedClass}`}>
                    <span className={`text-sm ${hasWorkout ? 'text-white font-bold' : 'text-gray-500'}`}>{day}</span>
                    {hasWorkout && (
                      <div className="flex gap-0.5 mt-0.5">
                        {dayWorkouts.slice(0, 3).map((_, idx) => (
                          <div key={idx} className="w-1.5 h-1.5 rounded-full bg-[#FF3B30]" />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-[#111111] border border-white/10 rounded-sm p-6">
          <h3 className="font-heading text-xl tracking-wider text-white mb-4">
            {selected ? `${MONTHS[month - 1]} ${selected}` : 'Select a Day'}
          </h3>
          {selected && selectedWorkouts.length === 0 && (
            <div className="text-center py-10">
              <Barbell size={40} className="text-gray-600 mx-auto mb-2" />
              <p className="text-gray-500 text-sm">No workouts on this day</p>
            </div>
          )}
          {selectedWorkouts.map(w => (
            <div key={w.id} className="bg-[#0A0A0A] border border-white/10 rounded-sm p-4 mb-3">
              <div className="flex items-center gap-2 mb-2">
                <Barbell weight="fill" size={16} className="text-[#FF3B30]" />
                <h4 className="font-heading text-lg tracking-wider">{w.name}</h4>
              </div>
              <div className="flex gap-4 text-xs text-gray-400">
                <span>{w.duration || 0} min</span>
                <span>{w.exerciseCount} exercises</span>
                <span className="font-mono px-2 py-0.5 rounded-sm text-[10px]" style={{
                  background: w.status === 'COMPLETED' ? '#34C75920' : '#007AFF20',
                  color: w.status === 'COMPLETED' ? '#34C759' : '#007AFF'
                }}>{w.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
