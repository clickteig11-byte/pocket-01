import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, CheckCircle2 } from 'lucide-react';
import { ColorwayTheme } from '../data/pocketData';

export interface PocketCartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  qty: number;
  image: string;
}

interface CartDrawerProps {
  theme: ColorwayTheme;
  open: boolean;
  items: PocketCartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  theme,
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setConfirmed(false);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Pre-Order Cart"
      className="fixed inset-0 z-50 bg-[#111827]/50 backdrop-blur-sm flex justify-end"
      onClick={onClose}
    >
      <div
        className="te-drawer-in w-full max-w-md h-full border-l-2 border-[#111827] flex flex-col justify-between p-6 overflow-y-auto transition-colors duration-300"
        style={{
          backgroundColor: theme.canvasBg,
          color: theme.ink,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <div
            className="flex items-center justify-between gap-4 pb-4 border-b-2 border-[#111827] transition-colors duration-300"
          >
            <div className="inline-flex items-center gap-2.5">
              <h2
                className="font-fredoka font-bold text-2xl transition-colors duration-300"
                style={{ color: theme.headline }}
              >
                PRE-ORDER BAG
              </h2>
              <span
                className="w-2.5 h-2.5 rounded-sm border border-[#111827]"
                style={{ backgroundColor: theme.badgeBg }}
                aria-hidden="true"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setConfirmed(false);
                onClose();
              }}
              aria-label="Close bag"
              className="w-9 h-9 rounded-xl border-2 border-[#111827] flex items-center justify-center transition-all duration-150 active:translate-y-[2px]"
              style={{
                color: theme.ink,
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 2px 0 #111827',
              }}
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {confirmed ? (
            <div
              className="mt-8 p-6 rounded-2xl border-2 border-[#111827] text-center transition-colors duration-300"
              style={{
                backgroundColor: theme.surfaceBg,
                boxShadow: '0 5px 0 #111827',
              }}
            >
              <CheckCircle2 className="w-11 h-11 mx-auto" style={{ color: theme.primary }} />
              <h3 className="mt-3 font-fredoka font-bold text-2xl" style={{ color: theme.ink }}>
                RESERVATION LOCKED!
              </h3>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: theme.inkMuted }}>
                Order #PKT-01-3348 is confirmed for Batch 02 assembly with complimentary starter ZINK sheets.
              </p>
              <button
                type="button"
                onClick={() => {
                  setConfirmed(false);
                  onClose();
                }}
                className="mt-5 w-full tactile-btn font-bold text-xs py-3.5 rounded-xl"
              >
                KEEP EXPLORING
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="mt-12 text-center py-8">
              <p className="font-fredoka font-bold text-xl" style={{ color: theme.ink }}>
                Your bag is empty.
              </p>
              <p className="mt-2 text-xs" style={{ color: theme.inkMuted }}>
                Pick a colorway shell and ZINK sticky paper pack to start your pre-order.
              </p>
            </div>
          ) : (
            <ul className="mt-5 space-y-3">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border-2 border-[#111827] p-4 flex items-center gap-4 transition-colors duration-300"
                  style={{
                    backgroundColor: theme.surfaceBg,
                    boxShadow: '0 4px 0 #111827',
                  }}
                >
                  <div
                    className="w-16 h-16 rounded-xl drafting-grid border-2 border-[#111827] p-1 flex items-center justify-center shrink-0"
                  >
                    <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-xs truncate" style={{ color: theme.ink }}>
                      {item.name}
                    </div>
                    <div className="text-[11px] truncate" style={{ color: theme.inkMuted }}>
                      {item.subtitle}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div
                        className="inline-flex items-center gap-1.5 border-2 border-[#111827] rounded-lg px-2 py-0.5"
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold tabular-nums">{item.qty}</span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase ${item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span
                        className="text-xs font-bold tabular-nums"
                        style={{ color: theme.primary }}
                      >
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="opacity-50 hover:opacity-100 transition-opacity duration-150"
                    style={{ color: theme.ink }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {!confirmed && items.length > 0 && (
          <div
            className="pt-5 mt-6 border-t-2 space-y-4 transition-colors duration-300"
            style={{ borderColor: '#111827' }}
          >
            <div className="flex items-center justify-between text-sm font-bold" style={{ color: theme.ink }}>
              <span>TOTAL</span>
              <span className="text-lg tabular-nums" style={{ color: theme.primary }}>
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                setConfirmed(true);
                onClear();
              }}
              className="w-full tactile-btn font-bold text-sm py-4 rounded-xl inline-flex items-center justify-center gap-2"
            >
              {theme.id === 'chalk' && (
                <span
                  className="w-2.5 h-2.5 rounded-sm border border-[#111827] shrink-0"
                  style={{ backgroundColor: theme.badgeBg }}
                  aria-hidden="true"
                />
              )}
              <span>COMPLETE PRE-ORDER →</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
