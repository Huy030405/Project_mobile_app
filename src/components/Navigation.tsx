import React from 'react';
import { ClipboardList, ShoppingBag, BarChart3, Trophy, Plus } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  gold: number;
}

export default function Navigation({ activeTab, setActiveTab, gold }: NavigationProps) {
  // Sidebar Items
  const items = [
    { id: 'tasks', label: 'Nhiệm vụ', icon: ClipboardList },
    { id: 'shop', label: 'Cửa hàng', icon: ShoppingBag },
    { id: 'stats', label: 'Thống kê', icon: BarChart3 },
    { id: 'achievements', label: 'Thành tựu', icon: Trophy },
  ];

  return (
    <>
      {/* Sidebar - Desktop Only */}
      <aside className="hidden md:flex md:col-span-3 flex-col gap-4 sticky top-[100px] h-fit">
        <nav className="bg-white/70 backdrop-blur-md rounded-2xl p-4 flex flex-col gap-1 border border-slate-200/60 shadow-sm">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-3 p-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md shadow-purple-200'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-white' : 'text-slate-500'} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Bottom Nav - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-slate-100 rounded-t-2xl shadow-lg flex justify-around items-center px-4 pb-4 pt-2">
        {/* Tasks (Nhiệm vụ) */}
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1 transition-all duration-200 active:scale-95 ${
            activeTab === 'tasks'
              ? 'bg-purple-50 text-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ClipboardList size={22} className={activeTab === 'tasks' ? 'text-purple-600' : 'text-slate-400'} />
          <span className="text-[10px] font-semibold mt-1">Nhiệm vụ</span>
        </button>

        {/* Shop (Cửa hàng) */}
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1 transition-all duration-200 active:scale-95 ${
            activeTab === 'shop'
              ? 'bg-purple-50 text-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <ShoppingBag size={22} className={activeTab === 'shop' ? 'text-purple-600' : 'text-slate-400'} />
          <span className="text-[10px] font-semibold mt-1">Cửa hàng</span>
        </button>

        {/* Big plus button in center */}
        <div className="relative -top-6">
          <button
            onClick={() => setActiveTab('add_task')}
            className="w-14 h-14 bg-purple-600 hover:bg-purple-700 rounded-full flex items-center justify-center text-white shadow-lg shadow-purple-600/30 hover:shadow-purple-700/40 active:scale-90 transition-all duration-200 border-4 border-slate-50"
          >
            <Plus size={28} strokeWidth={2.5} />
          </button>
        </div>

        {/* Stats (Thống kê) */}
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1 transition-all duration-200 active:scale-95 ${
            activeTab === 'stats'
              ? 'bg-purple-50 text-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <BarChart3 size={22} className={activeTab === 'stats' ? 'text-purple-600' : 'text-slate-400'} />
          <span className="text-[10px] font-semibold mt-1">Thống kê</span>
        </button>

        {/* Achievements (Thành tựu) */}
        <button
          onClick={() => setActiveTab('achievements')}
          className={`flex flex-col items-center justify-center rounded-2xl px-3 py-1 transition-all duration-200 active:scale-95 ${
            activeTab === 'achievements'
              ? 'bg-purple-50 text-purple-600'
              : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Trophy size={22} className={activeTab === 'achievements' ? 'text-purple-600' : 'text-slate-400'} />
          <span className="text-[10px] font-semibold mt-1">Thành tựu</span>
        </button>
      </nav>
    </>
  );
}
