import { Task, Achievement, ShopItem, RankEntry } from './types';

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    name: 'Chạy bộ 30p',
    difficulty: 'easy',
    expReward: 50,
    goldReward: 10,
    time: '06:00',
    isCompleted: false,
    recurrence: 'daily',
    dateCreated: '2026-05-23'
  },
  {
    id: 't2',
    name: 'Đọc sách 15 trang',
    difficulty: 'medium',
    expReward: 30,
    goldReward: 5,
    time: '21:00',
    isCompleted: false,
    recurrence: 'daily',
    dateCreated: '2026-05-23'
  },
  {
    id: 't3',
    name: 'Hoàn thành báo cáo',
    difficulty: 'hard',
    expReward: 100,
    goldReward: 20,
    time: '17:00',
    isCompleted: false,
    recurrence: 'none',
    dateCreated: '2026-05-23'
  }
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-1',
    name: 'Chiến binh dậy sớm',
    hint: 'Streak 7 ngày',
    iconName: 'Flame',
    isUnlocked: true,
    colorClass: 'bg-indigo-100 text-indigo-600'
  },
  {
    id: 'ach-2',
    name: 'Bậc thầy tập trung',
    hint: '10h làm việc sâu',
    iconName: 'Brain',
    isUnlocked: true,
    colorClass: 'bg-emerald-100 text-emerald-600'
  },
  {
    id: 'ach-3',
    name: 'Kẻ hủy diệt Deadline',
    hint: 'Hoàn thành 50 task',
    iconName: 'Zap',
    isUnlocked: false,
    colorClass: 'bg-amber-100 text-amber-600'
  },
  {
    id: 'ach-4',
    name: 'Đại gia tri thức',
    hint: 'Đọc 10 cuốn sách',
    iconName: 'BookOpen',
    isUnlocked: false,
    colorClass: 'bg-sky-100 text-sky-600'
  }
];

export const INITIAL_LEADERBOARD: RankEntry[] = [
  {
    rank: 1,
    name: 'Alex Nguyen',
    level: 15,
    exp: '12,500 EXP',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA16l2Eo6Ij48SmapMYthTeoCOMe84A6pKxbgFgZ0uarGH3skN7kXAVmvJsgvPshbQ5Mt5u4RaKbqMbdTQFl8DUemAGdMdIK7UQi1B4bnFdjnQBPf4HGqX2T38swMX_opKBGj4F3lT-B6Xnkxs2_CYce8uc_zsL63bHvo87v2V1hj4LPIzHwJu2YaTqLLtM27n-f2SfDP6IvDPXwqqZaGIG75vYfdKlumf8FzrCH3XBr8UVPf2CPHFlPRdG4vhY8FdY1p3e2OG5Wg'
  },
  {
    rank: 2,
    name: 'Tran B.',
    level: 14,
    exp: '11,200 EXP',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHqJJ5SPBgOxZGOoMP0UiXeES6E6ARTLskgFEACQzN9LWJuDuqUnignJZjAGHd5jgTi5zNT_k9xKuLL8Y6Hg6kRP_0Mtqci7yaBN19LHcasEELEeOJyuKvigKotuM2ONDIU-4AJw3_O0cKJ6y0tICp3WXCRG2gUajLW7YjHUn459G8I3zXKGnNSc4F9bNFVsPp3o9jDKtlsHBSBfOLp79ZAgDSGjqKaopQnLgdgwsCpIr9yfWRz5NTwN1ANI4tOPIlz5MeYjy1TA'
  },
  {
    rank: 3,
    name: 'Linh C.',
    level: 13,
    exp: '10,800 EXP',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBprNi6ClhUCOhubHQa19ieVVyimMMtkXnY6vr4b77c_RDabsOWDrt0cT5cCpsNGdjk21Cjc3sH4SOR9QGofMO_M8SMKK-tv5gYb4RWkRS2qnsc6vhBVUEEusIhFJ3m7KWMugZPFBVYCFNSV1q9aKd3m9PA-NFSV2vwfREhJtzHePXMHUbMivkmTEMduxccXGcrJaluPqEEeo1ED1nYjEJG3uqvs3wYDKxSd5WWHMmMO_-6BpQZD1SgbL9TyhnrOxoxOnAph98HdQ'
  }
];

