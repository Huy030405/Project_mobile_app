import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Gem, Smile, LockKeyhole, ArrowRight } from 'lucide-react';

interface LevelUpModalProps {
  newLevel: number;
  onClose: () => void;
}

export default function LevelUpModal({ newLevel, onClose }: LevelUpModalProps) {
  const [particles, setParticles] = useState<any[]>([]);

  // Generate confetti on build load
  useEffect(() => {
    const list = [];
    const colors = ['#630ed4', '#7c3aed', '#6ffbbe', '#ffdbca', '#732ee4', '#ffffff', '#FFD700'];
    for (let i = 0; i < 60; i++) {
      list.push({
        id: i,
        color: colors[Math.floor(Math.random() * colors.length)],
        left: Math.random() * 100, // percentage left
        size: Math.random() * 8 + 6,
        delay: Math.random() * 2,
        duration: Math.random() * 2.5 + 2,
        rotation: Math.random() * 360,
        drift: (Math.random() - 0.5) * 150
      });
    }
    setParticles(list);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-hidden select-none">
      {/* Dark Ambient Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
        onClick={onClose}
      ></motion.div>

      {/* Falling Confetti Canvas */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ y: -50, x: `${p.left}vw`, rotate: 0, opacity: 1 }}
            animate={{
              y: '105vh',
              x: `${p.left + p.drift / 10}vw`,
              rotate: p.rotation * 3,
              opacity: 0.2
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'linear',
              repeat: Infinity
            }}
            style={{
              position: 'absolute',
              width: p.size,
              height: p.size * (Math.random() > 0.5 ? 0.6 : 1),
              backgroundColor: p.color,
              borderRadius: Math.random() > 0.4 ? '50%' : '1px'
            }}
          />
        ))}
      </div>

      {/* Modal Card content */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 240 }}
        className="relative z-10 w-full max-w-[440px] bg-white rounded-3xl shadow-2xl border border-purple-100 p-6 flex flex-col items-center gap-5 text-center overflow-hidden"
      >
        {/* Glow behind Badge */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-100/40 blur-[80px] rounded-full -z-10 animate-pulse"></div>

        {/* Central Badge Medallion */}
        <div className="relative animate-bounce-slow mt-2">
          <div className="w-40 h-40 bg-gradient-to-br from-purple-700 to-indigo-600 rounded-3xl shadow-xl flex items-center justify-center border-4 border-white ring-4 ring-purple-100 shadow-purple-200">
            <Award size={80} className="text-white fill-white/10" />
          </div>
          {/* Mini Gold Badge */}
          <div className="absolute -top-3 -right-3 w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center border-2 border-white shadow-md shadow-amber-300">
            <span className="text-sm font-extrabold text-white">★</span>
          </div>
        </div>

        {/* Level Up Headline */}
        <div className="space-y-1">
          <p className="text-xs uppercase tracking-widest font-extrabold text-purple-600">Tuyệt vời!</p>
          <h2 className="text-2xl font-black text-slate-800 leading-snug">
            Chúc mừng! Bạn đã lên cấp {newLevel}!
          </h2>
        </div>

        {/* Next level tracker */}
        <div className="w-full bg-slate-50 border border-slate-200/50 p-4 rounded-2xl shadow-inner">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xs font-bold text-slate-600">Tiến trình Cấp {newLevel + 1}</span>
            <span className="text-xs font-bold text-purple-600">0 / {newLevel * 500} EXP</span>
          </div>
          <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden shadow-inner border border-slate-200/30">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '12%' }}
              transition={{ delay: 0.6, duration: 1.2, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-purple-600 to-indigo-500 rounded-full"
            ></motion.div>
          </div>
        </div>

        {/* Rewards grid */}
        <div className="grid grid-cols-2 gap-3 w-full">
          <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center mb-1 text-amber-600 shadow-sm border border-amber-200/30">
              <Gem size={16} className="fill-amber-500/10" />
            </div>
            <span className="text-xs font-extrabold text-slate-700">+50 Đá Quý</span>
          </div>
          <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 flex flex-col items-center">
            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mb-1 text-emerald-600 shadow-sm border border-emerald-200/30">
              <Smile size={16} />
            </div>
            <span className="text-xs font-extrabold text-slate-700">+1 Ảnh Đại Diện</span>
          </div>
        </div>

        {/* Unlocked ability banner */}
        <div className="w-full bg-purple-600/90 p-4 rounded-2xl flex items-center gap-3 text-left relative overflow-hidden border border-purple-500 shadow-md">
          <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center shrink-0 border border-white/10">
            <LockKeyhole size={20} className="text-white" />
          </div>
          <div>
            <h4 className="text-[10px] font-extrabold text-purple-100 uppercase tracking-wide">Mở khóa kỹ năng</h4>
            <p className="text-sm font-bold text-white">Quản lý nhiệm vụ cấp cao</p>
          </div>
        </div>

        {/* Continue Button */}
        <button
          onClick={onClose}
          className="w-full bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-sm py-4 rounded-xl shadow-lg shadow-purple-600/10 hover:shadow-purple-700/25 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <span>Tiếp tục</span>
          <ArrowRight size={16} />
        </button>
      </motion.div>
    </div>
  );
}
