import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Coins,
  Check,
  Briefcase,
  BookOpen,
  Activity,
  X,
  Globe,
  ShoppingCart,
  Plus
} from 'lucide-react';
import { Task, UserProfile } from '../types';
import { CALENDAR_DUMMY_TASKS } from '../data';

interface TasksTabProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  onAddTaskClick: () => void;
  triggerLevelUp: (newLevel: number) => void;
}

export default function TasksTab({
  tasks,
  setTasks,
  profile,
  setProfile,
  onAddTaskClick,
  triggerLevelUp
}: TasksTabProps) {
  const [selectedDay, setSelectedDay] = useState<string>('2026-05-04');
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);
  const [localCalendarTasks, setLocalCalendarTasks] = useState<Record<string, Omit<Task, 'dateCreated'>[]>>(CALENDAR_DUMMY_TASKS);

  // Month tracking (locked to May 2026 like screenshot)
  const currentMonthName = 'tháng 5 2026';

  // Helper to complete a general daily task
  const completeDailyTask = (id: string, expReward: number, goldReward: number) => {
    // Add multiplier if double exp active
    const actualExp = profile.doubleExpActive ? expReward * 2 : expReward;

    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, isCompleted: true } : t))
    );

    updateExperienceAndGold(actualExp, goldReward);
  };

  // Helper to complete a calendar task inside the bottom-sheet
  const completeCalendarTask = (day: string, taskId: string, expReward: number, goldReward: number) => {
    const actualExp = profile.doubleExpActive ? expReward * 2 : expReward;

    setLocalCalendarTasks(prev => {
      const updated = { ...prev };
      if (updated[day]) {
        updated[day] = updated[day].map(t =>
          t.id === taskId ? { ...t, isCompleted: true } : t
        );
      }
      return updated;
    });

    updateExperienceAndGold(actualExp, goldReward);
  };

  // Shared EXP and level up utility
  const updateExperienceAndGold = (expGained: number, goldGained: number) => {
    setProfile(prev => {
      let newExp = prev.exp + expGained;
      let newLevel = prev.level;
      let expNeeded = prev.expNeeded;

      // Simple RPG Level Up calculation loop
      while (newExp >= expNeeded) {
        newExp -= expNeeded;
        newLevel += 1;
        expNeeded = Math.floor(expNeeded * 1.5);
        // Level up! Trigger modal
        setTimeout(() => triggerLevelUp(newLevel), 100);
      }

      return {
        ...prev,
        level: newLevel,
        exp: newExp,
        expNeeded: expNeeded,
        gold: prev.gold + goldGained
      };
    });
  };

  // Icon mapping helper helper
  const getIconForTask = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes('chạy') || lower.includes('bộ')) return <Activity className="text-purple-600" size={24} />;
    if (lower.includes('sách') || lower.includes('đọc')) return <BookOpen className="text-purple-600" size={24} />;
    if (lower.includes('báo</a>') || lower.includes('báo cáo') || lower.includes('hành') || lower.includes('việc')) return <Briefcase className="text-amber-600" size={24} />;
    if (lower.includes('tiếng') || lower.includes('anh') || lower.includes('ngôn')) return <Globe className="text-purple-600" size={24} />;
    if (lower.includes('siêu thị') || lower.includes('mua') || lower.includes('ợ')) return <ShoppingCart className="text-purple-600" size={24} />;
    return <Sparkles className="text-purple-600" size={24} />;
  };

  // Calendar dates setup (May 2026 starts on Friday block)
  // Grid offset: 5 blank slots before Friday (Friday is May 1st)
  const emptySlotsCount = 5;
  const daysInMay = 31;
  const daysArray = Array.from({ length: daysInMay }, (_, i) => i + 1);

  const getDayFormattedStr = (day: number) => {
    const dayStr = day < 10 ? `0${day}` : `${day}`;
    return `2026-05-${dayStr}`;
  };

  const remainingDailyCount = tasks.filter(t => !t.isCompleted).length;

  return (
    <div className="flex flex-col gap-6">
      {/* Hero Stats Section */}
      <section className="bg-white/70 backdrop-blur-md rounded-2xl p-6 flex flex-col gap-4 relative overflow-hidden border border-slate-200/60 shadow-sm">
        {/* Decorative background blob */}
        <div className="absolute top-[-50px] right-[-50px] w-[150px] h-[150px] bg-purple-200 rounded-full blur-3xl opacity-50 z-0"></div>

        <div className="relative z-10 flex justify-between items-end">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 mb-1">Nhiệm vụ hôm nay</h2>
            <p className="text-sm font-medium text-slate-500">
              {remainingDailyCount > 0 
                ? `Bạn còn ${remainingDailyCount} nhiệm vụ cần hoàn thành hôm nay.` 
                : 'Tuyệt vời! Bạn đã dọn sạch danh sách nhiệm vụ hôm nay. 🥳'
              }
            </p>
          </div>
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full shadow-sm hover:scale-105 transition-transform duration-200">
            <Coins className="text-amber-500" size={18} />
            <span className="text-sm font-extrabold text-slate-800">{profile.gold.toLocaleString()}</span>
          </div>
        </div>

        {/* EXP Progress */}
        <div className="relative z-10 mt-2">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Kinh nghiệm (EXP)</span>
            <span className="text-xs font-extrabold text-purple-600">
              {Math.round((profile.exp / profile.expNeeded) * 100)}% ({profile.exp}/{profile.expNeeded})
            </span>
          </div>
          <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200/40 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${(profile.exp / profile.expNeeded) * 100}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full"
            ></motion.div>
          </div>
          {profile.doubleExpActive && (
            <div className="flex items-center gap-1.5 mt-2 bg-indigo-50 text-indigo-700 text-[11px] font-bold px-2 py-1 rounded-lg w-fit">
              <Sparkles size={12} className="animate-spin-slow" />
              Hiệu ứng kích hoạt: Thẻ Nhân đôi EXP đang hoạt động!
            </div>
          )}
        </div>
      </section>

      {/* Calendar Section */}
      <section className="bg-white/70 backdrop-blur-md rounded-2xl p-4 flex flex-col gap-3 border border-slate-200/60 shadow-sm">
        {/* Calendar Header */}
        <div className="flex justify-between items-center px-1">
          <h2 className="text-lg font-bold text-slate-800">Lịch theo tháng</h2>
          <div className="flex items-center gap-2">
            <button className="p-1 hover:bg-slate-50 rounded-full transition-colors">
              <ChevronLeft size={18} className="text-slate-600" />
            </button>
            <div className="flex items-center gap-1.5 px-3 py-1 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 cursor-pointer transition-colors shadow-sm text-xs font-bold text-slate-700">
              <span>{currentMonthName}</span>
              <Calendar size={14} className="text-slate-400" />
            </div>
            <button className="p-1 hover:bg-slate-50 rounded-full transition-colors">
              <ChevronRight size={18} className="text-slate-600" />
            </button>
          </div>
        </div>

        {/* Days of Week Header */}
        <div className="grid grid-cols-7 gap-1 text-center border-b border-slate-100 pb-2 mt-1">
          <div className="text-xs font-extrabold text-red-500">CN</div>
          <div className="text-xs font-bold text-slate-400">T2</div>
          <div className="text-xs font-bold text-slate-400">T3</div>
          <div className="text-xs font-bold text-slate-400">T4</div>
          <div className="text-xs font-bold text-slate-400">T5</div>
          <div className="text-xs font-bold text-slate-400">T6</div>
          <div className="text-xs font-bold text-slate-400">T7</div>
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 mt-1 w-full">
          {/* May offset spacer cells */}
          {Array.from({ length: emptySlotsCount }).map((_, idx) => (
            <div key={`empty-${idx}`} className="h-11"></div>
          ))}

          {/* Actual days of May */}
          {daysArray.map((day) => {
            const formattedDate = getDayFormattedStr(day);
            const isSpecial03 = day === 3;
            const isSpecial04 = day === 4;
            const isSpecial07 = day === 7;
            const isSelected = selectedDay === formattedDate;

            // Base styling based on index/type
            let bgClass = 'bg-white hover:bg-slate-50';
            let textClass = day === 3 || day === 31 ? 'text-red-500 font-semibold' : 'text-slate-700';

            if (isSpecial03) {
              bgClass = 'bg-purple-500/10 hover:bg-purple-500/20';
            } else if (isSpecial04) {
              bgClass = 'bg-purple-500/20 hover:bg-purple-500/30';
            } else if (isSpecial07) {
              bgClass = 'bg-purple-500/5 hover:bg-purple-500/15';
            }

            return (
              <button
                key={day}
                onClick={() => {
                  setSelectedDay(formattedDate);
                  setIsBottomSheetOpen(true);
                }}
                className={`relative rounded-xl flex flex-col items-center justify-center h-11 border transition-all ${bgClass} ${
                  isSelected 
                    ? 'border-purple-600 ring-2 ring-purple-600/20 scale-105 z-10 shadow-sm' 
                    : 'border-slate-100 shadow-sm hover:scale-102 hover:shadow-md'
                }`}
              >
                <span className={`text-sm ${isSelected ? 'font-bold text-purple-700' : textClass}`}>{day}</span>

                {/* Event dots based on exact screenshot specification */}
                {isSpecial03 && (
                  <div className="flex gap-[2px] absolute bottom-1">
                    <div className="w-[4px] h-[4px] rounded-full bg-red-500"></div>
                    <div className="w-[4px] h-[4px] rounded-full bg-green-500"></div>
                  </div>
                )}
                {isSpecial04 && (
                  <div className="flex gap-[2px] absolute bottom-1">
                    <div className="w-[4px] h-[4px] rounded-full bg-purple-600"></div>
                    <div className="w-[4px] h-[4px] rounded-full bg-amber-600"></div>
                  </div>
                )}
                {isSpecial07 && (
                  <div className="w-[4px] h-[4px] rounded-full bg-amber-600 absolute bottom-1"></div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Quests List */}
      <section className="flex flex-col gap-3">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-xl font-bold text-slate-800">Danh sách nhiệm vụ</h2>
          {onAddTaskClick && (
            <button 
              onClick={onAddTaskClick}
              className="flex items-center gap-1.5 bg-purple-50 text-purple-600 font-bold text-xs px-2.5 py-1.5 rounded-xl hover:bg-purple-100 transition-colors"
            >
              <Plus size={14} strokeWidth={2.5} /> Thêm mới
            </button>
          )}
        </div>
        
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.div
              layout
              key={task.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`bg-white rounded-2xl p-4 flex items-center justify-between border-b-2 hover:-translate-y-0.5 transition-all shadow-sm ${
                task.difficulty === 'hard' ? 'border-l-4 border-l-red-500' : ''
              } ${task.isCompleted ? 'opacity-50 border-emerald-200' : 'border-slate-100'}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  task.difficulty === 'hard' ? 'bg-red-50' : 'bg-slate-100'
                }`}>
                  {getIconForTask(task.name)}
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className={`font-semibold text-slate-800 leading-tight ${task.isCompleted ? 'line-through text-slate-400' : ''}`}>
                    {task.name}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                      ★ +{task.expReward} EXP
                    </span>
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                      🪙 +{task.goldReward} Vàng
                    </span>
                    {task.time && (
                      <span className="text-[10px] text-slate-400 font-medium ml-1">
                        ⏰ {task.time}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <button
                disabled={task.isCompleted}
                onClick={() => completeDailyTask(task.id, task.expReward, task.goldReward)}
                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                  task.isCompleted
                    ? 'bg-emerald-500 border-emerald-500 text-white'
                    : 'border-slate-200 hover:border-purple-600 hover:bg-purple-500 hover:text-white text-transparent'
                }`}
              >
                <Check size={16} strokeWidth={2.5} className={task.isCompleted ? 'opacity-100' : 'hover:opacity-100'} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* BOTTOM SHEET MODAL (Active day popup loader) */}
      <AnimatePresence>
        {isBottomSheetOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsBottomSheetOpen(false)}
              className="fixed inset-0 bg-black z-50 backdrop-blur-[2px]"
            ></motion.div>

            {/* Slide-up Container */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-slate-50 rounded-t-[24px] shadow-2xl max-h-[85vh] overflow-y-auto"
            >
              <div className="sticky top-0 bg-slate-50 px-6 pt-4 pb-2 border-b border-slate-200/50 flex flex-col items-center">
                <div className="w-10 h-1 bg-slate-300 rounded-full mb-4"></div>
                <div className="flex justify-between items-center w-full">
                  <h2 className="text-xl font-bold text-slate-800">
                    Nhiệm vụ {selectedDay.replace('2026-05-', 'ngày ')}/05/2026
                  </h2>
                  <button
                    onClick={() => setIsBottomSheetOpen(false)}
                    className="p-2 hover:bg-slate-200/50 rounded-full transition-colors text-slate-500 hover:text-slate-800"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              <div className="p-6 flex flex-col gap-4">
                {localCalendarTasks[selectedDay] && localCalendarTasks[selectedDay].length > 0 ? (
                  localCalendarTasks[selectedDay].map((task) => (
                    <div
                      key={task.id}
                      className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${
                        task.isCompleted 
                          ? 'bg-emerald-500/5 border-emerald-100 opacity-60' 
                          : 'bg-white border-slate-200/60 shadow-sm'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center shrink-0">
                        {getIconForTask(task.name)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start gap-2">
                          <h4 className={`text-sm font-semibold text-slate-800 truncate ${task.isCompleted ? 'line-through text-slate-400' : ''}`}>
                            {task.name}
                          </h4>
                          {task.time && (
                            <span className="text-[11px] font-medium text-slate-400 shrink-0 bg-slate-100 px-1.5 py-0.5 rounded-md">
                              {task.time}
                            </span>
                          )}
                        </div>
                        {task.notes && (
                          <p className="text-xs text-slate-500 mt-1 truncate">{task.notes}</p>
                        )}
                        <div className="flex gap-2 mt-2">
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-full">
                            ★ +{task.expReward} EXP
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                            🪙 +{task.goldReward} Vàng
                          </span>
                        </div>
                      </div>

                      <button
                        disabled={task.isCompleted}
                        onClick={() => completeCalendarTask(selectedDay, task.id, task.expReward, task.goldReward)}
                        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                          task.isCompleted
                            ? 'bg-emerald-500 border-emerald-500 text-white'
                            : 'border-slate-200 hover:border-purple-600 hover:bg-purple-500 text-transparent hover:text-white'
                        }`}
                      >
                        <Check size={16} strokeWidth={2.5} />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="py-12 flex flex-col items-center justify-center text-center">
                    <Calendar size={40} className="text-slate-300 mb-2" />
                    <p className="text-sm font-medium text-slate-500">Không có nhiệm vụ nào cho ngày được chọn.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