export const INITIAL_SHOP_ITEMS: ShopItem[] = [
  {
    id: 'shop-theme',
    name: 'Giao diện Ban đêm',
    description: 'Đổi màu ứng dụng sang tông tối thanh lịch.',
    price: 50,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEgQYJiyBC4OobBsPqSxaB1zvWFQoCGVP6wCwVeOvkH8tpiy2VD_62SulisWLZwk_W-s4NH3HFmysgk5fGQu7OLRec5awzKUhzAe8PS0nXirT_0s04oYUe76t_IwWdE-TAirTU6hog5JPMIaVNidI_gqxVy29qP9WQQPQlG0HUGX1muC9_hW-kAIdW79KWSwFMgXx8rXww_7JzXuIYqy5CES0F9FVz7WvAawfG3j94G7NWGndfwMExPbc5B41h_mvfbSPb0jC-tg',
    isUnlockedOrBought: false
  },
  {
    id: 'shop-avatar',
    name: 'Avatar Rồng Lửa',
    description: 'Thể hiện sức mạnh với hình đại diện độc quyền.',
    price: 100,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpIEVUKe-VWy76GDr-2yhhZKJTLQnpd8VAT7v0kN2rULtiVr80rkDBnuqlTP1dzvoHrvOTAoidLOE-_xa3SgDQGgD1k0Jj58n6R13V_d6doblJAoVGPDyT4cg9eOs-juDWsczNouW2KqCokuIoeGL3UF_v70r6HBhmsEsiXlaT-b82pgaC47IaLrvvccKuLveFdpmVKhyRfgiLZnxX-f2sTZbYjWdHviiqXk7741Sq-G1CwsmjxyXj-HotiAC2p6oCsYZob5moVA',
    isUnlockedOrBought: false
  },
  {
    id: 'shop-double-exp',
    name: 'Thẻ Nhân đôi EXP',
    description: 'Nhận gấp đôi điểm kinh nghiệm trong 24 giờ tới.',
    price: 30,
    image: '', // Represented by icon
    isUnlockedOrBought: false
  }
];

export const CALENDAR_DUMMY_TASKS: Record<string, Omit<Task, 'dateCreated'>[]> = {
  '2026-05-03': [
    { id: 'cal-3-1', name: 'Chạy bộ buổi sáng', difficulty: 'easy', expReward: 50, goldReward: 10, time: '06:00', isCompleted: false, notes: 'Chạy quanh công viên' },
    { id: 'cal-3-2', name: 'Gửi báo cáo tuần', difficulty: 'hard', expReward: 100, goldReward: 25, time: '09:30', isCompleted: false, notes: 'Gửi cho sếp tổng' },
    { id: 'cal-3-3', name: 'Họp team sản phẩm', difficulty: 'medium', expReward: 40, goldReward: 5, time: '14:00', isCompleted: false, notes: 'Trực tuyến' }
  ],
  '2026-05-04': [
    { id: 'cal-4-1', name: 'Học tiếng Anh', difficulty: 'medium', expReward: 60, goldReward: 15, time: '08:00', isCompleted: false, notes: 'Duolingo & Từ vựng mới' },
    { id: 'cal-4-2', name: 'Đi siêu thị', difficulty: 'easy', expReward: 20, goldReward: 5, time: '17:30', isCompleted: false, notes: 'Mua đồ ăn tuần mới' }
  ],
  '2026-05-07': [
    { id: 'cal-7-1', name: 'Đọc sách chuyên môn', difficulty: 'easy', expReward: 30, goldReward: 5, time: '21:00', isCompleted: false, notes: 'Đọc sách lập trình' }
  ]
};
