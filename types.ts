
export interface RewardItem {
  id: number;
  name: string;
  cost: number;
  image: string;
  category: string;
}

export interface RedeemedItem extends RewardItem {
  redeemId: number;
  date: string;
}

export interface Coupon {
  code: string;
  description: string;
  type: 'flat' | 'shipping' | 'points' | 'percent';
  minSpend: number;
}

export interface CouponHistoryItem {
  id: number;
  code: string;
  description: string;
  date: string;
  status: 'Applied' | 'Expired' | 'Active';
}

export interface Merchant {
  name: string;
  points: number;
  monthlyParcels: number;
  monthlySavings: number;
}

export interface PricingTier {
  min: number;
  max: number;
  discount: number;
  label: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
