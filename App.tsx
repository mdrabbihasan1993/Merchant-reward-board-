
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  Box, 
  Gift, 
  ShoppingBag, 
  TrendingDown, 
  User, 
  LogOut,
  Ticket,
  CheckCircle,
  AlertCircle,
  Truck,
  History,
  Copy,
  Info,
  HelpCircle,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  ArrowLeft,
  Star,
  Award,
  Zap,
  FileText
} from 'lucide-react';
import { 
  REWARDS_CATALOG, 
  FAQS, 
  MAX_MONTHLY_SAVINGS, 
  PRICING_TIERS, 
  AVAILABLE_COUPONS 
} from './constants';
import { 
  Merchant, 
  RedeemedItem, 
  CouponHistoryItem, 
  RewardItem, 
  PricingTier 
} from './types';

interface SidebarItemProps {
  icon: React.ElementType;
  label: string;
  id: string;
  activeId: string;
  onClick: (id: any) => void;
}

const SidebarItem = ({ icon: Icon, label, id, activeId, onClick }: SidebarItemProps) => {
  const isActive = activeId === id;
  return (
    <button 
      onClick={() => onClick(id)}
      className={`w-full flex items-center space-x-3 px-6 py-4 text-left ${
        isActive 
        ? 'bg-slate-100 text-[#1a3762] font-bold' 
        : 'text-slate-600'
      }`}
    >
      <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
      <span>{label}</span>
    </button>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'coupons' | 'rewards'>('dashboard');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  
  const [merchant, setMerchant] = useState<Merchant>({
    name: "Fashion House BD",
    points: 1250,
    monthlyParcels: 345,
    monthlySavings: 450
  });

  const [redeemedItems, setRedeemedItems] = useState<RedeemedItem[]>([]);
  const [couponCode, setCouponCode] = useState('');
  const [couponMessage, setCouponMessage] = useState({ type: '', text: '' });
  const [couponHistory, setCouponHistory] = useState<CouponHistoryItem[]>([
    { id: 1, code: 'START100', description: '100tk Signup Bonus', date: '2023-10-01', status: 'Applied' },
    { id: 2, code: 'EID2023', description: 'Eid Special Discount', date: '2023-04-15', status: 'Expired' }
  ]);

  const getNextTier = (totalCount: number): PricingTier | undefined => {
    return PRICING_TIERS.find(t => t.min > totalCount);
  };

  const getCurrentTier = (totalCount: number): PricingTier => {
    const tiers = [...PRICING_TIERS].reverse();
    return tiers.find(t => totalCount >= t.min) || PRICING_TIERS[0];
  };

  const handleTabChange = (id: 'dashboard' | 'coupons' | 'rewards') => {
    setActiveTab(id);
    setCouponMessage({ type: '', text: '' });
    setIsMobileMenuOpen(false);
    setShowHistory(false);
  };

  const handleCopyCode = (code: string) => {
    setCouponCode(code);
    setCouponMessage({ type: 'info', text: `Code ${code} ready to apply!` });
  };

  const handleApplyCoupon = () => {
    if (!couponCode) return;
    const validCoupon = AVAILABLE_COUPONS.find(c => c.code === couponCode);
    if (validCoupon) {
      if (couponHistory.some(h => h.code === couponCode)) {
        setCouponMessage({ type: 'error', text: 'Coupon already used.' });
        return;
      }
      setCouponMessage({ type: 'success', text: `${validCoupon.description} applied!` });
      setCouponHistory([{
        id: Date.now(),
        code: validCoupon.code,
        description: validCoupon.description,
        date: new Date().toISOString().split('T')[0],
        status: 'Active'
      }, ...couponHistory]);
      setCouponCode('');
    } else {
      setCouponMessage({ type: 'error', text: 'Invalid Promo Code' });
    }
  };

  const handleRedeem = (item: RewardItem) => {
    if (merchant.points >= item.cost) {
      if (window.confirm(`Redeem ${item.name} for ${item.cost} points?`)) {
        setMerchant(prev => ({ ...prev, points: prev.points - item.cost }));
        setRedeemedItems([{
          ...item,
          redeemId: Date.now(),
          date: new Date().toLocaleDateString('en-GB')
        }, ...redeemedItems]);
      }
    } else {
      alert("Insufficient points.");
    }
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const calculateVisualProgress = (parcels: number) => {
    const maxVal = 700;
    return Math.min((parcels / maxVal) * 100, 100);
  };

  const visualProgress = calculateVisualProgress(merchant.monthlyParcels);
  const currentTier = getCurrentTier(merchant.monthlyParcels);
  const nextTier = getNextTier(merchant.monthlyParcels);

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans text-slate-900 overflow-hidden">
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/40 z-40 md:hidden transition-opacity" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transform transition-transform duration-300 md:relative md:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex justify-end p-4 md:hidden">
          <button onClick={() => setIsMobileMenuOpen(false)} className="text-slate-400"><X size={24} /></button>
        </div>
        
        <nav className="flex-1 py-4">
          <SidebarItem icon={LayoutDashboard} label="Rewardboard" id="dashboard" activeId={activeTab} onClick={handleTabChange} />
          <SidebarItem icon={Ticket} label="Coupons" id="coupons" activeId={activeTab} onClick={handleTabChange} />
          <SidebarItem icon={ShoppingBag} label="Rewards Store" id="rewards" activeId={activeTab} onClick={handleTabChange} />
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-6 flex-shrink-0">
          <div className="flex items-center">
            <button onClick={() => setIsMobileMenuOpen(true)} className="mr-4 md:hidden text-slate-500"><Menu size={24} /></button>
            <h1 className="text-lg font-bold text-[#1a3762]">
              {activeTab === 'dashboard' ? 'Rewardboard' : activeTab === 'coupons' ? 'Coupon Manager' : 'Rewards Store'}
            </h1>
          </div>
          <div className="flex items-center">
            <div className="flex items-center bg-[#ff751f]/10 px-3 py-1.5 rounded-lg border border-[#ff751f]/20">
              <Gift size={16} className="text-[#ff751f] mr-2" />
              <span className="font-bold text-[#ff751f] text-sm">{merchant.points.toLocaleString()} PTS</span>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <div className="max-w-6xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Monthly Parcels', val: merchant.monthlyParcels, icon: Truck, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { label: 'Monthly Savings', val: `৳${merchant.monthlySavings}`, icon: TrendingDown, color: 'text-green-600', bg: 'bg-green-50' },
                  { label: 'Points Earned', val: merchant.points, icon: Award, color: 'text-orange-500', bg: 'bg-orange-50' }
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase mb-1">{stat.label}</p>
                      <h3 className={`text-2xl font-bold ${stat.color}`}>{stat.val}</h3>
                    </div>
                    <div className={`p-3 ${stat.bg} ${stat.color} rounded-lg`}>
                      <stat.icon size={24} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-[#1a3762] rounded-2xl p-8 pt-10 text-white shadow-xl relative overflow-hidden">
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
                    <div>
                      <h2 className="text-2xl font-black mb-1 flex items-center gap-2 tracking-tight">
                        {currentTier.label.split(' ')[0]} MERCHANT <Star className="text-orange-400 fill-orange-400" size={24} />
                      </h2>
                      <p className="text-blue-100/70 text-sm font-medium">
                        {nextTier 
                          ? `Send ${nextTier.min - merchant.monthlyParcels} more parcels to reach the next tier!` 
                          : "Legendary status reached!"}
                      </p>
                    </div>
                    <div className="bg-white/10 px-6 py-3 rounded-xl border border-white/20 backdrop-blur-sm">
                      <p className="text-[10px] font-bold text-blue-300 uppercase tracking-widest mb-1 text-center">Benefit</p>
                      <p className="text-2xl font-black text-center">৳{currentTier.discount}<span className="text-sm font-medium opacity-60 ml-1">OFF</span></p>
                    </div>
                  </div>

                  <div className="relative mb-10 px-2">
                    <div className="h-3 flex rounded-full bg-slate-900/50 overflow-visible relative">
                      <div 
                        style={{ width: `${visualProgress}%` }} 
                        className="bg-gradient-to-r from-orange-600 to-orange-400 transition-all duration-1000 relative rounded-full shadow-[0_0_15px_rgba(234,88,12,0.5)]"
                      >
                         <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-4 border-orange-500 shadow-xl"></div>
                      </div>
                    </div>
                  </div>
                    
                  <div className="grid grid-cols-5 text-center gap-1">
                    {PRICING_TIERS.map((t, idx) => {
                      const isReached = merchant.monthlyParcels >= t.min;
                      const nextT = PRICING_TIERS[idx + 1];
                      
                      let targetDisplay = "";
                      if (nextT) {
                        targetDisplay = `${merchant.monthlyParcels}/${nextT.min}`;
                      } else {
                        targetDisplay = `${merchant.monthlyParcels}+`;
                      }

                      return (
                        <div key={idx} className={`space-y-1 transition-all duration-500 ${isReached ? 'opacity-100' : 'opacity-40'}`}>
                          <p className="font-black text-[12px] uppercase tracking-tighter text-white">
                            {t.label.split(' ')[0]}
                          </p>
                          <p className="text-[11px] font-bold text-blue-300 mb-2">
                            {t.discount}tk off
                          </p>
                          <div className={`py-1 px-2 rounded-lg bg-slate-900/60 inline-block border-2 ${isReached ? 'border-orange-500/40 shadow-[0_0_10px_rgba(234,88,12,0.2)]' : 'border-slate-800'}`}>
                            <p className="text-[11px] font-black font-mono tracking-tighter text-white">
                              {targetDisplay}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                  <div className="flex items-center gap-2 mb-4 text-[#1a3762]">
                    <Info size={18} />
                    <h4 className="font-bold text-sm uppercase tracking-wider">Policy Highlights</h4>
                  </div>
                  <ul className="space-y-3">
                    {[
                      'Calculated on a 30-day rolling window.',
                      'Discounts apply to next invoice automatically.',
                      'Reward points expire after 12 months.'
                    ].map((text, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                        <CheckCircle size={16} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        {text}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm">
                   <div className="flex items-center gap-2 mb-4 text-orange-600">
                    <Zap size={18} />
                    <h4 className="font-bold text-sm uppercase tracking-wider">Referral Bonus</h4>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Boost your points balance! Get <span className="font-bold text-orange-600 underline">500 Bonus Points</span> for every new merchant you refer who ships 50+ items in their first month.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'coupons' && (
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold text-[#1a3762] mb-4">Apply Coupon</h3>
                  <div className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="ENTER PROMO CODE" 
                      value={couponCode} 
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg font-mono text-base font-bold outline-none focus:border-[#1a3762]"
                    />
                    <button onClick={handleApplyCoupon} className="px-8 py-3 bg-[#1a3762] text-white rounded-lg font-bold hover:bg-[#122847] transition-colors">Apply</button>
                  </div>
                  {couponMessage.text && (
                    <div className={`mt-4 p-3 rounded-lg text-sm font-medium ${
                      couponMessage.type === 'success' ? 'bg-green-50 text-green-700' : 
                      couponMessage.type === 'info' ? 'bg-blue-50 text-blue-700' : 'bg-red-50 text-red-700'
                    }`}>
                      {couponMessage.text}
                    </div>
                  )}
                </div>

                <div className="space-y-4">
                  <h4 className="text-md font-bold text-slate-800 flex items-center gap-2">
                    <Zap size={18} className="text-orange-500" /> Available Coupons
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {AVAILABLE_COUPONS.map((c, i) => (
                      <div 
                        key={i} 
                        className="bg-white p-5 rounded-xl border-2 border-dashed border-slate-200 cursor-pointer hover:border-[#1a3762] transition-colors group"
                        onClick={() => handleCopyCode(c.code)}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="bg-slate-50 px-2 py-1 rounded text-[#1a3762] font-mono font-bold group-hover:bg-[#1a3762] group-hover:text-white transition-colors">{c.code}</span>
                          <Copy size={16} className="text-slate-300 group-hover:text-[#1a3762]" />
                        </div>
                        <p className="text-sm font-medium text-slate-700">{c.description}</p>
                        <p className="text-[10px] text-slate-400 mt-2 uppercase font-bold">Min. Parcels: {c.minSpend || 0}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8">
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center gap-2">
                    <FileText size={18} className="text-slate-600" />
                    <h4 className="font-bold text-sm text-slate-600 uppercase tracking-tight">Terms & Conditions</h4>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-3">
                      {[
                        "Coupons are valid for one-time use only.",
                        "Cannot be combined with other active promo codes.",
                        "Minimum shipment criteria must be met to apply.",
                        "Cash redemption is strictly prohibited.",
                        "SwiftShip reserves the right to cancel suspicious codes.",
                        "Expiration dates apply to all promotional codes."
                      ].map((term, i) => (
                        <li key={i} className="flex items-start gap-3 text-xs text-slate-500 leading-relaxed">
                          <div className="w-1 h-1 rounded-full bg-slate-300 mt-1.5 flex-shrink-0"></div>
                          {term}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="bg-slate-50 p-4 border-b border-slate-200 flex items-center gap-2">
                    <History size={18} className="text-slate-600" />
                    <h4 className="font-bold text-sm text-slate-600 uppercase tracking-tight">Usage History</h4>
                  </div>
                  <div className="divide-y divide-slate-100 max-h-[300px] overflow-y-auto">
                    {couponHistory.map(h => (
                      <div key={h.id} className="p-4 flex justify-between items-center text-sm">
                        <div className="min-w-0">
                          <p className="font-bold text-[#1a3762] truncate">{h.code}</p>
                          <p className="text-[10px] text-slate-400 truncate">{h.description}</p>
                        </div>
                        <div className="text-right flex-shrink-0 ml-4">
                          <p className="text-[10px] text-slate-400">{h.date}</p>
                          <p className={`text-[9px] font-bold uppercase ${h.status === 'Active' ? 'text-green-600' : 'text-slate-400'}`}>{h.status}</p>
                        </div>
                      </div>
                    ))}
                    {couponHistory.length === 0 && (
                      <div className="p-6 text-center text-slate-400 text-xs italic">No history found</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'rewards' && (
            <div className="max-w-6xl mx-auto space-y-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="bg-[#1a3762] p-2 rounded-lg">
                    <ShoppingBag className="text-white" size={24} />
                  </div>
                  <h2 className="text-2xl font-bold text-[#1a3762]">Rewards Store</h2>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <div className="flex-1 sm:flex-none flex items-center bg-orange-50 px-4 py-2 rounded-lg border border-orange-100">
                    <div className="text-orange-600 mr-3">
                      <Gift size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-orange-400 uppercase leading-none mb-1">Available to spend</p>
                      <p className="text-lg font-black text-orange-600 leading-none">{merchant.points.toLocaleString()} <span className="text-xs font-bold">PTS</span></p>
                    </div>
                  </div>

                  <button 
                    onClick={() => setShowHistory(!showHistory)} 
                    className={`px-5 py-2.5 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-sm ${
                      showHistory 
                      ? 'bg-slate-100 text-slate-600 border border-slate-200' 
                      : 'bg-[#1a3762] text-white border border-[#1a3762] hover:bg-[#122847]'
                    }`}
                  >
                    {showHistory ? <ArrowLeft size={18} /> : <History size={18} />}
                    {showHistory ? 'Back to Store' : 'History'}
                  </button>
                </div>
              </div>

              {showHistory ? (
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                  <div className="bg-slate-50 p-4 border-b border-slate-200">
                    <h3 className="font-bold text-slate-600 text-sm uppercase tracking-wider flex items-center gap-2">
                      <History size={16} /> Redemption Timeline
                    </h3>
                  </div>
                  <div className="divide-y divide-slate-100">
                    {redeemedItems.map((item, idx) => (
                      <div key={idx} className="p-6 flex items-center justify-between hover:bg-slate-50 transition-colors">
                        <div className="flex items-center gap-6">
                          <span className="text-4xl bg-white p-3 rounded-xl border border-slate-100 shadow-sm">{item.image}</span>
                          <div>
                            <p className="font-bold text-slate-800">{item.name}</p>
                            <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
                              <CheckCircle size={12} className="text-green-500" /> Redeemed on {item.date}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-black text-red-500 text-lg">-{item.cost} PTS</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Status: Processing</p>
                        </div>
                      </div>
                    ))}
                    {redeemedItems.length === 0 && (
                      <div className="p-20 text-center">
                        <ShoppingBag size={48} className="mx-auto text-slate-200 mb-4" />
                        <p className="text-slate-400 text-sm italic font-medium">Your redemption history is empty</p>
                        <button onClick={() => setShowHistory(false)} className="mt-4 text-[#1a3762] text-sm font-bold hover:underline">Start Shopping</button>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {REWARDS_CATALOG.map(item => (
                    <div key={item.id} className="bg-white p-5 rounded-xl border border-slate-200 hover:border-[#1a3762] transition-colors group">
                      <div className="bg-slate-50 h-32 flex items-center justify-center text-5xl rounded-lg mb-4 group-hover:scale-105 transition-transform">{item.image}</div>
                      <h4 className="font-bold text-sm text-slate-800 mb-1">{item.name}</h4>
                      <p className="text-[#ff751f] font-bold text-xs mb-4 flex items-center gap-1">
                         <Zap size={12} fill="currentColor" /> {item.cost.toLocaleString()} Points
                      </p>
                      <button 
                        onClick={() => handleRedeem(item)}
                        disabled={merchant.points < item.cost}
                        className={`w-full py-2.5 rounded-lg text-sm font-bold transition-all ${
                          merchant.points >= item.cost 
                          ? 'bg-[#1a3762] text-white hover:shadow-lg active:scale-[0.98]' 
                          : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                        }`}
                      >
                        {merchant.points >= item.cost ? 'Redeem Now' : 'Need More Points'}
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {!showHistory && (
                <div className="mt-12 space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <HelpCircle size={20} className="text-slate-400" />
                    <h3 className="font-bold text-slate-800">Frequently Asked Questions</h3>
                  </div>
                  <div className="space-y-2">
                    {FAQS.map((faq, i) => (
                      <div key={i} className="bg-white border border-slate-200 rounded-lg overflow-hidden text-sm">
                        <button onClick={() => toggleFaq(i)} className="w-full p-4 flex justify-between items-center text-left font-bold hover:bg-slate-50">
                          {faq.question}
                          <ChevronDown className={`text-slate-400 transition-transform duration-300 ${openFaqIndex === i ? 'rotate-180' : ''}`} size={18} />
                        </button>
                        {openFaqIndex === i && (
                          <div className="p-4 pt-0 text-slate-500 border-t border-slate-50 leading-relaxed animate-in fade-in slide-in-from-top-1">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
