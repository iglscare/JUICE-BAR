import React, { useState, useEffect } from 'react';
import { StaffMember, AuditLog } from '../../types';
import {
  ShieldCheck,
  UserCheck,
  Lock,
  Database,
  CheckCircle2,
  Clock,
  Plus,
  Key,
  ShieldAlert,
  Terminal,
  FolderPlus,
  UploadCloud,
  Check,
  Loader2,
  Copy,
  Download,
  Code,
  RefreshCw,
} from 'lucide-react';
import { getSupabaseConfig, getSupabaseClient, ensureStorageBucketExists, DEFAULT_BUCKET_NAME } from '../../lib/supabase';
import { SUPABASE_SQL_SCHEMA } from '../../lib/supabaseSchema';
import { fetchProductsFromSupabase, fetchOrdersFromSupabase } from '../../lib/supabaseDataService';

interface AdminStaffSecurityViewProps {
  staffMembers: StaffMember[];
  auditLogs: AuditLog[];
  onAddStaffMember: (staff: StaffMember) => void;
}

export const AdminStaffSecurityView: React.FC<AdminStaffSecurityViewProps> = ({
  staffMembers,
  auditLogs,
  onAddStaffMember,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'audit' | 'staff' | 'supabase'>('audit');
  
  // Supabase bucket status state
  const [bucketStatus, setBucketStatus] = useState<{
    tested: boolean;
    loading: boolean;
    bucketName: string;
    exists: boolean;
    message: string;
  }>({
    tested: false,
    loading: false,
    bucketName: DEFAULT_BUCKET_NAME,
    exists: false,
    message: ''
  });

  const config = getSupabaseConfig();

  const [copiedSchema, setCopiedSchema] = useState(false);
  const [liveTestData, setLiveTestData] = useState<{
    tested: boolean;
    loading: boolean;
    productCount: number;
    orderCount: number;
    isSupabase: boolean;
    message: string;
  }>({
    tested: false,
    loading: false,
    productCount: 0,
    orderCount: 0,
    isSupabase: false,
    message: '',
  });

  const handleCopySchema = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopiedSchema(true);
    setTimeout(() => setCopiedSchema(false), 2500);
  };

  const handleDownloadSchema = () => {
    const blob = new Blob([SUPABASE_SQL_SCHEMA], { type: 'text/sql' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'supabase_schema.sql';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleTestLiveDataFetch = async () => {
    setLiveTestData((prev) => ({ ...prev, loading: true }));
    const prodRes = await fetchProductsFromSupabase();
    const ordRes = await fetchOrdersFromSupabase();

    setLiveTestData({
      tested: true,
      loading: false,
      productCount: prodRes.data.length,
      orderCount: ordRes.data.length,
      isSupabase: prodRes.isSupabase || ordRes.isSupabase,
      message: prodRes.message,
    });
  };

  const handleTestStorageBucket = async () => {
    setBucketStatus(prev => ({ ...prev, loading: true }));
    const client = getSupabaseClient();
    const bucket = config.bucketName || DEFAULT_BUCKET_NAME;

    if (!client) {
      setBucketStatus({
        tested: true,
        loading: false,
        bucketName: bucket,
        exists: false,
        message: 'Supabase credentials not configured yet. Product uploads will use local preview mode.'
      });
      return;
    }

    try {
      const exists = await ensureStorageBucketExists(client, bucket);
      setBucketStatus({
        tested: true,
        loading: false,
        bucketName: bucket,
        exists,
        message: exists
          ? `Storage bucket '${bucket}' verified and ready for live uploads!`
          : `Bucket '${bucket}' check complete. Automatic creation will trigger on upload.`
      });
    } catch (err: any) {
      setBucketStatus({
        tested: true,
        loading: false,
        bucketName: bucket,
        exists: false,
        message: `Bucket status check warning: ${err.message || 'Connection error'}`
      });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-[28px] p-6 shadow-[0_4px_25px_rgba(0,0,0,0.04)] border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Staff Roles & Supabase Auth Security
            </h2>
            <span className="bg-emerald-100 text-emerald-800 text-xs font-mono font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> RLS PROTECTED
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Role-based access control (RBAC), security audit logs, and Supabase storage bucket status.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('audit')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'audit' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Audit Trail
          </button>
          <button
            onClick={() => setActiveSubTab('staff')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'staff' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Staff Team
          </button>
          <button
            onClick={() => setActiveSubTab('supabase')}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === 'supabase' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            Supabase Storage & Security
          </button>
        </div>
      </div>

      {/* SUBTAB 1: AUDIT TRAIL LOGS */}
      {activeSubTab === 'audit' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Live Operations Security Audit Trail
            </h3>
            <span className="text-xs font-mono text-slate-400">Recorded automatically via Supabase audit triggers</span>
          </div>

          <div className="space-y-3">
            {auditLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between hover:bg-slate-100/80 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={log.userAvatar}
                    alt={log.user}
                    className="w-9 h-9 rounded-full object-cover border border-emerald-500"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs text-slate-900">{log.user}</span>
                      <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-md font-mono">
                        {log.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{log.action}</p>
                  </div>
                </div>

                <div className="text-right font-mono text-[11px] text-slate-400">
                  <div>{log.timestamp}</div>
                  <div className="text-[10px] text-slate-500">{log.ipAddress}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: STAFF TEAM */}
      {activeSubTab === 'staff' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Active Store Administrators & Kitchen Staff
            </h3>
            <span className="text-xs font-mono text-emerald-700 font-bold bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
              {staffMembers.length} Active Staff Accounts
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {staffMembers.map((staff) => (
              <div
                key={staff.id}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={staff.avatar}
                    alt={staff.name}
                    className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-slate-900">{staff.name}</h4>
                    <span className="text-xs text-slate-500 block">{staff.email}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs">
                  <span className="font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                    {staff.role}
                  </span>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Last active: {staff.lastActive}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: SUPABASE SECURITY TELEMETRY & STORAGE */}
      {activeSubTab === 'supabase' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-serif text-lg font-bold text-slate-900 flex items-center gap-2">
                <Database className="w-5 h-5 text-emerald-600" />
                <span>Supabase Live Data & Storage Control</span>
              </h3>
              <p className="text-xs text-slate-500">
                Verify Row Level Security policies, fetch real database items, and export table SQL schema.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleTestLiveDataFetch}
                disabled={liveTestData.loading}
                className="bg-slate-900 hover:bg-black text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
              >
                {liveTestData.loading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
                ) : (
                  <RefreshCw className="w-4 h-4 text-emerald-400" />
                )}
                <span>Test Live Fetch</span>
              </button>

              <button
                onClick={handleTestStorageBucket}
                disabled={bucketStatus.loading}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-full flex items-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-50"
              >
                {bucketStatus.loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <FolderPlus className="w-4 h-4" />
                )}
                <span>Verify Bucket</span>
              </button>
            </div>
          </div>

          {/* Live Query Test Status */}
          {liveTestData.tested && (
            <div
              className={`p-4 rounded-2xl border text-xs flex items-center justify-between ${
                liveTestData.isSupabase
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <strong className="font-bold block">
                    {liveTestData.isSupabase ? 'Live Supabase Connection Active' : 'Offline / Local Fallback Active'}
                  </strong>
                  <span>{liveTestData.message}</span>
                </div>
              </div>
              <div className="text-right font-mono font-bold text-xs">
                <div>Products: {liveTestData.productCount}</div>
                <div>Orders: {liveTestData.orderCount}</div>
              </div>
            </div>
          )}

          {bucketStatus.tested && (
            <div
              className={`p-4 rounded-2xl border text-xs flex items-center gap-3 ${
                bucketStatus.exists
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <strong className="font-bold block">Bucket Target: {bucketStatus.bucketName}</strong>
                <span>{bucketStatus.message}</span>
              </div>
            </div>
          )}

          {/* SQL Schema Generator Card */}
          <div className="bg-slate-950 text-slate-200 rounded-2xl p-5 space-y-3 font-mono text-xs shadow-inner border border-slate-800">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <Code className="w-4 h-4" />
                <span>Supabase DDL & Seed Migration Script</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopySchema}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-[11px] cursor-pointer"
                >
                  {copiedSchema ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSchema ? 'Copied SQL!' : 'Copy SQL'}</span>
                </button>
                <button
                  onClick={handleDownloadSchema}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all text-[11px] font-bold cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download .sql</span>
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
              Use this migration script to generate 10 clean tables (<code className="text-emerald-400">products</code>, <code className="text-emerald-400">orders</code>, <code className="text-emerald-400">qr_tables</code>, <code className="text-emerald-400">coupons</code>, <code className="text-emerald-400">customer_reviews</code>, <code className="text-emerald-400">customers</code>, <code className="text-emerald-400">staff_members</code>) with RLS policies in your Supabase SQL Editor.
            </p>
            <div className="bg-black/60 rounded-xl p-3.5 max-h-36 overflow-y-auto text-[10px] text-slate-300 border border-slate-800 font-mono scrollbar-thin">
              <pre>{SUPABASE_SQL_SCHEMA}</pre>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Supabase Storage Bucket</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Bucket <code className="bg-emerald-100 text-emerald-900 px-1 py-0.5 rounded font-mono">juice-products</code> stores uploaded high-resolution product photographs and assets.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <ShieldCheck className="w-4 h-4 text-slate-600" />
                <span>Row Level Security (RLS)</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Storage bucket policies enforce public read access while restricting write privileges strictly to store admins.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Database className="w-4 h-4 text-slate-600" />
                <span>JWT Token Security</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                Tokens automatically refreshed every 60 minutes with cryptographic session signing.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdminStaffSecurityView;
