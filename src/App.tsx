import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Coins, Palette, Sparkles, Sun, Moon, Trash2 } from 'lucide-react';
import { Task, UserProfile } from './types';
import { INITIAL_TASKS } from './data';
import Navigation from './components/Navigation';
import TasksTab from './components/TasksTab';
import AddTaskTab from './components/AddTaskTab';
import StatsTab from './components/StatsTab';
import ShopTab from './components/ShopTab';
import AchievementsTab from './components/AchievementsTab';
import LevelUpModal from './components/LevelUpModal';

type Tab = 'tasks' | 'shop' | 'stats' | 'achievements' | 'add_task';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('tasks');
  const [levelUpNum, setLevelUpNum] = useState<number | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Initialize profile with values from user specification or local storage
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('warrior_profile');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return {
      level: 12,
      exp: 700,
      expNeeded: 1000,
      gold: 150, // default shop balance in screenshot
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD0aryw84D0hqsvZIuWSAlt7lqeL5JoaMVAEBueJxacwTxYpBfYQTYbMFm0QUzZ71wAqWOVnGpDDLiZKaFrrEDeKaZB-BWjem9gGPhAH1lulBPgxpflDl_JOw-DfwAgQNBTP61VvwcqyRsH4RfaoUxICVu6z6OL_etYjAmPpQuCe3zom0AqR_pcL_V1FnIzIRT7iJnI16U9iOl9sDSm1CvxmNu0UTMiXMchV9CyF3mxqsXBu0CVRB_oByOUaQFfeq21VgZ5IqF7kQ',
      title: 'Chiến binh năng suất',
      darkThemeBought: false,
      dragonAvatarBought: false,
      doubleExpActive: false
    };
  });

  // Local night theme toggle state (only togglable if bought)
  const [isNightMode, setIsNightMode] = useState(false);

  // Initialize tasks with values from local storage
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('warrior_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    return INITIAL_TASKS;
  });

  // Synchronize state changes to localStorage
  useEffect(() => {
    localStorage.setItem('warrior_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('warrior_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Handle addition of a task
  const handleAddNewTask = (newTaskData: Omit<Task, 'id' | 'isCompleted' | 'dateCreated'>) => {
    const freshTask: Task = {
      ...newTaskData,
      id: `task-${Date.now()}`,
      isCompleted: false,
      dateCreated: new Date().toISOString().split('T')[0]
    };

    setTasks(prev => [freshTask, ...prev]);
    setActiveTab('tasks');
  };

  const handleCheatGold = () => {
    setProfile(p => ({ ...p, gold: p.gold + 50 }));
  };

  const handleReset = () => {
    if (window.confirm('Bạn có muốn đặt lại toàn bộ tiến trình trò chơi của mình không?')) {
      localStorage.removeItem('warrior_profile');
      localStorage.removeItem('warrior_tasks');
      window.location.reload();
    }
  };

  const triggerLevelUp = (newLevel: number) => {
    setLevelUpNum(newLevel);
  };

  // Switch to dragon avatar once requested or bought
  useEffect(() => {
    if (profile.dragonAvatarBought && profile.avatar.includes('D0hqsvZIuWSAlt7lqe')) {
      setProfile(p => ({
        ...p,
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpIEVUKe-VWy76GDr-2yhhZKJTLQnpd8VAT7v0kN2rULtiVr80rkDBnuqlTP1dzvoHrvOTAoidLOE-_xa3SgDQGgD1k0Jj58n6R13V_d6doblJAoVGPDyT4cg9eOs-juDWsczNouW2KqCokuIoeGL3UF_v70r6HBhmsEsiXlaT-b82pgaC47IaLrvvccKuLveFdpmVKhyRfgiLZnxX-f2sTZbYjWdHviiqXk7741Sq-G1CwsmjxyXj-HotiAC2p6oCsYZob5moVA',
        title: 'Chiến binh Rồng Thiêng'
      }));
    }
  }, [profile.dragonAvatarBought]);

  // Handle active night mode if bought
  useEffect(() => {
    if (profile.darkThemeBought) {
      setIsNightMode(true);
    }
  }, [profile.darkThemeBought]);

  return (
    <div className={`min-h-screen font-sans pb-28 md:pb-8 transition-colors duration-300 ${isNightMode ? 'bg-slate-950 text-slate-100' : 'bg-[#f8f9ff] text-slate-800'}`}>
      
      {/* Dynamic Header App Bar */}
      <header className={`fixed top-0 left-0 right-0 z-40 px-6 py-2 border-b flex justify-between items-center backdrop-blur-md transition-all duration-300 ${
        isNightMode ? 'bg-slate-900/80 border-slate-800 shadow-lg shadow-black/10' : 'bg-white/80 border-slate-100 shadow-sm'
      }`}>
        <div className="flex items-center gap-3">
          {/* Avatar Ring */}
          <div className="w-10 h-10 rounded-full overflow-hidden ring-2 ring-purple-600 ring-offset-2 ring-offset-white">
            <img 
              alt="Profile Avatar" 
              src={profile.avatar} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h1 className="text-sm font-bold text-purple-600 tracking-tight flex items-center gap-1">
              Cấp độ {profile.level}
            </h1>
            <p className={`text-[10px] font-semibold transition-colors ${isNightMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {profile.title}
            </p>
          </div>
        </div>

        {/* Global Action items */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Night Mode Toggle - Only works if purchased */}
          {profile.darkThemeBought && (
            <button
              onClick={() => setIsNightMode(!isNightMode)}
              title="Chuyển đổi giao diện Ban đêm"
              className={`p-2 rounded-full hover:bg-slate-500/10 transition-colors active:scale-90 ${isNightMode ? 'text-amber-400' : 'text-purple-600'}`}
            >
              {isNightMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          )}

          {/* Gold Quick counter */}
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border transition-all ${
            isNightMode ? 'bg-slate-800/80 border-slate-700 text-amber-400' : 'bg-slate-50 border-slate-200 text-slate-700 shadow-sm'
          }`}>
            <Coins size={14} className="text-amber-500 fill-amber-500/10" />
            <span>{profile.gold}</span>
          </div>

          {/* Settings button */}
          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 rounded-full text-purple-600 hover:bg-purple-100/30 transition-colors active:scale-90 cursor-pointer"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Main Canvas Area */}
      <main className="max-w-[1240px] mx-auto px-6 pt-24 pb-8 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Navigation Sidebar (Desktop) / bottom navigation is rendered absolutely */}
        <Navigation activeTab={activeTab} setActiveTab={setActiveTab} gold={profile.gold} />

        {/* Core Tab switching screens inside responsive Column space */}
        <div className="col-span-1 md:col-span-9 skeleton-fallback-placeholder">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 2 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -2 }}
              transition={{ duration: 0.15 }}
            >
              {activeTab === 'tasks' && (
                <TasksTab
                  tasks={tasks}
                  setTasks={setTasks}
                  profile={profile}
                  setProfile={setProfile}
                  onAddTaskClick={() => setActiveTab('add_task')}
                  triggerLevelUp={triggerLevelUp}
                />
              )}

              {activeTab === 'add_task' && (
                <AddTaskTab
                  onBack={() => setActiveTab('tasks')}
                  onAddTask={handleAddNewTask}
                />
              )}

              {activeTab === 'stats' && (
                <StatsTab
                  tasks={tasks}
                  gold={profile.gold}
                />
              )}

              {activeTab === 'shop' && (
                <ShopTab
                  profile={profile}
                  setProfile={setProfile}
                />
              )}

              {activeTab === 'achievements' && (
                <AchievementsTab
                  profile={profile}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* RPG LEVEL UP POPUP OVERLAY */}
      <AnimatePresence>
        {levelUpNum !== null && (
          <LevelUpModal
            newLevel={levelUpNum}
            onClose={() => setLevelUpNum(null)}
          />
        )}
      </AnimatePresence>

      {/* SETTINGS DRAWER OVERLAY */}
      <AnimatePresence>
        {isSettingsOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="fixed inset-0 z-50 bg-black backdrop-blur-[2px]"
            ></motion.div>

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 24 }}
              className={`fixed right-0 top-0 bottom-0 z-50 w-full max-w-sm p-6 shadow-2xl flex flex-col justify-between transition-colors ${
                isNightMode ? 'bg-slate-900 border-l border-slate-800 text-slate-100' : 'bg-white text-slate-800'
              }`}
            >
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold flex items-center justify-between">
                    <span>Cấu hình Hệ thống</span>
                    <button 
                      onClick={() => setIsSettingsOpen(false)}
                      className="text-slate-400 hover:text-slate-600 text-sm font-semibold"
                    >
                      Đóng
                    </button>
                  </h2>
                  <p className="text-xs text-slate-400 mt-1">Quản lý các thiết lập tài khoản và kiểm thử trải nghiệm game.</p>
                </div>

                {/* Profile Edit */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Tiêu đề chiến binh</label>
                    <input
                      type="text"
                      className={`w-full text-sm font-semibold p-3 border rounded-xl outline-none transition-all ${
                        isNightMode ? 'bg-slate-800 border-slate-700 text-slate-100 focus:border-purple-600' : 'bg-slate-50 border-slate-200 text-slate-800 focus:border-purple-600'
                      }`}
                      value={profile.title}
                      onChange={(e) => setProfile(p => ({ ...p, title: e.target.value }))}
                    />
                  </div>

                  {/* Sandbox helpers (extremely convenient for verification!) */}
                  <div className={`p-4 rounded-2xl border ${isNightMode ? 'bg-slate-800/40 border-slate-700' : 'bg-purple-50/50 border-purple-100/60'}`}>
                    <h4 className="text-xs font-bold text-purple-600 flex items-center gap-1.5 mb-2">
                      <Sparkles size={14} /> Chế độ kiểm thử (Sandbox)
                    </h4>
                    <p className="text-[11px] text-slate-400 tracking-normal leading-relaxed mb-3">
                      Bấm nút bên dưới để cộng nhanh tài sản vàng để thực hiện thử nghiệm mua các vật phẩm cao cấp (Giao diện ban đêm, Avatar rồng rực lửa) tại Cửa hàng.
                    </p>
                    <button
                      onClick={handleCheatGold}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-1 select-none pointer-events-auto cursor-pointer"
                    >
                      <Coins size={14} className="fill-amber-500/20" />
                      <span>Cộng +50 Vàng</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="space-y-3 pt-6 border-t border-slate-200/20">
                <button
                  onClick={handleReset}
                  className="w-full bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  <Trash2 size={14} />
                  <span> Đặt lại hệ thống (Reset)</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
