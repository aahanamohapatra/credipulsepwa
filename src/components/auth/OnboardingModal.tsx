import React, { useState } from 'react';
import { UserRole, UserProfile } from '../../types';
import { Shield, Sparkles, Building2, Briefcase, ArrowRight, CheckCircle2, Lock, Smartphone, Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { initialWorkerProfile } from '../../data/mockWorkerData';

interface OnboardingAuthModalProps {
  isOpen: boolean;
  onComplete: (role: UserRole, user: UserProfile) => void;
  onClose?: () => void;
}

export const OnboardingAuthModal: React.FC<OnboardingAuthModalProps> = ({
  isOpen,
  onComplete,
}) => {
  const [step, setStep] = useState<'select_role' | 'auth_form'>('select_role');
  const [selectedRole, setSelectedRole] = useState<UserRole>('worker');
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [organizationOrGig, setOrganizationOrGig] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleRolePick = (role: UserRole) => {
    setSelectedRole(role);
    setStep('auth_form');
  };

  const handleQuickDemoLogin = (role: UserRole) => {
    setIsLoading(true);
    setTimeout(() => {
      if (role === 'worker') {
        onComplete('worker', initialWorkerProfile);
      } else {
        const lenderProfile: UserProfile = {
          id: 'usr_lender_8841',
          name: 'Sarah Chen, CFA',
          email: 'sarah.chen@apexmicro.capital',
          phone: '+1 (555) 902-8831',
          role: 'lender',
          avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
          organization: 'Apex Micro-Capital & Underwriting Partners',
          location: 'San Francisco, CA',
          memberSince: 'January 2023',
          verifiedBadge: true,
        };
        onComplete('lender', lenderProfile);
      }
      setIsLoading(false);
    }, 600);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      const profile: UserProfile = {
        id: `usr_${Date.now().toString().slice(-6)}`,
        name: fullName.trim() || (selectedRole === 'worker' ? 'Devon Vance' : 'Sarah Chen, CFA'),
        email: phoneOrEmail.includes('@') ? phoneOrEmail : `${fullName.toLowerCase().replace(/\s+/g, '') || 'user'}@domain.io`,
        phone: phoneOrEmail.includes('@') ? '+1 (555) 234-5678' : phoneOrEmail || '+1 (555) 438-9210',
        role: selectedRole,
        avatar: selectedRole === 'worker'
          ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
          : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
        gigTitle: selectedRole === 'worker' ? (organizationOrGig || 'Rideshare & Delivery Pro') : undefined,
        organization: selectedRole === 'lender' ? (organizationOrGig || 'Apex Micro-Capital Risk Desk') : undefined,
        location: 'Austin, TX',
        memberSince: 'August 2026',
        verifiedBadge: true,
      };
      onComplete(selectedRole, profile);
      setIsLoading(false);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95 duration-200">
        
        {/* Glow accent */}
        <div className="absolute -top-24 -left-24 w-60 h-60 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="relative p-6 sm:p-8 pb-4 text-center border-b border-slate-800/80">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/20 border border-indigo-500/30 mb-3 shadow-glow-indigo">
            <Shield className="w-7 h-7 text-emerald-400" />
          </div>
          <div className="flex items-center justify-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Credi<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">Pulse</span>
            </h2>
            <Badge variant="emerald" size="sm" dot>v2.4 PWA</Badge>
          </div>
          <p className="text-sm text-slate-400 mt-1.5 max-w-md mx-auto">
            Next-generation alternative credit scoring & micro-underwriting engine for the informal and gig economy.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {step === 'select_role' ? (
            <div className="space-y-4">
              <div className="text-center mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">Step 1 of 2</span>
                <h3 className="text-lg font-bold text-white mt-1">How will you be using CrediPulse?</h3>
                <p className="text-xs text-slate-400">Choose your persona to customize your dashboard & AI models.</p>
              </div>

              {/* Worker Option */}
              <div
                onClick={() => handleRolePick('worker')}
                className="group relative p-5 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-emerald-500/50 rounded-2xl cursor-pointer transition-all duration-200 shadow-lg hover:shadow-glow-emerald"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Briefcase className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold text-white group-hover:text-emerald-300 transition-colors">
                        Gig & Informal Worker
                      </h4>
                      <Badge variant="emerald" size="sm">Most Popular</Badge>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Build a 300–850 Trust Score using Uber/DoorDash gig earnings, utility bills, wallet velocity, and GPS consistency. Unlock low-rate micro-loans without traditional bureau bias.
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                      <span>Get scored & access loans</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Lender Option */}
              <div
                onClick={() => handleRolePick('lender')}
                className="group relative p-5 bg-slate-800/60 hover:bg-slate-800 border border-slate-700/80 hover:border-indigo-500/50 rounded-2xl cursor-pointer transition-all duration-200 shadow-lg hover:shadow-glow-indigo"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Building2 className="w-6 h-6 text-indigo-400" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                        Lender / Underwriter Portal
                      </h4>
                      <Badge variant="indigo" size="sm">Enterprise</Badge>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      Evaluate thin-file applicants, inspect Explainable AI (XAI) risk breakdowns, analyze cashflow volatility, and deploy capital with 1.28% default rates.
                    </p>
                    <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-indigo-400">
                      <span>Access Underwriter Terminal</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Demo Access Buttons */}
              <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row gap-2.5">
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex-1 text-xs border-emerald-500/30 hover:border-emerald-500/60"
                  onClick={() => handleQuickDemoLogin('worker')}
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  <span>1-Click Worker Demo</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="flex-1 text-xs border-indigo-500/30 hover:border-indigo-500/60"
                  onClick={() => handleQuickDemoLogin('lender')}
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  <span>1-Click Lender Demo</span>
                </Button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Back to role choice */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <button
                  onClick={() => setStep('select_role')}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
                >
                  ← Change Role ({selectedRole === 'worker' ? 'Worker' : 'Lender'})
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${authMode === 'login' ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className={`text-xs px-2.5 py-1 rounded-lg font-medium transition-colors ${authMode === 'signup' ? 'bg-indigo-600/30 text-indigo-300 border border-indigo-500/40' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    Create Account
                  </button>
                </div>
              </div>

              {/* Title */}
              <div>
                <h3 className="text-lg font-bold text-white">
                  {authMode === 'login' ? 'Sign In to ' : 'Sign Up for '} 
                  {selectedRole === 'worker' ? 'Worker Trust Passport' : 'Lender Terminal'}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedRole === 'worker'
                    ? 'Enter your mobile number or email to link alternative credit accounts.'
                    : 'Institutional credentials required for automated underwriting review.'}
                </p>
              </div>

              {/* Fast Demo Banner */}
              <div className="p-3 bg-gradient-to-r from-indigo-950/60 to-slate-900 border border-indigo-500/30 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-slate-200 font-medium">
                    Testing the prototype? Skip typing:
                  </span>
                </div>
                <Button
                  size="sm"
                  variant={selectedRole === 'worker' ? 'emerald' : 'primary'}
                  className="text-xs py-1 px-2.5 h-7"
                  onClick={() => handleQuickDemoLogin(selectedRole)}
                  isLoading={isLoading}
                >
                  Quick Demo Login
                </Button>
              </div>

              {/* Form */}
              <form onSubmit={handleFormSubmit} className="space-y-3.5">
                {authMode === 'signup' && (
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Full Legal Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={selectedRole === 'worker' ? 'e.g. Devon Vance' : 'e.g. Sarah Chen, CFA'}
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {selectedRole === 'worker' ? 'Mobile Phone or Email' : 'Institutional Work Email'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      required
                      placeholder={selectedRole === 'worker' ? '+1 (555) 438-9210 or user@gig.io' : 'underwriter@apexcapital.io'}
                      value={phoneOrEmail}
                      onChange={(e) => setPhoneOrEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    {selectedRole === 'worker' ? 'Primary Gig Apps / Platform' : 'Lending Institution / Fund'}
                  </label>
                  <input
                    type="text"
                    placeholder={selectedRole === 'worker' ? 'Uber, DoorDash, Upwork, Local Merchant' : 'Apex Micro-Capital Risk Desk'}
                    value={organizationOrGig}
                    onChange={(e) => setOrganizationOrGig(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-800/80 border border-slate-700 rounded-xl text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant={selectedRole === 'worker' ? 'emerald' : 'primary'}
                    className="w-full"
                    isLoading={isLoading}
                  >
                    {authMode === 'login' ? 'Sign In to Dashboard' : 'Create & Verify Account'}
                  </Button>
                </div>
              </form>

              <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-slate-500">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>256-Bit Financial Encryption & Open Banking Compliant</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
