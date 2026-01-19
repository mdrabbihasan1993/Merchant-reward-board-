
import { RewardItem, FAQ, PricingTier, Coupon } from './types';

export const REWARDS_CATALOG: RewardItem[] = [
  { id: 1, name: "Premium Delivery Bag", cost: 500, image: "🎒", category: "Accessories" },
  { id: 2, name: "Bluetooth Headphone", cost: 1200, image: "🎧", category: "Gadgets" },
  { id: 3, name: "Smart Watch Series 5", cost: 2500, image: "⌚", category: "Gadgets" },
  { id: 4, name: "Merchant T-Shirt", cost: 300, image: "👕", category: "Apparel" },
  { id: 5, name: "Thermal Label Printer", cost: 5000, image: "🖨️", category: "Office" },
  { id: 6, name: "500tk Cash Voucher", cost: 1000, image: "💵", category: "Voucher" }
];

export const FAQS: FAQ[] = [
  { question: "How long does it take to receive the delivery after redeeming a gadget?", answer: "Usually, we deliver reward items within 7-10 working days of the request." },
  { question: "Do I have to pay delivery charges for reward items?", answer: "No, delivery charges for reward items are completely free." },
  { question: "Will my accumulated points expire?", answer: "Yes, points are valid for 1 year from the date of earning. After that, they will expire." },
  { question: "Can I return the gift if I don't like it?", answer: "No, reward items cannot be returned. However, if you receive a damaged product, please inform us within 24 hours, and we will replace it." }
];

export const MAX_MONTHLY_SAVINGS = 1000;

export const PRICING_TIERS: PricingTier[] = [
  { min: 0, max: 99, discount: 0, label: "Basic" },
  { min: 100, max: 199, discount: 10, label: "Bronze (Save 10tk/parcel)" },
  { min: 200, max: 499, discount: 15, label: "Gold (Save 15tk/parcel)" },
  { min: 500, max: 699, discount: 20, label: "Diamond (Save 20tk/parcel)" },
  { min: 700, max: 9999, discount: 25, label: "Star (Save 25tk/parcel)" }
];

export const AVAILABLE_COUPONS: Coupon[] = [
  { code: 'WELCOME50', description: 'Get 50tk Flat Discount on next invoice', type: 'flat', minSpend: 0 },
  { code: 'FREESHIP', description: 'Free Shipping for 5 parcels', type: 'shipping', minSpend: 500 },
  { code: 'BONUS200', description: 'Get 200 Bonus Points', type: 'points', minSpend: 0 },
  { code: 'SUMMER10', description: '10% Discount on Delivery Charge', type: 'percent', minSpend: 1000 }
];
