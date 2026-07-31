import React, { useState } from 'react';
import { X, Shield, Lock, Mail, User as UserIcon } from 'lucide-react';
import { Button } from './Button';
import { User } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const isAdmin = email.toLowerCase().includes('admin') || email.toLowerCase().includes('viktor');
    const user: User = {
      email,
      name: isSignUp ? name || 'Customer' : email.split('@')[0],
      isAdmin,
    };

    onLoginSuccess(user);
    onClose();
  };

  const handleQuickAdminLogin = () => {
    const adminUser: User = {
      email: 'viktor@fitnessjuicebar.com',
      name: 'Viktor Oddy',
      isAdmin: true,
    };
    onLoginSuccess(adminUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-white rounded-[32px] md:rounded-[40px] shadow-2xl w-full max-w-md p-8 md:p-10 relative overflow-hidden border border-slate-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-6 right-6 p-2 rounded-full text-slate-400 hover:text-[#051A24] hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <div className="text-center mb-8">
          <span className="font-serif text-3xl font-semibold text-[#051A24] block mb-2">
            {isSignUp ? 'Join Viktor\'s Studio' : 'Welcome Back'}
          </span>
          <p className="text-sm text-[#273C46]">
            {isSignUp
              ? 'Create your studio membership for daily organic elixirs'
              : 'Sign in to manage your elixir subscriptions'}
          </p>
        </div>

        {/* Quick Admin Demo Button */}
        <div className="mb-6">
          <button
            type="button"
            onClick={handleQuickAdminLogin}
            className="w-full py-2.5 px-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 rounded-full text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Shield className="w-4 h-4 text-emerald-600" />
            <span>Instant Demo: Sign in as Viktor (Admin)</span>
          </button>
        </div>

        <div className="relative my-6 flex items-center justify-center">
          <div className="border-t border-slate-200 w-full" />
          <span className="bg-white px-3 text-xs text-slate-400 uppercase font-mono absolute">
            Or
          </span>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-2xl bg-rose-50 text-rose-700 text-xs font-medium text-center">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-[#051A24] mb-1">
                Full Name
              </label>
              <div className="relative">
                <UserIcon className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
                <input
                  type="text"
                  placeholder="Viktor Oddy"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:border-[#051A24] focus:outline-none text-sm text-[#051A24] bg-slate-50/50"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#051A24] mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="email"
                placeholder="viktor@studio.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:border-[#051A24] focus:outline-none text-sm text-[#051A24] bg-slate-50/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#051A24] mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:border-[#051A24] focus:outline-none text-sm text-[#051A24] bg-slate-50/50"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" className="w-full mt-2 py-3.5">
            {isSignUp ? 'Create Studio Account' : 'Sign In'}
          </Button>
        </form>

        {/* Toggle Sign Up / Sign In */}
        <div className="text-center mt-6">
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError('');
            }}
            className="text-xs text-[#273C46] hover:text-[#051A24] font-medium"
          >
            {isSignUp
              ? 'Already have an account? Sign In'
              : 'Don\'t have an account? Register'}
          </button>
        </div>
      </div>
    </div>
  );
};
export default LoginModal;
