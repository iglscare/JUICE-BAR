import React, { useState } from 'react';
import { Settings, Store, CreditCard, Bell, Save, Check, Globe } from 'lucide-react';

export const AdminSettingsView: React.FC = () => {
  const [storeName, setStoreName] = useState('Fitness Juice Bar India');
  const [currency, setCurrency] = useState('INR (₹)');
  const [taxRate, setTaxRate] = useState('5.0');
  const [freeShippingMin, setFreeShippingMin] = useState('499.00');
  const [qrBaseUrl, setQrBaseUrl] = useState(() => {
    return localStorage.getItem('fjb_qr_base_url') || 'https://fitnessjuicebar.com';
  });
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsLowStockAlerts, setSmsLowStockAlerts] = useState(true);

  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('fjb_qr_base_url', qrBaseUrl.trim().replace(/\/+$/, ''));
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Store General Settings & Configurations
            </h2>
            <span className="bg-slate-100 text-slate-800 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
              GLOBAL CONFIG
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Configure store metadata, QR Base URL, tax calculations, shipping thresholds, and alert settings.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-6 py-3 rounded-full flex items-center gap-2 shadow-md transition-all cursor-pointer"
        >
          {savedToast ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span>{savedToast ? 'Settings Saved!' : 'Save Store Config'}</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-xs">
        {/* Store Profile */}
        <div className="lg:col-span-6 bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-4">
          <h3 className="font-serif text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Store className="w-4 h-4 text-emerald-600" />
            <span>Store Profile & QR Base URL</span>
          </h3>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
            <div>
              <span className="font-bold text-slate-900 block text-xs">Store Live Ordering Status</span>
              <span className="text-[11px] text-slate-500">Enable or pause customer online & QR table orders</span>
            </div>
            <button
              type="button"
              onClick={() => {
                const current = localStorage.getItem('fjb_is_store_open') !== 'false';
                localStorage.setItem('fjb_is_store_open', String(!current));
                window.dispatchEvent(new Event('storage'));
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                (localStorage.getItem('fjb_is_store_open') !== 'false')
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-rose-600 text-white shadow-sm animate-pulse'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>{(localStorage.getItem('fjb_is_store_open') !== 'false') ? 'OPEN' : 'CLOSED'}</span>
            </button>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1">Store Display Name</label>
            <input
              type="text"
              value={storeName}
              onChange={(e) => setStoreName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-900 font-bold focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1">Website Base URL (for QR Table System)</label>
            <input
              type="text"
              value={qrBaseUrl}
              onChange={(e) => setQrBaseUrl(e.target.value)}
              placeholder="https://fitnessjuicebar.com"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-900 font-bold font-mono focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 font-bold mb-1">Store Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-900 font-bold focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="INR (₹)">INR (₹)</option>
                <option value="USD ($)">USD ($)</option>
                <option value="EUR (€)">EUR (€)</option>
                <option value="GBP (£)">GBP (£)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 font-bold mb-1">Sales Tax (%)</label>
              <input
                type="number"
                step="0.1"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-900 font-bold focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-700 font-bold mb-1">Free Shipping Threshold (₹ INR)</label>
            <input
              type="number"
              value={freeShippingMin}
              onChange={(e) => setFreeShippingMin(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-slate-900 font-bold focus:outline-none focus:border-emerald-500 font-mono"
            />
          </div>
        </div>

        {/* Notifications */}
        <div className="lg:col-span-6 bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-4">
          <h3 className="font-serif text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-emerald-600" />
            <span>Automated Alerts & Integrations</span>
          </h3>

          <div className="space-y-3">
            <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
              <div>
                <span className="font-bold text-slate-900 block">Email Order Notifications</span>
                <span className="text-slate-500 text-[11px]">Send automated receipt emails to customers</span>
              </div>
              <input
                type="checkbox"
                checked={emailNotifications}
                onChange={(e) => setEmailNotifications(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 border border-slate-200 cursor-pointer">
              <div>
                <span className="font-bold text-slate-900 block">SMS Low-Stock Alerts</span>
                <span className="text-slate-500 text-[11px]">Alert kitchen manager when inventory drops below 10 bottles</span>
              </div>
              <input
                type="checkbox"
                checked={smsLowStockAlerts}
                onChange={(e) => setSmsLowStockAlerts(e.target.checked)}
                className="w-4 h-4 accent-emerald-600 rounded cursor-pointer"
              />
            </label>
          </div>
        </div>
      </form>
    </div>
  );
};
export default AdminSettingsView;
