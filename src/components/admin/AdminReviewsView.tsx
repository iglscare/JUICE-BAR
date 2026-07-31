import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CustomerReview } from '../../types';
import { Star, CheckCircle2, AlertTriangle, Sparkles, MessageSquare, Trash2, Eye } from 'lucide-react';

interface AdminReviewsViewProps {
  reviews: CustomerReview[];
  onToggleFeatured: (reviewId: string) => void;
  onUpdateStatus: (reviewId: string, status: 'Approved' | 'Pending' | 'Flagged') => void;
  onDeleteReview: (reviewId: string) => void;
}

export const AdminReviewsView: React.FC<AdminReviewsViewProps> = ({
  reviews,
  onToggleFeatured,
  onUpdateStatus,
  onDeleteReview,
}) => {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredReviews = reviews.filter((r) =>
    filterStatus === 'all' ? true : r.status === filterStatus
  );

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Customer Reviews & QR Feedback Moderation
            </h2>
            <span className="bg-purple-100 text-purple-900 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              ⭐ 4.9 AVERAGE RATING
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Moderate QR table reviews, flag inappropriate content, and feature top reviews on the public website.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-full border border-slate-200 text-xs font-bold">
          {['all', 'Approved', 'Pending', 'Flagged'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                filterStatus === st ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-500'
              }`}
            >
              {st === 'all' ? 'All Reviews' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Reviews Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredReviews.map((rev) => (
          <motion.div
            key={rev.id}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-[24px] p-5 border border-slate-100 shadow-sm flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full object-cover border border-emerald-500"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{rev.author}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">
                      {rev.tableNumber || 'Table #04'} • {rev.date}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-amber-500 font-bold text-xs">
                  {'★'.repeat(rev.rating)}
                </div>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => onToggleFeatured(rev.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                  rev.isFeatured
                    ? 'bg-purple-100 text-purple-900 border border-purple-200'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-purple-600" />
                <span>{rev.isFeatured ? 'Featured on Homepage' : 'Feature Review'}</span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    onUpdateStatus(
                      rev.id,
                      rev.status === 'Approved' ? 'Pending' : 'Approved'
                    )
                  }
                  className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase cursor-pointer ${
                    rev.status === 'Approved'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {rev.status}
                </button>

                <button
                  onClick={() => onDeleteReview(rev.id)}
                  className="p-1.5 rounded-full text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
export default AdminReviewsView;
