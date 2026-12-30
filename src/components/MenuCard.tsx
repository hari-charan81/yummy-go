// ============================================================
// MenuCard Component
// Reusable food product card with consistent aspect ratio,
// clear price in Indian Rupees (₹), sample star rating,
// unboxed metadata, and working Add to Cart feedback.
// ============================================================

import { Plus, Star } from 'lucide-react';
import { MenuItem } from '../data/menuData';
import { FoodVisual } from './FoodVisual';

interface MenuCardProps {
  item: MenuItem;
  quantityInCart: number;
  onAddToCart: (item: MenuItem) => void;
}

export function MenuCard({ item, quantityInCart, onAddToCart }: MenuCardProps) {
  return (
    <article className="yummy-card-shadow group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-transform duration-200 ease-out hover:-translate-y-1">
      {/* Food image area (4:3 uniform aspect ratio across all cards) */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-cream">
        <FoodVisual
          visual={item.visual}
          alt={item.name}
          className="h-full w-full"
          imgClassName={`${item.imgClass ?? ''} group-hover:scale-105`}
        />
      </div>

      {/* Card content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Quiet unboxed metadata line */}
        <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
          <span>
            {item.categoryLabel} · {item.dietary}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-amber-700">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span className="tabular-nums">{item.rating.toFixed(1)}</span>
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink">
          {item.name}
        </h3>

        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-muted">
          {item.description}
        </p>

        {/* Price and Add to Cart action aligned at card bottom */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
          <div>
            <span className="tabular-nums font-display text-xl font-extrabold text-ink">
              ₹{item.price}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(item)}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-orange-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-orange-700 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>{quantityInCart > 0 ? `Add (${quantityInCart})` : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
