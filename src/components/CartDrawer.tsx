import React, { useState } from 'react';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Tag,
  Check,
  QrCode,
  Smartphone,
  Banknote,
  CreditCard,
  Utensils,
  Clock,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';
import { Button } from './Button';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

type CheckoutStep = 'cart' | 'checkout' | 'success';

interface PromoCode {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
}

const VALID_PROMO_CODES: Record<string, PromoCode> = {
  SUMMER20: { code: 'SUMMER20', type: 'percentage', value: 20 },
  VIPFITNESS: { code: 'VIPFITNESS', type: 'fixed', value: 5.00 },
  JUICE10: { code: 'JUICE10', type: 'percentage', value: 10 },
  CLEANSE15: { code: 'CLEANSE15', type: 'percentage', value: 15 },
};

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  // Step state
  const [step, setStep] = useState<CheckoutStep>('cart');

  // Checkout Options state
  const [selectedTable, setSelectedTable] = useState('Table #04 (Indoor Dining)');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'cash' | 'card'>('upi');
  const [selectedUpiApp, setSelectedUpiApp] = useState<'gpay' | 'phonepe' | 'paytm' | 'bhim'>('gpay');

  // Promo Code state
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Order Result state
  const [completedOrderDetails, setCompletedOrderDetails] = useState<{
    orderId: string;
    table: string;
    payment: string;
    total: number;
  } | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const freeShippingThreshold = 50;
  const shippingFee = subtotal >= freeShippingThreshold ? 0 : 4.99;

  // Calculate Promo Discount
  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.type === 'percentage') {
      discountAmount = (subtotal * appliedPromo.value) / 100;
    } else {
      discountAmount = appliedPromo.value;
    }
  }

  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee);
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const cleanCode = promoInput.trim().toUpperCase();

    if (!cleanCode) {
      setPromoError('Please enter a promo code');
      return;
    }

    if (VALID_PROMO_CODES[cleanCode]) {
      const found = VALID_PROMO_CODES[cleanCode];
      setAppliedPromo(found);
      setPromoSuccess(
        `Applied ${found.code}! (${
          found.type === 'percentage' ? `${found.value}% OFF` : `$${found.value} OFF`
        })`
      );
    } else {
      setPromoError('Invalid promo code. Try SUMMER20 or VIPFITNESS');
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoInput('');
    setPromoSuccess('');
    setPromoError('');
  };

  const handleCompleteOrder = () => {
    const generatedId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const paymentLabel =
      paymentMethod === 'upi'
        ? `UPI (${selectedUpiApp.toUpperCase()})`
        : paymentMethod === 'cash'
        ? 'Cash at Table/Counter'
        : 'Credit Card / Apple Pay';

    setCompletedOrderDetails({
      orderId: generatedId,
      table: selectedTable,
      payment: paymentLabel,
      total: finalTotal,
    });

    setStep('success');

    // Trigger Confetti
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
    });

    onClearCart();
  };

  const handleCloseDrawer = () => {
    setStep('cart');
    setAppliedPromo(null);
    setPromoInput('');
    setPromoError('');
    setPromoSuccess('');
    setCompletedOrderDetails(null);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Dark Overlay */}
      <div
        onClick={handleCloseDrawer}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity animate-fade-in"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between border-l border-slate-100 relative">
          
          {/* STEP 1: CART REVIEW STEP */}
          {step === 'cart' && (
            <>
              {/* Header */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-[#051A24]" />
                  <h2 className="font-serif text-xl font-semibold text-[#051A24]">
                    Your Studio Cart ({cartItems.reduce((s, i) => s + i.quantity, 0)})
                  </h2>
                </div>

                <button
                  onClick={handleCloseDrawer}
                  aria-label="Close cart"
                  className="p-2 rounded-full text-slate-400 hover:text-[#051A24] hover:bg-slate-100 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Bar */}
              {cartItems.length > 0 && (
                <div className="bg-slate-50 p-4 border-b border-slate-100">
                  <div className="flex justify-between text-xs font-semibold text-[#051A24] mb-1.5">
                    <span>
                      {subtotal >= freeShippingThreshold
                        ? '🎉 You unlocked Free Express Delivery!'
                        : `Add ₹${(freeShippingThreshold - subtotal).toFixed(
                            2
                          )} more for Free Delivery`}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${progressToFreeShipping}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Cart List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 py-16">
                    <ShoppingBag className="w-16 h-16 mb-3 stroke-[1.5] text-slate-300" />
                    <p className="text-base font-semibold text-[#051A24] mb-1">
                      Your cart is empty
                    </p>
                    <p className="text-xs text-slate-500 max-w-xs">
                      Scan a QR code or explore our cold-pressed juices and adaptogen elixirs!
                    </p>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex gap-4 p-4 rounded-2xl bg-slate-50/70 border border-slate-100 hover:bg-slate-100/60 transition-colors"
                    >
                      <img
                        src={item.product.imageUrl || item.product.image}
                        alt={item.product.name}
                        onError={(e) => {
                          e.currentTarget.src = '/cold_press_elixir.png';
                        }}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 border border-slate-200/60"
                      />

                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="font-semibold text-sm text-[#051A24] truncate">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            aria-label="Remove item"
                            className="text-slate-400 hover:text-rose-600 transition-colors p-1"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-slate-500 mt-0.5 font-mono">
                          ₹{item.product.price.toFixed(2)} each
                        </p>

                        <div className="flex justify-between items-center mt-3">
                          <div className="flex items-center gap-2 bg-white rounded-full border border-slate-200 px-2 py-0.5 shadow-xs">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              aria-label="Decrease quantity"
                              className="p-1 text-slate-600 hover:text-[#051A24]"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-bold text-[#051A24] w-4 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              aria-label="Increase quantity"
                              className="p-1 text-slate-600 hover:text-[#051A24]"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="font-bold text-sm font-mono text-[#051A24]">
                            ₹{(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Order Footer */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-white border-t border-slate-100 shadow-xl space-y-4">
                  <div className="space-y-2 text-xs text-[#273C46]">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span className="font-mono font-semibold text-[#051A24]">
                        ₹{subtotal.toFixed(2)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>Delivery Fee</span>
                      <span className="font-mono font-semibold text-[#051A24]">
                        {shippingFee === 0 ? 'FREE' : `₹${shippingFee.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-[#051A24] pt-2 border-t border-slate-100">
                      <span>Total</span>
                      <span className="font-mono text-base font-bold text-emerald-600">
                        ₹{finalTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    onClick={() => setStep('checkout')}
                    className="w-full py-3.5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </>
          )}

          {/* STEP 2: PROMO CODE & PAYMENT SELECTION STEP */}
          {step === 'checkout' && (
            <div className="flex flex-col h-full justify-between animate-fade-in">
              {/* Checkout Top Navigation Header */}
              <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white">
                <button
                  onClick={() => setStep('cart')}
                  className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-black transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Cart</span>
                </button>

                <h2 className="font-serif text-lg font-bold text-[#051A24]">
                  Table Checkout & Payment
                </h2>

                <button
                  onClick={handleCloseDrawer}
                  className="p-1.5 rounded-full text-slate-400 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Checkout Form Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                
                {/* 1. TABLE / LOCATION SELECTOR */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                    <Utensils className="w-4 h-4 text-emerald-600" />
                    <span>Select Table / Collection Spot</span>
                  </label>

                  <select
                    value={selectedTable}
                    onChange={(e) => setSelectedTable(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-slate-900 focus:outline-none focus:border-emerald-500 shadow-xs"
                  >
                    <option value="Table #04 (Indoor Dining)">Table #04 (Indoor Dining)</option>
                    <option value="Table #01 (Indoor Dining)">Table #01 (Indoor Dining)</option>
                    <option value="VIP Booth #2 (VIP Lounge)">VIP Booth #2 (VIP Lounge)</option>
                    <option value="Bar Counter #1 (Juice Bar)">Bar Counter #1 (Juice Bar)</option>
                    <option value="Patio Garden #3 (Outdoor)">Patio Garden #3 (Outdoor)</option>
                    <option value="Counter Express Pickup">Counter Express Pickup</option>
                  </select>
                </div>

                {/* 2. PROMO CODE INPUT SECTION */}
                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/80 space-y-3">
                  <label className="block text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <Tag className="w-4 h-4 text-emerald-600" />
                    <span>Apply Promo / Coupon Code</span>
                  </label>

                  {appliedPromo ? (
                    <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-emerald-200 text-xs shadow-xs">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <div>
                          <span className="font-mono font-bold text-slate-900 block">{appliedPromo.code}</span>
                          <span className="text-[11px] text-emerald-600">
                            {appliedPromo.type === 'percentage'
                              ? `${appliedPromo.value}% Discount Applied`
                              : `$${appliedPromo.value.toFixed(2)} OFF`}
                          </span>
                        </div>
                      </div>

                      <button
                        onClick={handleRemovePromo}
                        className="text-xs text-rose-600 hover:underline font-semibold"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Try code: SUMMER20 or VIPFITNESS"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-mono font-bold text-slate-900 uppercase focus:outline-none focus:border-emerald-500"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="bg-slate-900 hover:bg-black text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  )}

                  {promoError && (
                    <p className="text-[11px] font-semibold text-rose-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {promoError}
                    </p>
                  )}

                  {promoSuccess && (
                    <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5" />
                      {promoSuccess}
                    </p>
                  )}
                </div>

                {/* 3. PAYMENT METHOD OPTIONS */}
                <div className="space-y-3">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
                    Select Payment Method
                  </label>

                  <div className="grid grid-cols-3 gap-2">
                    {/* Option A: UPI */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('upi')}
                      className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer ${
                        paymentMethod === 'upi'
                          ? 'border-emerald-500 bg-emerald-50/70 text-emerald-900 font-bold shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Smartphone className="w-5 h-5 text-emerald-600" />
                      <span className="text-xs font-bold">UPI / QR Pay</span>
                    </button>

                    {/* Option B: Cash */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('cash')}
                      className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer ${
                        paymentMethod === 'cash'
                          ? 'border-emerald-500 bg-emerald-50/70 text-emerald-900 font-bold shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Banknote className="w-5 h-5 text-amber-600" />
                      <span className="text-xs font-bold">Pay Cash</span>
                    </button>

                    {/* Option C: Card */}
                    <button
                      type="button"
                      onClick={() => setPaymentMethod('card')}
                      className={`p-3 rounded-2xl border flex flex-col items-center justify-center gap-1.5 text-center transition-all cursor-pointer ${
                        paymentMethod === 'card'
                          ? 'border-emerald-500 bg-emerald-50/70 text-emerald-900 font-bold shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <CreditCard className="w-5 h-5 text-sky-600" />
                      <span className="text-xs font-bold">Card / Apple Pay</span>
                    </button>
                  </div>

                  {/* PAYMENT METHOD DETAILS CONTAINER */}
                  {paymentMethod === 'upi' && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 animate-fade-in text-xs">
                      <span className="font-bold text-slate-900 block">Select UPI Payment App:</span>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { id: 'gpay', name: 'GPay', color: 'bg-blue-100 text-blue-800' },
                          { id: 'phonepe', name: 'PhonePe', color: 'bg-purple-100 text-purple-800' },
                          { id: 'paytm', name: 'Paytm', color: 'bg-sky-100 text-sky-800' },
                          { id: 'bhim', name: 'BHIM UPI', color: 'bg-amber-100 text-amber-800' },
                        ].map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => setSelectedUpiApp(app.id as any)}
                            className={`p-2 rounded-xl text-[11px] font-bold text-center border transition-all cursor-pointer ${
                              selectedUpiApp === app.id
                                ? `${app.color} border-current shadow-xs`
                                : 'bg-white border-slate-200 text-slate-700'
                            }`}
                          >
                            {app.name}
                          </button>
                        ))}
                      </div>

                      {/* Simulated QR Code Box */}
                      <div className="p-4 rounded-xl bg-white border border-slate-200 text-center space-y-2">
                        <div className="w-32 h-32 mx-auto bg-slate-900 rounded-xl p-2.5 flex items-center justify-center text-white">
                          <QrCode className="w-full h-full text-white" />
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 block">
                          Scan with any UPI App • VPA: <strong>fitnessjuicebar@okaxis</strong>
                        </span>
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'cash' && (
                    <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 text-xs text-amber-900 space-y-1.5 animate-fade-in">
                      <span className="font-bold flex items-center gap-1.5">
                        <Banknote className="w-4 h-4 text-amber-600" />
                        Pay Cash to Waiter or at Juice Bar Counter
                      </span>
                      <p className="text-[11px] text-slate-600 leading-relaxed">
                        Your order will be queued immediately in our kitchen. Please hand cash to our staff when your drinks are brought to <strong>{selectedTable}</strong>.
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 text-xs animate-fade-in">
                      <div>
                        <label className="block text-slate-700 font-bold mb-1">Card Number</label>
                        <input
                          type="text"
                          placeholder="4242 •••• •••• 4242"
                          defaultValue="4242 •••• •••• 4242"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-mono font-bold"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="MM/YY"
                          defaultValue="12/28"
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-mono text-center"
                        />
                        <input
                          type="text"
                          placeholder="CVC"
                          defaultValue="888"
                          className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-mono text-center"
                        />
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* Order Summary & Final Submit Footer */}
              <div className="p-6 bg-white border-t border-slate-100 shadow-xl space-y-3">
                <div className="space-y-1.5 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-mono text-slate-900">₹{subtotal.toFixed(2)}</span>
                  </div>

                  {appliedPromo && (
                    <div className="flex justify-between text-emerald-600 font-bold">
                      <span>Promo ({appliedPromo.code})</span>
                      <span className="font-mono">-₹{discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Delivery / Table Fee</span>
                    <span className="font-mono text-slate-900">
                      {shippingFee === 0 ? 'FREE' : `₹${shippingFee.toFixed(2)}`}
                    </span>
                  </div>

                  <div className="flex justify-between text-base font-bold text-[#051A24] pt-2 border-t border-slate-100">
                    <span>Payable Total</span>
                    <span className="font-mono text-lg font-bold text-emerald-600">
                      ₹{finalTotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button
                  variant="primary"
                  onClick={handleCompleteOrder}
                  className="w-full py-3.5 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider bg-emerald-600 hover:bg-emerald-700 text-white shadow-md cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Authorize & Place Order</span>
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: ORDER CONFIRMED & KITCHEN LIVE TRACKER STEP */}
          {step === 'success' && completedOrderDetails && (
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between items-center text-center animate-fade-in overflow-y-auto space-y-6">
              
              <div className="w-full flex flex-col items-center space-y-4 pt-2">
                {/* Animated Success Checkmark */}
                <div className="relative">
                  <div className="absolute -inset-2 rounded-full bg-emerald-400/20 animate-ping opacity-75" />
                  <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border-2 border-white relative z-10">
                    <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
                  </div>
                </div>

                {/* Status Header */}
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-[11px] font-bold px-3 py-1 rounded-full border border-emerald-200/80 uppercase tracking-wider shadow-2xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    LIVE KITCHEN TICKET CONFIRMED
                  </span>

                  <h3 className="font-sans text-3xl font-extrabold text-[#051A24] tracking-tight">
                    Order {completedOrderDetails.orderId}
                  </h3>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-slate-100/80 px-3.5 py-1.5 rounded-full border border-slate-200/60">
                    <Utensils className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Assigned to: <strong className="text-slate-900 font-bold">{completedOrderDetails.table}</strong></span>
                  </div>
                </div>

                {/* Real-time 3-Step Kitchen Pipeline Tracker */}
                <div className="w-full bg-slate-50/80 p-4 rounded-2xl border border-slate-200/70 space-y-2 text-left shadow-xs">
                  <div className="flex justify-between items-center text-[11px] font-bold text-slate-700">
                    <span className="flex items-center gap-1 text-emerald-600">
                      <Check className="w-3.5 h-3.5 stroke-[3]" /> Received
                    </span>
                    <span className="flex items-center gap-1 text-amber-600 font-semibold">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" /> In Kitchen Prep (6m left)
                    </span>
                    <span className="text-slate-400 font-medium">Ready</span>
                  </div>

                  {/* Visual Progress Bar */}
                  <div className="w-full bg-slate-200/80 h-2 rounded-full overflow-hidden relative">
                    <div className="bg-emerald-500 h-full w-2/3 rounded-full animate-pulse" />
                  </div>
                </div>

                {/* High-Contrast Order Summary Receipt Card */}
                <div className="w-full bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm text-left text-xs space-y-3">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500 font-medium">Payment Method</span>
                    <span className="font-bold text-slate-900 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200/60 text-xs">
                      {completedOrderDetails.payment}
                    </span>
                  </div>

                  <div className="flex justify-between items-center border-b border-slate-100 pb-2.5">
                    <span className="text-slate-500 font-medium">Estimated Prep Time</span>
                    <span className="font-bold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/60 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" /> ~6 Minutes
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-1">
                    <span className="text-slate-700 font-bold">Total Amount Paid</span>
                    <span className="text-lg font-extrabold text-emerald-600">
                      ₹{completedOrderDetails.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed max-w-xs pt-1">
                  Your organic cold-pressed elixirs are being freshly bottled right now in our San Francisco kitchen lab.
                </p>
              </div>

              {/* Primary Action Button */}
              <div className="w-full pt-2">
                <Button
                  variant="primary"
                  onClick={handleCloseDrawer}
                  className="w-full py-3.5 text-xs font-bold uppercase tracking-wider bg-[#051A24] hover:bg-black text-white rounded-full shadow-md transition-all active:scale-98 cursor-pointer"
                >
                  Return to Fitness Juice Bar Studio
                </Button>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
export default CartDrawer;
