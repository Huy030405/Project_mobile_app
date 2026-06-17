import React from 'react';
import { motion } from 'motion/react';
import { Coins, Sparkles, Check, Flame, Palette } from 'lucide-react';
import { UserProfile, ShopItem } from '../types';

interface ShopTabProps {
  profile: UserProfile;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export default function ShopTab({ profile, setProfile }: ShopTabProps) {
  const shopItems = [
    {
      id: 'shop-theme',
      name: 'Giao diện Ban đêm',
      description: 'Đổi màu ứng dụng sang tông tối thanh lịch.',
      price: 50,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDEgQYJiyBC4OobBsPqSxaB1zvWFQoCGVP6wCwVeOvkH8tpiy2VD_62SulisWLZwk_W-s4NH3HFmysgk5fGQu7OLRec5awzKUhzAe8PS0nXirT_0s04oYUe76t_IwWdE-TAirTU6hog5JPMIaVNidI_gqxVy29qP9WQQPQlG0HUGX1muC9_hW-kAIdW79KWSwFMgXx8rXww_7JzXuIYqy5CES0F9FVz7WvAawfG3j94G7NWGndfwMExPbc5B41h_mvfbSPb0jC-tg',
      icon: <Palette size={48} className="text-purple-600" />,
      bought: profile.darkThemeBought
    },
    {
      id: 'shop-avatar',
      name: 'Avatar Rồng Lửa',
      description: 'Thể hiện sức mạnh với hình đại diện độc quyền.',
      price: 100,
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDpIEVUKe-VWy76GDr-2yhhZKJTLQnpd8VAT7v0kN2rULtiVr80rkDBnuqlTP1dzvoHrvOTAoidLOE-_xa3SgDQGgD1k0Jj58n6R13V_d6doblJAoVGPDyT4cg9eOs-juDWsczNouW2KqCokuIoeGL3UF_v70r6HBhmsEsiXlaT-b82pgaC47IaLrvvccKuLveFdpmVKhyRfgiLZnxX-f2sTZbYjWdHviiqXk7741Sq-G1CwsmjxyXj-HotiAC2p6oCsYZob5moVA',
      icon: <Flame size={48} className="text-amber-600" />,
      bought: profile.dragonAvatarBought
    },
    {
      id: 'shop-double-exp',
      name: 'Thẻ Nhân đôi EXP',
      description: 'Nhận gấp đôi điểm kinh nghiệm trong 24 giờ tới.',
      price: 30,
      image: '',
      icon: <Sparkles size={48} className="text-emerald-500 hover:scale-110 transition-transform" />,
      bought: profile.doubleExpActive
    }
  ];

  const handlePurchase = (item: typeof shopItems[0]) => {
    if (item.bought) return;

    if (profile.gold < item.price) {
      alert('Không đủ tài sản vàng để thực hiện giao dịch này! Hãy tiếp tục hoàn thành nhiệm vụ để kiếm thêm vàng.');
      return;
    }

    setProfile((prev) => {
      const updated = {
        ...prev,
        gold: prev.gold - item.price
      };

      if (item.id === 'shop-theme') {
        updated.darkThemeBought = true;
      } else if (item.id === 'shop-avatar') {
        updated.dragonAvatarBought = true;
        // Optionally auto equip it
        updated.avatar = item.image;
        updated.title = 'Chiến binh Rồng thiêng';
      } else if (item.id === 'shop-double-exp') {
        updated.doubleExpActive = true;
      }

      return updated;
    });

    alert(`Giao dịch thành công! Bạn vừa mua "${item.name}".`);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Header balance panel */}
      <div className="flex justify-between items-center bg-white p-5 rounded-2xl border border-slate-200/60 shadow-sm">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">Cửa hàng của bạn</h1>
          <p className="text-xs font-semibold text-slate-500 mt-0.5">Dùng vàng tích lũy từ nhiệm vụ để thăng hạng ngoại hình.</p>
        </div>
        <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-4 py-2 rounded-full shadow-sm">
          <Coins className="text-amber-500 fill-amber-500/20 animate-bounce-slow" size={20} />
          <span className="text-base font-extrabold text-slate-800">{profile.gold.toLocaleString()}</span>
        </div>
      </div>

      {/* Bento listing grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shopItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl border border-slate-200/60 shadow-sm overflow-hidden flex flex-col hover:shadow-md transition-all duration-300"
          >
            {/* Header image area */}
            <div className="h-40 relative flex items-center justify-center bg-slate-50 border-b border-slate-100 overflow-hidden">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shadow-inner">
                  {item.icon}
                </div>
              )}
            </div>

            {/* Bottom info area */}
            <div className="p-4 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-800 mb-1">{item.name}</h3>
                <p className="text-xs font-medium text-slate-500 leading-relaxed">{item.description}</p>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <div className="flex items-center gap-1 text-amber-600 font-bold text-sm">
                  <Coins size={16} />
                  <span>{item.price}</span>
                </div>

                <button
                  onClick={() => handlePurchase(item)}
                  className={`px-4 py-2 rounded-full font-bold text-xs transition-all flex items-center gap-1 cursor-pointer ${
                    item.bought
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'bg-purple-600 hover:bg-purple-700 text-white shadow-sm shadow-purple-600/10'
                  }`}
                >
                  {item.bought ? (
                    <>
                      <Check size={12} strokeWidth={3} />
                      <span>Sở hữu</span>
                    </>
                  ) : (
                    <span>Mua</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
