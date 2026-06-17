import React from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Flame,
  Zap,
  Award,
  Share2
} from 'lucide-react';
import { Task } from '../types';

interface StatsTabProps {
  tasks: Task[];
  gold: number;
}

export default function StatsTab({ tasks, gold }: StatsTabProps) {
  // Calculate stats dynamically for realism!
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.isCompleted).length;
  const calculatedRatio = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 85;

  const streakCount = 12; // Static base + complete bonus
  const activePeakDay = 'Thứ 4';

  const weeklyData = [
    { label: 'T2', height: '60%', count: 6, isCurrent: false },
    { label: 'T3', height: '45%', count: 4, isCurrent: false },
    { label: 'T4', height: '95%', count: 12, isCurrent: true },
    { label: 'T5', height: '70%', count: 8, isCurrent: false },
    { label: 'T6', height: '80%', count: 9, isCurrent: false },
    { label: 'T7', height: '30%', count: 3, isCurrent: false },
    { label: 'CN', height: '20%', count: 2, isCurrent: false },
  ];

  // Difficulty data calculations
  const easyTasks = tasks.filter(t => t.difficulty === 'easy').length;
  const mediumTasks = tasks.filter(t => t.difficulty === 'medium').length;
  const hardTasks = tasks.filter(t => t.difficulty === 'hard').length;

  const totalDiffCount = easyTasks + mediumTasks + hardTasks || 1;
  const easyPct = Math.round((easyTasks / totalDiffCount) * 100) || 35;
  const mediumPct = Math.round((mediumTasks / totalDiffCount) * 100) || 50;
  const hardPct = Math.round((hardTasks / totalDiffCount) * 100) || 15;

  const handleShare = () => {
    const text = `Tôi vừa đạt được danh hiệu "Bậc thầy Kỷ luật" với tỷ lệ hoàn thành nhiệm vụ lên đến ${calculatedRatio}% trên ứng dụng Nhiệm Vụ Hôm Nay! Hãy cùng tham gia nâng cao năng suất nhé!`;
    if (navigator.share) {
      navigator.share({
        title: 'Bậc thầy Kỷ luật - Nhiệm vụ hôm nay',
        text: text,
        url: window.location.href,
      }).catch((err) => console.log(err));
    } else {
      // Direct clipboard copy fallback
      navigator.clipboard.writeText(`${text} ${window.location.href}`);
      alert('Đã sao chép liên kết chia sẻ thành tích vào bộ nhớ tạm!');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Screen Title */}
      <section>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">Phân tích hành trình</h2>
        <p className="text-sm font-medium text-slate-500">Theo dõi sự tiến bộ và tối ưu năng suất của bạn.</p>
      </section>

      {/* Summary Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1 */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 shrink-0">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Tỉ lệ hoàn thành</p>
            <p className="text-xl font-black text-slate-800">{calculatedRatio}%</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
            <Flame size={24} className="fill-amber-500 text-amber-500 stroke-[1.5]" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Chuỗi (Streak)</p>
            <p className="text-xl font-black text-slate-800">{streakCount} ngày</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
            <Zap size={24} className="fill-emerald-500 text-emerald-500 stroke-[1.5]" />
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Đỉnh cao</p>
            <p className="text-xl font-black text-slate-800">{activePeakDay}</p>
          </div>
        </div>
      </section>

      {/* Weekly Progress Chart */}
      <section className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h3 className="text-lg font-bold text-slate-800">Nhiệm vụ 7 ngày qua</h3>
            <p className="text-xs font-semibold text-slate-400">Tổng cộng: {42 + completedTasks} nhiệm vụ</p>
          </div>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-600"></span> Hoàn thành
            </span>
          </div>
        </div>

        {/* Bars Container */}
        <div className="flex justify-between items-end h-44 pt-4 px-1.5 border-b border-slate-100">
          {weeklyData.map((bar, idx) => (
            <div key={idx} className="flex flex-col items-center gap-2 flex-1 group cursor-pointer relative">
              
              {/* Tooltip on hover */}
              <div className="absolute opacity-0 group-hover:opacity-100 bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded-md -top-8 transition-opacity pointer-events-none shadow-md z-20">
                {bar.count + (bar.isCurrent ? completedTasks : 0)} nhiệm vụ
              </div>

              {/* Bar track and fill */}
              <div className="w-8 sm:w-11 bg-slate-100 rounded-t-lg relative overflow-hidden h-32 border border-slate-200/20">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: bar.height }}
                  transition={{ duration: 1, ease: 'easeOut', delay: idx * 0.05 }}
                  className={`absolute bottom-0 w-full rounded-t-sm ${
                    bar.isCurrent 
                      ? 'bg-gradient-to-t from-purple-700 to-purple-500 font-extrabold' 
                      : 'bg-purple-300'
                  }`}
                ></motion.div>
              </div>

              {/* Day Label */}
              <span className={`text-[11px] font-bold ${bar.isCurrent ? 'text-purple-600 underline decoration-2' : 'text-slate-400'}`}>
                {bar.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Difficulty & Achievement Bento Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Progressive Difficulty Breakdown */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-800 mb-4">Phân bổ độ khó</h3>
            <div className="space-y-4">
              {/* Row 1 - Hard */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-600">Khó (Epic)</span>
                  <span className="text-red-500">{hardPct}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-100 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${hardPct}%` }}
                    className="h-full bg-red-500"
                  ></motion.div>
                </div>
              </div>

              {/* Row 2 - Medium */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-600">Trung bình (Rare)</span>
                  <span className="text-purple-600">{mediumPct}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-100 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${mediumPct}%` }}
                    className="h-full bg-purple-600"
                  ></motion.div>
                </div>
              </div>

              {/* Row 3 - Easy */}
              <div className="space-y-1">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-600">Dễ (Common)</span>
                  <span className="text-emerald-600">{easyPct}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-100 shadow-inner">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${easyPct}%` }}
                    className="h-full bg-emerald-500"
                  ></motion.div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Showcase card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-4 shadow-md shadow-purple-100/50">
            <Award className="text-purple-600 fill-purple-600/10" size={32} />
          </div>
          <h4 className="text-base font-extrabold text-slate-800">Bậc thầy Kỷ luật</h4>
          <p className="text-xs font-medium text-slate-500 max-w-sm mt-1.5 leading-relaxed">
            Bạn đã duy trì được hiệu suất làm việc bền bỉ và cao nhất trong khu vực của mình tuần này!
          </p>
          <button
            onClick={handleShare}
            className="mt-5 px-5 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-full text-xs font-bold transition-all hover:shadow-md hover:shadow-purple-600/15 active:scale-95 flex items-center gap-1.5 cursor-pointer"
          >
            <Share2 size={13} />
            Chia sẻ thành tích
          </button>
        </div>
      </section>
    </div>
  );
}
