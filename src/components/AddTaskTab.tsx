import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, Rocket, Check } from 'lucide-react';
import { Difficulty, Task } from '../types';

interface AddTaskTabProps {
  onBack: () => void;
  onAddTask: (task: Omit<Task, 'id' | 'isCompleted' | 'dateCreated'>) => void;
}

export default function AddTaskTab({ onBack, onAddTask }: AddTaskTabProps) {
  const [name, setName] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [time, setTime] = useState('08:00');
  const [isRepeat, setIsRepeat] = useState(true);
  const [repeatType, setRepeatType] = useState<'daily' | 'weekly' | 'monthly'>('weekly');
  const [selectedDays, setSelectedDays] = useState<number[]>([1, 3]); // default selected T2 (Mon=1, Wed=3, etc.)
  const [notes, setNotes] = useState('');

  const difficultyOptions = [
    { value: 'easy' as const, label: 'Dễ', reward: '+10 EXP', subtitle: '+2 Vàng', color: 'peer-checked:bg-emerald-500/10 peer-checked:text-emerald-700 peer-checked:border-emerald-500' },
    { value: 'medium' as const, label: 'Trung bình', reward: '+25 EXP', subtitle: '+5 Vàng', color: 'peer-checked:bg-purple-500/10 peer-checked:text-purple-700 peer-checked:border-purple-600' },
    { value: 'hard' as const, label: 'Khó', reward: '+50 EXP', subtitle: '+10 Vàng', color: 'peer-checked:bg-amber-500/10 peer-checked:text-amber-700 peer-checked:border-amber-500' },
  ];

  const daysOfWeek = [
    { label: 'T2', value: 1 },
    { label: 'T3', value: 2 },
    { label: 'T4', value: 3 },
    { label: 'T5', value: 4 },
    { label: 'T6', value: 5 },
    { label: 'T7', value: 6 },
    { label: 'CN', value: 0 },
  ];

  const toggleDay = (day: number) => {
    setName(prev => prev); // keep state trigger robust
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    let expReward = 10;
    let goldReward = 2;
    if (difficulty === 'medium') {
      expReward = 25;
      goldReward = 5;
    } else if (difficulty === 'hard') {
      expReward = 50;
      goldReward = 10;
    }

    onAddTask({
      name,
      difficulty,
      expReward,
      goldReward,
      time: time || undefined,
      notes: notes || undefined,
      recurrence: isRepeat ? repeatType : 'none',
      repeatDays: isRepeat && repeatType === 'weekly' ? selectedDays : undefined
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Back Button Headers */}
      <div className="flex items-center gap-2 mb-2">
        <button
          onClick={onBack}
          className="text-slate-600 hover:bg-slate-100 rounded-full p-1.5 transition-colors active:scale-95 shrink-0"
        >
          <ArrowLeft size={20} className="stroke-[2.5]" />
        </button>
        <h1 className="text-xl font-bold text-slate-800">Thêm nhiệm vụ mới</h1>
      </div>

      <form onSubmit={handleCreate} className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-5 space-y-6">
        {/* Quest Name */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-500 block" htmlFor="quest-name">
            Tên nhiệm vụ
          </label>
          <input
            id="quest-name"
            placeholder="Ví dụ: Học tiếng Anh"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/10 placeholder-slate-400 transition-all font-medium"
          />
        </div>

        {/* Difficulty */}
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-500 block">Độ khó</label>
          <div className="grid grid-cols-3 gap-2.5">
            {difficultyOptions.map((opt) => (
              <label key={opt.value} className="cursor-pointer relative block">
                <input
                  type="radio"
                  name="difficulty"
                  value={opt.value}
                  checked={difficulty === opt.value}
                  onChange={() => setDifficulty(opt.value)}
                  className="peer sr-only"
                />
                <div className={`rounded-xl border border-slate-200 py-3 px-1 text-center peer-checked:font-semibold transition-all shadow-sm ${opt.color}`}>
                  <span className="block text-sm font-bold">{opt.label}</span>
                  <span className="block text-[10px] text-slate-400 font-bold mt-0.5">{opt.reward}</span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Time Settings */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Thiết lập thời gian</h3>

          {/* Time Picker */}
          <div className="space-y-1.5">
            <label className="text-sm font-semibold text-slate-700 block" htmlFor="reminder-time">
              Thời gian nhắc nhở
            </label>
            <div className="relative">
              <input
                id="reminder-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-sm text-slate-800 font-medium focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/10 transition-all appearance-none"
              />
              <Clock size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Repeat slider */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-sm font-semibold text-slate-700">Lặp lại nhiệm vụ</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={isRepeat}
                onChange={(e) => setIsRepeat(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
            </label>
          </div>

          {/* Recurrence Types & Days Picker */}
          {isRepeat && (
            <div className="space-y-3 pt-2 bg-slate-50 p-3 rounded-2xl border border-slate-200/50">
              <div className="flex gap-2">
                {(['daily', 'weekly', 'monthly'] as const).map((type) => {
                  const labels = { daily: 'Hàng ngày', weekly: 'Hàng tuần', monthly: 'Hàng tháng' };
                  const isSel = repeatType === type;
                  return (
                    <button
                      type="button"
                      key={type}
                      onClick={() => setRepeatType(type)}
                      className={`flex-1 py-1.5 px-2 rounded-lg text-[11px] font-bold border transition-all ${
                        isSel
                          ? 'bg-purple-600 text-white border-purple-600 shadow-sm'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {labels[type]}
                    </button>
                  );
                })}
              </div>

              {/* Day choosing buttons - Only for weekly */}
              {repeatType === 'weekly' && (
                <div className="flex justify-between gap-1 pt-1.5">
                  {daysOfWeek.map((day) => {
                    const isSelected = selectedDays.includes(day.value);
                    return (
                      <button
                        type="button"
                        key={day.value}
                        onClick={() => toggleDay(day.value)}
                        className={`w-8 h-8 rounded-full text-[10px] font-bold flex items-center justify-center transition-colors ${
                          isSelected
                            ? 'bg-purple-600 text-white shadow-sm'
                            : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-500'
                        }`}
                      >
                        {day.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Notes */}
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-slate-500 block" htmlFor="quest-notes">
            Ghi chú (Tùy chọn)
          </label>
          <textarea
            id="quest-notes"
            placeholder="Chi tiết thêm về nhiệm vụ..."
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-purple-600 focus:ring-2 focus:ring-purple-600/10 transition-all resize-none font-medium"
          />
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl shadow-md shadow-purple-600/10 hover:shadow-purple-700/25 active:scale-98 transition-all duration-200 flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <Rocket size={18} className="animate-pulse" />
            <span>Bắt đầu hành trình</span>
          </button>
        </div>
      </form>
    </div>
  );
}
