import React, { useState } from 'react';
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
  Terminal
} from 'lucide-react';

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
            Role-based access control (RBAC), security audit logs, and Supabase database connection telemetry.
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
            Supabase Security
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
                      <span
                        className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full ${
                          log.badgeColor || 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {log.action}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-0.5">{log.details}</p>
                  </div>
                </div>

                <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {log.timestamp}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 2: STAFF & ROLES */}
      {activeSubTab === 'staff' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-serif text-lg font-bold text-slate-900">
              Authorized Studio Operators & Roles
            </h3>

            <button
              onClick={() => {
                const newStaff: StaffMember = {
                  id: `staff-${Date.now()}`,
                  name: 'Chloe Bennett',
                  email: 'chloe@fitnessjuicebar.com',
                  role: 'Support Specialist',
                  status: 'Active',
                  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                  lastActive: 'Just now',
                };
                onAddStaffMember(newStaff);
              }}
              className="bg-slate-900 hover:bg-black text-white text-xs font-bold px-4 py-2 rounded-full flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Staff Operator</span>
            </button>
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

      {/* SUBTAB 3: SUPABASE SECURITY TELEMETRY */}
      {activeSubTab === 'supabase' && (
        <div className="bg-white rounded-[28px] p-6 border border-slate-100 shadow-[0_4px_25px_rgba(0,0,0,0.03)] space-y-6">
          <h3 className="font-serif text-lg font-bold text-slate-900">
            Supabase Auth & Row Level Security (RLS) Status
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
              <div className="flex items-center gap-2 text-emerald-800 font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Supabase Row Level Security (RLS) Active</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed">
                All catalog, order, and user profile tables strictly enforce policy constraints ensuring non-admin users cannot write to store inventories.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2 text-slate-900 font-bold">
                <Database className="w-4 h-4 text-slate-600" />
                <span>JWT Token Verification</span>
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
