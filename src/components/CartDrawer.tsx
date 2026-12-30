// ============================================================
// CartDrawer Component
// Interactive slide-over shopping cart with quantity steppers,
// remove buttons, demo offer codes, automatic total calculation,
// and a safe sample checkout flow (no real payment collected).
// ============================================================

import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { MenuItem, SPECIAL_OFFERS, SpecialOffer } from '../data/menuData';
import { FoodVisual } from './FoodVisual';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: CartEntry[];
  appliedOffer: SpecialOffer | null;
  onApplyOfferCode: (code: string) => { ok: boolean; message: string };
  onClearOffer: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

/** Calculates subtotal and demo discount for the cart */
export function calculateCartTotals(entries: CartEntry[], offer: SpecialOffer | null) {
  const subtotal = entries.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  let discount = 0;

  if (offer) {
    const categorySubtotal = entries
      .filter((entry) => entry.item.category === offer.targetCategory)
      .reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);

    if (offer.discountType === 'percent-category' && categorySubtotal > 0) {
      discount = Math.round((categorySubtotal * offer.discountValue) / 100);
    } else if (offer.discountType === 'flat-category' && categorySubtotal > 0) {
      discount = Math.min(offer.discountValue, categorySubtotal);
    }
  }

  return {
    subtotal,
    discount,
    total: Math.max(0, subtotal - discount),
  };
}

