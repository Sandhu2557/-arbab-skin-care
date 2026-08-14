import { useState } from 'react';
import { Product } from '@/lib/types';
import { db, formatPKR } from '@/lib/db';
import { X, Sparkles, CheckCircle, ArrowRight, RefreshCw, ShoppingBag } from 'lucide-react';

interface SkinQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddBundleToCart: (products: Product[]) => void;
}

export function SkinQuizModal({ isOpen, onClose, onAddBundleToCart }: SkinQuizModalProps) {
  const [step, setStep] = useState(1);
  const [concern, setConcern] = useState<string>('');
  const [middayFeel, setMiddayFeel] = useState<string>('');
  const [texturePref, setTexturePref] = useState<string>('');
  const [routineLength, setRoutineLength] = useState<string>('3-step');

  if (!isOpen) return null;

  const resetQuiz = () => {
    setStep(1);
    setConcern('');
    setMiddayFeel('');
    setTexturePref('');
    setRoutineLength('3-step');
  };

  const allProducts = db.getProducts();

  // Recommendation logic
  const getRecommendedProducts = (): Product[] => {
    if (routineLength === '2-step') {
      return allProducts.filter(p => p.id === 'soft-reset' || p.id === 'calm-oil');
    }
    // Default 3-step ritual recommendation
    const ritualSet = allProducts.find(p => p.id === 'ritual-set');
    if (ritualSet) return [ritualSet];
    return allProducts.slice(0, 3);
  };

  const recommended = getRecommendedProducts();
  const rawTotal = recommended.reduce((sum, p) => sum + p.price, 0);
  const discountedTotal = Math.round(rawTotal * 0.85); // 15% discount

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-[hsl(var(--accent)/.45)] backdrop-blur-md" onClick={onClose} />

      <div className="relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-6 shadow-2xl sm:p-8">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-[hsl(var(--border))] text-[hsl(var(--accent))] transition-colors hover:bg-[hsl(var(--muted))]"
        >
          <X size={18} />
        </button>

        {step <= 4 ? (
          <div>
            <div className="flex items-center justify-between border-b border-[hsl(var(--border))] pb-4">
              <div>
                <p className="eyebrow flex items-center gap-1.5">
                  <Sparkles size={12} className="text-[hsl(var(--primary))]" /> Skin Consultation Quiz
                </p>
                <h3 className="font-display text-2xl italic text-[hsl(var(--accent))]">
                  Step {step} of 4
                </h3>
              </div>
              <span className="font-mono text-xs text-[hsl(var(--muted-foreground))]">{step * 25}%</span>
            </div>

            {/* Step 1: Concern */}
            {step === 1 && (
              <div className="mt-6 space-y-4">
                <h4 className="font-display text-xl italic text-[hsl(var(--accent))]">
                  What is your primary skin concern?
                </h4>
                <div className="grid gap-3">
                  {[
                    { title: 'Dryness & Dehydration', desc: 'Skin feels tight, flaky, or lacks moisture' },
                    { title: 'Redness & Sensitivity', desc: 'Reacts easily to harsh weather or synthetic products' },
                    { title: 'Dullness & Uneven Glow', desc: 'Wants healthy radiance and barrier support' },
                    { title: 'Blemish-Prone & Oily', desc: 'Needs balanced oil control without stripping' }
                  ].map(opt => (
                    <button
                      key={opt.title}
                      onClick={() => {
                        setConcern(opt.title);
                        setStep(2);
                      }}
                      className={`flex flex-col items-start rounded-2xl border p-4 text-left transition-all hover:border-[hsl(var(--primary))] ${
                        concern === opt.title ? 'border-[hsl(var(--primary))] bg-[hsl(var(--accent)/.05)]' : 'border-[hsl(var(--border))]'
                      }`}
                    >
                      <span className="font-mono text-xs font-bold text-[hsl(var(--accent))]">{opt.title}</span>
                      <span className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">{opt.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Midday Feel */}
            {step === 2 && (
              <div className="mt-6 space-y-4">
                <h4 className="font-display text-xl italic text-[hsl(var(--accent))]">
                  How does your skin feel by 3 PM?
                </h4>
                <div className="grid gap-3">
                  {[
                    'Tight, uncomfortable, or dry',
                    'Irritated, warm, or slightly red',
                    'Shiny around T-zone, dry elsewhere',
                    'Calm and balanced'
                  ].map(opt => (
                    <button
                      key={opt}
                      onClick={() => {
                        setMiddayFeel(opt);
                        setStep(3);
                      }}
                      className="rounded-2xl border border-[hsl(var(--border))] p-4 text-left font-mono text-xs text-[hsl(var(--accent))] transition-all hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--accent)/.05)]"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Texture Preference */}
            {step === 3 && (
              <div className="mt-6 space-y-4">
                <h4 className="font-display text-xl italic text-[hsl(var(--accent))]">
                  What product texture feels best to you?
                </h4>
                <div className="grid gap-3">
                  {[
                    'Nourishing & silky facial oils',
                    'Breathable, weightless moisture creams',
                    'Gentle, non-foaming milk cleansers',
                    'A complete 3-step routine'
                  ].map(opt => (
                    <button
                      key={opt}
                      onClick={() => {
                        setTexturePref(opt);
                        setStep(4);
                      }}
                      className="rounded-2xl border border-[hsl(var(--border))] p-4 text-left font-mono text-xs text-[hsl(var(--accent))] transition-all hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--accent)/.05)]"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Routine Length */}
            {step === 4 && (
              <div className="mt-6 space-y-4">
                <h4 className="font-display text-xl italic text-[hsl(var(--accent))]">
                  How many steps do you prefer in your daily ritual?
                </h4>
                <div className="grid gap-3">
                  <button
                    onClick={() => {
                      setRoutineLength('2-step');
                      setStep(5);
                    }}
                    className="rounded-2xl border border-[hsl(var(--border))] p-4 text-left transition-all hover:border-[hsl(var(--primary))]"
                  >
                    <span className="font-mono text-xs font-bold text-[hsl(var(--accent))]">Essential 2-Step Routine</span>
                    <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Soft Reset Cleanser + Calm No. 01 Facial Oil</p>
                  </button>

                  <button
                    onClick={() => {
                      setRoutineLength('3-step');
                      setStep(5);
                    }}
                    className="rounded-2xl border border-[hsl(var(--primary))] bg-[hsl(var(--accent)/.05)] p-4 text-left transition-all"
                  >
                    <span className="font-mono text-xs font-bold text-[hsl(var(--accent))] flex items-center justify-between">
                      Full 3-Piece Ritual Set (Recommended)
                      <span className="rounded-full bg-[hsl(var(--primary))] px-2 py-0.5 font-mono text-[9px] text-white">Save 15%</span>
                    </span>
                    <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">Cleanse + Hydrate + Seal Barrier Glow</p>
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Results Screen */
          <div className="py-2 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-emerald-800">
              <CheckCircle size={28} />
            </div>

            <p className="eyebrow mt-4">Consultation Complete</p>
            <h3 className="font-display text-3xl italic text-[hsl(var(--accent))]">
              Your Customized Routine
            </h3>
            <p className="mt-1 text-xs text-[hsl(var(--muted-foreground))]">
              Formulated for {concern || 'Balanced Glow'} & {middayFeel || 'daily nourishment'}
            </p>

            {/* Recommended Bundle Card */}
            <div className="mt-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] p-5 text-left">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[.16em] text-[hsl(var(--accent))]">
                  Recommended Routine ({recommended.length} items)
                </span>
                <span className="rounded-full bg-emerald-700 px-2.5 py-0.5 font-mono text-[9px] text-white">
                  15% Bundle Discount Applied
                </span>
              </div>

              <div className="mt-4 divide-y divide-[hsl(var(--border))]">
                {recommended.map(prod => (
                  <div key={prod.id} className="flex items-center justify-between py-2 text-xs">
                    <div className="flex items-center gap-3">
                      <img src={prod.image} alt="" className={`h-10 w-10 rounded-lg object-cover ${prod.tint}`} />
                      <div>
                        <p className="font-display text-sm italic font-medium text-[hsl(var(--accent))]">{prod.name}</p>
                        <p className="font-mono text-[10px] text-[hsl(var(--muted-foreground))]">{prod.kind} · {prod.size}</p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-[hsl(var(--accent))]">{formatPKR(prod.price)}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[hsl(var(--border))] pt-3 font-mono text-xs">
                <span className="text-[hsl(var(--muted-foreground))] line-through">{formatPKR(rawTotal)}</span>
                <span className="font-bold text-lg text-[hsl(var(--primary))]">{formatPKR(discountedTotal)}</span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={resetQuiz}
                className="flex items-center justify-center gap-1.5 rounded-full border border-[hsl(var(--border))] py-3 font-mono text-[10px] uppercase tracking-[.15em] text-[hsl(var(--accent))]"
              >
                <RefreshCw size={13} /> Retake Quiz
              </button>
              <button
                onClick={() => {
                  onAddBundleToCart(recommended);
                  onClose();
                }}
                className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[hsl(var(--accent))] py-3 font-mono text-[10px] uppercase tracking-[.18em] text-[hsl(var(--background))] hover:bg-[hsl(var(--primary))]"
              >
                <ShoppingBag size={15} /> Add Routine to Bag · {formatPKR(discountedTotal)}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
