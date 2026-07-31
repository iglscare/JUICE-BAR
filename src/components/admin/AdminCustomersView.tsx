import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Customer } from '../../types';
import {
  Users,
  Search,
  CreditCard,
  Crown,
  DollarSign,
  Calendar,
  CheckCircle2,
  PauseCircle,
  XCircle,
  Eye,
  Mail,
  Phone,
  X
} from 'lucide-react';

interface AdminCustomersViewProps {
  customers: Customer[];
  onUpdateSubscriptionStatus: (customerId: string, status: 'Active' | 'Paused' | 'None') => void;
}

export const AdminCustomersView: React.FC<AdminCustomersViewProps> = ({
  customers,
  onUpdateSubscriptionStatus,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.tier.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Customer Profiles & VIP Subscriptions
            </h2>
            <span className="bg-sky-100 text-sky-900 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full">
              {customers.length} Members
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Manage recurring cold-pressed juice subscriptions, order histories, and membership tiers.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          <Crown className="w-5 h-5 text-amber-500" />
          <div className="text-xs">
            <span className="font-bold text-slate-900 block">VIP Recurring Revenue</span>
            <span className="text-emerald-600 font-mono font-bold">₹7,270.50 / Mo</span>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-[24px] p-4 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-slate-100">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search customers by name, email, or tier..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-full pl-10 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Customer Directory Table */}
      <div className="bg-white rounded-[28px] border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-100 text-slate-500 font-mono uppercase text-[10px]">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Tier Status</th>
              <th className="px-6 py-4">Total Spent</th>
              <th className="px-6 py-4">Orders</th>
              <th className="px-6 py-4">Subscription Plan</th>
              <th className="px-6 py-4">Sub Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredCustomers.map((cust) => (
              <tr key={cust.id} className="hover:bg-slate-50/80 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={cust.avatar}
                      alt={cust.name}
                      className="w-9 h-9 rounded-full object-cover border border-emerald-500"
                    />
                    <div>
                      <span className="font-bold text-slate-900 block">{cust.name}</span>
                      <span className="text-slate-400 text-[11px]">{cust.email}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      cust.tier === 'VIP Black'
                        ? 'bg-slate-900 text-white'
                        : cust.tier === 'Gold Member'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {cust.tier}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono font-bold text-slate-900">
                  ₹{cust.totalSpent.toFixed(2)}
                </td>
                <td className="px-6 py-4 font-mono font-bold text-slate-700">
                  {cust.totalOrders}
                </td>
                <td className="px-6 py-4 max-w-xs truncate text-slate-600 font-medium">
                  {cust.subscriptionPlan || 'No Active Subscription'}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      cust.subscriptionStatus === 'Active'
                        ? 'bg-emerald-100 text-emerald-800'
                        : cust.subscriptionStatus === 'Paused'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {cust.subscriptionStatus}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => setSelectedCustomer(cust)}
                    className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors inline-flex items-center gap-1 font-bold text-[11px] cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>View Profile</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* CUSTOMER PROFILE DRAWER */}
      <AnimatePresence>
        {selectedCustomer && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-[32px] p-6 sm:p-8 max-w-md w-full border border-slate-100 shadow-2xl space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedCustomer.avatar}
                    alt={selectedCustomer.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-slate-900">
                      {selectedCustomer.name}
                    </h3>
                    <span className="text-xs text-emerald-600 font-mono font-bold">
                      {selectedCustomer.tier}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedCustomer(null)}
                  className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">Total Spend</span>
                  <span className="font-mono text-[#051A24] font-bold">
                    ₹{selectedCustomer.totalSpent.toFixed(2)}
                  </span>
                </div>

                <div className="bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px] uppercase font-mono">Total Orders</span>
                  <span className="font-mono text-lg font-bold text-slate-900">
                    {selectedCustomer.totalOrders}
                  </span>
                </div>
              </div>

              {/* Details */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 text-xs space-y-2">
                <div className="flex items-center gap-2 text-slate-700">
                  <Mail className="w-4 h-4 text-slate-400" />
                  <span>{selectedCustomer.email}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Phone className="w-4 h-4 text-slate-400" />
                  <span>{selectedCustomer.phone || '+1 (415) 555-0192'}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Member Since: {selectedCustomer.joinDate}</span>
                </div>
              </div>

              {/* Subscription Controls */}
              <div className="pt-2 border-t border-slate-100">
                <h4 className="font-bold text-slate-900 text-xs mb-2">Subscription Controls</h4>
                <p className="text-xs text-slate-500 mb-3">
                  Current: <strong>{selectedCustomer.subscriptionPlan || 'None'}</strong>
                </p>

                <div className="flex gap-2 text-xs">
                  <button
                    onClick={() => {
                      onUpdateSubscriptionStatus(selectedCustomer.id, 'Active');
                      setSelectedCustomer({ ...selectedCustomer, subscriptionStatus: 'Active' });
                    }}
                    className="flex-1 py-2 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold"
                  >
                    Activate
                  </button>
                  <button
                    onClick={() => {
                      onUpdateSubscriptionStatus(selectedCustomer.id, 'Paused');
                      setSelectedCustomer({ ...selectedCustomer, subscriptionStatus: 'Paused' });
                    }}
                    className="flex-1 py-2 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-800 font-bold"
                  >
                    Pause
                  </button>
                  <button
                    onClick={() => {
                      onUpdateSubscriptionStatus(selectedCustomer.id, 'None');
                      setSelectedCustomer({ ...selectedCustomer, subscriptionStatus: 'None' });
                    }}
                    className="flex-1 py-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default AdminCustomersView;
