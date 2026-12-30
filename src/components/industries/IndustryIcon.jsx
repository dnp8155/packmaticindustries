import {
  Cpu,
  Factory,
  Gift,
  Leaf,
  Package,
  Pill,
  ShoppingBag,
  Sparkles,
  Truck,
  UtensilsCrossed,
} from 'lucide-react';

/** One mark per sector, so the selector, the strip and the stories read alike. */
const ICONS = {
  'food-beverage': UtensilsCrossed,
  'ecommerce-d2c': Truck,
  'agriculture-seeds': Leaf,
  fmcg: ShoppingBag,
  pharmaceuticals: Pill,
  'cosmetics-personal-care': Sparkles,
  electronics: Cpu,
  manufacturing: Factory,
  'retail-gifts': Gift,
  'industrial-supply': Package,
};

export default function IndustryIcon({ slug, className = 'h-4 w-4' }) {
  const Mark = ICONS[slug] || Package;
  return <Mark className={className} aria-hidden="true" />;
}