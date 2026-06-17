import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Flame,
  Brain,
  Zap,
  BookOpen,
  Lock,
  Crown,
  User
} from 'lucide-react';
import { UserProfile, Achievement, RankEntry } from '../types';
import { INITIAL_ACHIEVEMENTS, INITIAL_LEADERBOARD } from '../data';

interface AchievementsTabProps {
  profile: UserProfile;
}

export default function AchievementsTab({ profile }: AchievementsTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<'achievements' | 'leaderboard'>('achievements');

  // Hardcoded rankings and inserting current user dynamically for live feedback!
  const leaders: RankEntry[] = [
    ...INITIAL_LEADERBOARD,
    {
      rank: 12,
      name: 'Bạn',
      level: profile.level,
      exp: `${(profile.level * 800 + profile.exp).toLocaleString()} EXP`,
      avatar: profile.avatar,
      isSelf: true
    }
  ];

  // Helper to map string references to Lucide react icon components
  const getBadgeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame':
        return <Flame size={28} className="fill-purple-600/10" />;
      case 'Brain':
        return <Brain size={28} className="fill-emerald-600/10" />;
      case 'Zap':
        return <Zap size={28} className="fill-amber-600/10" />;
      case 'BookOpen':
        return <BookOpen size={28} className="fill-sky-600/10" />;
      default:
        return <Zap size={28} />;
    }
  };

  const achievements: Achievement[] = INITIAL_ACHIEVEMENTS.map(ach => {
    // Dynamically unlock some if level or profile traits change
    return ach;
  });

  return (
    <div className="flex flex-col gap-6">
      {/* Tab Switcher - Simple Pill Header */}
      <div className="flex bg-slate-100 p-1 rounded-2xl w-full max-w-sm mx-auto shadow-inner border border-slate-200/50">
        <button
          onClick={() => setActiveSubTab('achievements')}
          className={`flex-1 py-2.5 text-center text-xs font-bold rounded-xl transition-all duration-200 cursor-pointer ${
            activeSubTab === 'achievements'
              ? 'bg-white text-purple-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Thành tựu
        </button>
        <button
          onClick={() => setActiveSubTab('leaderboard')}
          className={`flex-1 py-2.5 text-center text-xs font-bold rounded-xl transition-all duration-200 cursor-pointer ${
            activeSubTab === 'leaderboard'
              ? 'bg-white text-purple-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Bảng xếp hạng
        </button>
      </div>

      <AnimatePresence mode="wait">
        {/* TAB 1: ACHIEVEMENTS */}
        {activeSubTab === 'achievements' && (
          <motion.section
            key="achievements"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-4"
          >
            <h2 className="text-xl font-bold text-slate-800">Huy hiệu của bạn</h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  className={`bg-white rounded-2xl p-4 flex flex-col items-center justify-center gap-2.5 shadow-sm border border-slate-200/50 hover:scale-105 active:scale-98 transition-all cursor-pointer group hover:shadow-md ${
                    !ach.isUnlocked ? 'opacity-40 grayscale select-none' : ''
                  }`}
                >
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                    ach.isUnlocked 
                      ? `${ach.colorClass} shadow-md shadow-purple-600/5 group-hover:scale-110` 
                      : 'bg-slate-100 text-slate-400'
                  }`}>
                    {ach.isUnlocked ? getBadgeIcon(ach.iconName) : <Lock size={20} />}
                  </div>

                  <h3 className="font-bold text-xs text-center text-slate-800 leading-tight mt-1">{ach.name}</h3>
                  <p className="text-[10px] font-semibold text-center text-slate-400 uppercase tracking-wider">{ach.hint}</p>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* TAB 2: LEADERBOARD */}
        {activeSubTab === 'leaderboard' && (
          <motion.section
            key="leaderboard"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-4"
          >
            <div className="flex justify-between items-end">
              <h2 className="text-xl font-bold text-slate-800">Top Chiến Binh</h2>
              <span className="text-[11px] font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded-md">Tuần này</span>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200/50 overflow-hidden divide-y divide-slate-100">
              {leaders.map((leader) => {
                const isRank1 = leader.rank === 1;
                const isRank2 = leader.rank === 2;
                const isRank3 = leader.rank === 3;
                const isSelf = leader.isSelf;

                return (
                  <div
                    key={leader.name}
                    className={`flex items-center gap-4 p-4 transition-all duration-150 ${
                      isSelf 
                        ? 'bg-purple-600/10 border-l-4 border-l-purple-600 shadow-[inset_0_1px_3px_rgba(0,0,0,0.02)]' 
                        : isRank1 
                          ? 'bg-amber-500/5' 
                          : 'bg-white'
                    }`}
                  >
                    {/* Rank index */}
                    <div className={`text-center font-black text-slate-800 w-8 ${
                      isRank1 ? 'text-amber-500 text-lg' : isRank2 ? 'text-slate-400' : isRank3 ? 'text-amber-700' : 'text-slate-500 text-sm'
                    }`}>
                      {leader.rank}
                    </div>

                    {/* Avatar */}
                    <div className="w-11 h-11 rounded-full overflow-hidden bg-slate-100 flex-shrink-0 relative border">
                      {leader.avatar ? (
                        <img
                          src={leader.avatar}
                          alt={leader.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <div className="w-full h-full bg-purple-600 text-white flex items-center justify-center">
                          <User size={18} />
                        </div>
                      )}
                      
                      {isRank1 && (
                        <div className="absolute -bottom-1 -right-1 bg-amber-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px] shadow-sm animate-bounce-slow">
                          👑
                        </div>
                      )}
                    </div>

                    {/* Name content */}
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-sm font-bold truncate text-slate-800 ${isSelf ? 'text-purple-900' : ''}`}>
                        {leader.name} {isSelf && <span className="text-[10px] bg-purple-600 text-white font-extrabold px-1.5 py-0.5 rounded-full ml-1">Bạn</span>}
                      </h3>
                      <p className="text-[11px] font-medium text-slate-400">Cấp độ {leader.level}</p>
                    </div>

                    {/* EXP stat score */}
                    <div className={`text-xs font-extrabold shrink-0 text-slate-600 ${isSelf ? 'text-purple-700' : ''}`}>
                      {leader.exp}
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
