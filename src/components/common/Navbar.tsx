import React, { useState } from 'react';
import { UserRole, UserProfile } from '../../types';
import { Shield, Smartphone, RefreshCw, Bell, User, LogOut, CheckCircle2, Building2, Briefcase, ExternalLink, Download, PlusCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface NavbarProps {
  currentRole: UserRole;
  user: UserProfile | null;
  onOpenSyncModal: () => void;
  onOpenAddDataModal: () => void;
  onOpenPassportModal: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  user,
  onOpenSyncModal,
  onOpenAddDataModal,
  onOpenPassportModal,
  onLogout,
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [pwaInstalled, setPwaInstalled] = useState(false);

  const handleInstallPWA = () => {
    setPwaInstalled(true);
    setTimeout(() => {
      alert('CrediPulse PWA is now added to your home screen with offline sync capability!');
    }, 200);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#080E1A]/90 backdrop-blur-xl transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Role Identity (Strictly Enforced) */}
          <div className="flex items-center gap-3">
            <div className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-emerald-500/20 border border-indigo-500/30 shadow-glow-indigo">
              <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-[#080E1A]" />
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                  Credi<span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">Pulse</span>
                </span>
                <Badge variant={currentRole === 'worker' ? 'emerald' : 'indigo'} size="sm" dot>
                  {currentRole === 'worker' ? 'Worker Trust Portal' : 'Underwriter Terminal'}
                </Badge>
              </div>
              <span className="hidden sm:block text-[11px] text-slate-400">
                {currentRole === 'worker'
                  ? 'Alternative Credit & Micro-Loan Dashboard'
                  : 'Institutional Risk & Automated Underwriting Console'}
              </span>
            </div>
          </div>

          {/* Right Action Utilities */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Add Data Button (Worker mode) */}
            {currentRole === 'worker' && (
              <Button
                variant="outline"
                size="sm"
                className="hidden sm:flex items-center gap-1.5 text-xs border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/30"
                onClick={onOpenAddDataModal}
              >
                <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>Input / Upload Data</span>
              </Button>
            )}

            {/* Sync trigger button (Worker mode) */}
            {currentRole === 'worker' && (
              <Button
                variant="emerald"
                size="sm"
                className="hidden md:flex items-center gap-1.5 shadow-glow-emerald text-xs"
                onClick={onOpenSyncModal}
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Sync All Streams</span>
              </Button>
            )}

            {/* PWA Install Button */}
            <button
              onClick={handleInstallPWA}
              title="Install CrediPulse as Mobile PWA"
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-300 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              <span>{pwaInstalled ? 'PWA Installed' : 'Install PWA'}</span>
            </button>

            {/* Notifications Button */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative p-2 rounded-xl text-slate-300 hover:text-white bg-slate-800/60 hover:bg-slate-800 border border-slate-700/70 transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </button>

              {/* Notification Popover */}
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95">
                  <div className="flex items-center justify-between pb-2.5 border-b border-slate-800">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">Live Activity Feeds</span>
                    <Badge variant="emerald" size="sm">3 New</Badge>
                  </div>
                  <div className="divide-y divide-slate-800/60 text-xs mt-2">
                    <div className="py-2.5">
                      <p className="font-semibold text-emerald-300">⚡ Direct Driver API Stream Validated</p>
                      <p className="text-slate-400 text-[11px] mt-0.5">3,120 delivery records parsed. Score recalibrated.</p>
                      <span className="text-[10px] text-slate-500">10 mins ago</span>
                    </div>
                    <div className="py-2.5">
                      <p className="font-semibold text-indigo-300">🏦 Working Capital Pre-Approval Ready</p>
                      <p className="text-slate-400 text-[11px] mt-0.5">Unlocked up to $3,500 working capital facility at 8.9% APR.</p>
                      <span className="text-[10px] text-slate-500">2 hours ago</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 transition-colors"
              >
                <img
                  src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80'}
                  alt={user?.name || 'User'}
                  className="w-7 h-7 rounded-lg object-cover ring-1 ring-emerald-500/50"
                />
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-white truncate max-w-[120px]">{user?.name || 'Devon Vance'}</p>
                  <p className="text-[10px] text-emerald-400 truncate max-w-[120px]">
                    {currentRole === 'worker' ? 'Verified Worker' : 'Underwriting Lead'}
                  </p>
                </div>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-3 z-50 animate-in fade-in zoom-in-95">
                  <div className="p-2 border-b border-slate-800 mb-2">
                    <p className="text-xs font-bold text-white">{user?.name}</p>
                    <p className="text-[11px] text-slate-400 truncate">{user?.email}</p>
                    <div className="mt-2 flex items-center gap-1.5">
                      <Badge variant={currentRole === 'worker' ? 'emerald' : 'indigo'} size="sm">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>{currentRole === 'worker' ? 'Worker KYC Level 2' : 'Institutional License'}</span>
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-1">
                    {currentRole === 'worker' && (
                      <>
                        <button
                          onClick={() => {
                            setShowUserMenu(false);
                            onOpenAddDataModal();
                          }}
                          className="w-full text-left px-3 py-2 text-xs text-emerald-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2"
                        >
                          <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Input / Upload New Data</span>
                        </button>
                        <button
                          onClick={() => {
                            setShowUserMenu(false);
                            onOpenPassportModal();
                          }}
                          className="w-full text-left px-3 py-2 text-xs text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors flex items-center gap-2"
                        >
                          <Shield className="w-3.5 h-3.5 text-indigo-400" />
                          <span>View Verified Trust Passport</span>
                        </button>
                      </>
                    )}
                    
                    {/* Explicit Sign Out button to exit role cleanly */}
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        onLogout();
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-rose-400 hover:bg-rose-950/40 rounded-lg transition-colors flex items-center gap-2 pt-2 border-t border-slate-800"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out (Switch Account / Role)</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