export function CartDrawer({
  isOpen,
  onClose,
  entries,
  appliedOffer,
  onApplyOfferCode,
  onClearOffer,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [orderPlaced, setOrderPlaced] = useState<{
    orderId: string;
    total: number;
    itemCount: number;
  } | null>(null);

  // Close drawer with Escape key for keyboard accessibility
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalItems = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const { subtotal, discount, total } = calculateCartTotals(entries, appliedOffer);

  const handlePromoSubmit = (event: FormEvent) => {
    event.preventDefault();
    const result = onApplyOfferCode(promoInput);
    setPromoFeedback(result);
    if (result.ok) {
      setPromoInput('');
    }
  };

  const handleDemoCheckout = () => {
    const randomNum = 1000 + Math.floor(Math.random() * 9000);
    setOrderPlaced({
      orderId: `YG-${randomNum}`,
      total,
      itemCount: totalItems,
    });
    onClearCart();
    setPromoFeedback(null);
  };

  const handleCloseAndResetOrder = () => {
    setOrderPlaced(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      {/* Dimmed backdrop */}
      <button
        type="button"
        aria-label="Close shopping cart"
        onClick={handleCloseAndResetOrder}
        className="absolute inset-0 bg-ink/45 backdrop-blur-[2px]"
      />

      {/* Slide-over panel */}
      <div className="animate-drawer-in relative flex h-full w-full max-w-md flex-col bg-canvas shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">Your Cart</h2>
            <p className="tabular-nums text-xs text-ink-muted">
              {totalItems} {totalItems === 1 ? 'item' : 'items'} · Demonstration cart
            </p>
          </div>
          <button
            type="button"
            onClick={handleCloseAndResetOrder}
            aria-label="Close cart"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-white text-ink transition-colors hover:bg-cream"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {orderPlaced ? (
            <div className="animate-pop-in flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-700">
                <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-ink">Demo Order Confirmed!</h3>
              <p className="mt-2 max-w-xs text-sm text-ink-muted">
                Thank you for trying YummyGo at our exhibition. No real payment was collected and no
                personal data was saved.
              </p>
              <div className="mt-6 w-full rounded-2xl border border-line bg-cream p-4 text-left text-sm">
                <div className="flex justify-between py-1">
                  <span className="text-ink-muted">Demo Order ID</span>
                  <span className="tabular-nums font-semibold text-ink">#{orderPlaced.orderId}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-ink-muted">Total Items</span>
                  <span className="tabular-nums font-semibold text-ink">{orderPlaced.itemCount}</span>
                </div>
                <div className="flex justify-between border-t border-line pt-2 mt-1">
                  <span className="font-semibold text-ink">Sample Total</span>
                  <span className="tabular-nums font-bold text-orange-700">
                    ₹{orderPlaced.total}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCloseAndResetOrder}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
              >
                Continue Exploring
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cream text-orange-600">
                <ShoppingBag className="h-8 w-8" aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold text-ink">Your cart is empty!</h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink-muted">
                Looks like you haven’t picked any yummy dishes yet. Explore the menu and add your
                favourites.
              </p>
              <a
                href="#menu"
                onClick={onClose}
                className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-orange-600 px-6 text-sm font-semibold text-white transition-colors hover:bg-orange-700"
              >
                Browse Food Menu
              </a>
            </div>
          ) : (
            <div className="space-y-4">
              {entries.map(({ item, quantity }) => (
                <div
                  key={item.id}
                  className="flex gap-3.5 rounded-2xl border border-line bg-white p-3"
                >
                  <FoodVisual
                    visual={item.visual}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl"
                    imgClassName={item.imgClass}
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-ink">{item.name}</h3>
                        <p className="tabular-nums text-xs text-ink-muted">
                          ₹{item.price} each · {item.categoryLabel}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.name} from cart`}
                        className="rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 rounded-full border border-line bg-cream p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-orange-100 hover:text-orange-700"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums min-w-6 text-center text-xs font-bold text-ink">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink transition-colors hover:bg-orange-100 hover:text-orange-700"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-bold text-ink">
                        ₹{item.price * quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Demo offer code box */}
              <div className="rounded-2xl border border-line bg-cream p-4">
                <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-ink">
                  <Tag className="h-3.5 w-3.5 text-orange-600" aria-hidden="true" />
                  <span>Try a Demo Offer Code</span>
                </div>
                <form onSubmit={handlePromoSubmit} className="flex gap-2">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(event) => setPromoInput(event.target.value)}
                    placeholder="e.g. PIZZA20"
                    className="h-9 min-w-0 flex-1 rounded-xl border border-line bg-white px-3 text-xs font-medium text-ink placeholder:text-ink-muted/70 focus:border-orange-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-9 shrink-0 rounded-xl bg-ink px-3.5 text-xs font-semibold text-white transition-colors hover:bg-orange-700"
                  >
                    Apply
                  </button>
                </form>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {SPECIAL_OFFERS.filter((o) => o.discountType !== 'bogo-note').map((offer) => (
                    <button
                      key={offer.id}
                      type="button"
                      onClick={() => {
                        const result = onApplyOfferCode(offer.code);
                        setPromoFeedback(result);
                      }}
                      className="rounded-md border border-orange-200 bg-white px-2 py-1 text-[11px] font-semibold text-orange-700 transition-colors hover:bg-orange-100"
                    >
                      {offer.code}
                    </button>
                  ))}
                </div>
                {appliedOffer && (
                  <div className="mt-2.5 flex items-center justify-between text-xs text-green-800">
                    <span className="font-medium">Applied: {appliedOffer.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onClearOffer();
                        setPromoFeedback(null);
                      }}
                      className="underline hover:text-red-700"
                    >
                      Remove
                    </button>
                  </div>
                )}
                {promoFeedback && (
                  <p
                    className={`mt-2 text-xs font-medium ${
                      promoFeedback.ok ? 'text-green-700' : 'text-red-700'
                    }`}
                  >
                    {promoFeedback.message}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer totals & demo checkout button */}
        {!orderPlaced && entries.length > 0 && (
          <div className="border-t border-line bg-white px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-ink-muted">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-ink">₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-700">
                  <span>Demo Discount ({appliedOffer?.code})</span>
                  <span className="tabular-nums font-semibold">−₹{discount}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-line pt-2.5 text-base font-bold text-ink">
                <span>Total Amount</span>
                <span className="tabular-nums text-orange-700">₹{total}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleDemoCheckout}
              className="mt-4 flex h-12 w-full items-center justify-center rounded-full bg-gradient-to-r from-orange-600 to-red-600 text-sm font-bold text-white shadow-sm transition-transform hover:brightness-105 active:scale-[0.99]"
            >
              Place Demo Order · ₹{total}
            </button>
            <p className="mt-2 text-center text-[11px] text-ink-muted">
              Sample checkout only. No real payment information is collected.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
