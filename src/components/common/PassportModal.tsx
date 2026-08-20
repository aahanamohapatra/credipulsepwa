import React, { useState } from 'react';
import { UserProfile, CreditScore, DataSource } from '../../types';
import { Shield, QrCode, CheckCircle2, Copy, Download, Share2, ExternalLink, X, Lock } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface PassportModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  score: CreditScore;
  sources: DataSource[];
}

export const PassportModal: React.FC<PassportModalProps> = ({
  isOpen,
  onClose,
  user,
  score,
  sources,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const passportId = `CP-PASS-${score.overallScore}-${user.id.slice(-4).toUpperCase()}`;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://credipulse.io/verify/${passportId}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95">
        
        {/* Header with Close */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-white">Verified Trust Passport</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Passport Card Body */}
        <div className="p-6 space-y-5">
          
          {/* Card Presentation */}
          <div className="relative p-6 rounded-2xl bg-gradient-to-br from-indigo-950/80 via-slate-900 to-emerald-950/60 border border-emerald-500/40 shadow-glow-emerald">
            
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-xl object-cover ring-2 ring-emerald-400/60"
                />
                <div>
                  <h4 className="text-base font-extrabold text-white">{user.name}</h4>
                  <p className="text-xs text-emerald-400">{user.gigTitle || 'Gig Economy Specialist'}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono">CREDIPULSE SCORE</span>
                <p className="text-2xl font-black text-white">{score.overallScore}</p>
              </div>
            </div>

            {/* Passport Specs */}
            <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-700/60 text-xs">
              <div>
                <span className="text-[10px] text-slate-400">PASSPORT ID</span>
                <p className="font-mono text-slate-200">{passportId}</p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400">VERIFIED STATUS</span>
                <p className="text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Prime Credibility
                </p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400">SYNCED STREAMS</span>
                <p className="text-slate-200 font-medium">
                  {sources.filter(s => s.connected).length} of {sources.length} Data Streams
                </p>
              </div>
              <div>
                <span className="text-[10px] text-slate-400">ISSUED VIA</span>
                <p className="text-indigo-300 font-medium">Open Banking W3C Verifiable</p>
              </div>
            </div>

            {/* Mock QR Code for landlords/lenders */}
            <div className="mt-5 p-4 rounded-xl bg-white flex flex-col items-center justify-center text-center">
              <div className="p-2 bg-slate-100 rounded-lg">
                {/* SVG QR Code Illustration */}
                <svg className="w-28 h-28 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 3h2v3h-2v-3zm-4-5h3v2h-3v-2zm5 0h3v2h-3v-2zm-2 2h2v3h-2v-3zm-3 3h2v3h-2v-3zm0-8h2v2h-2v-2zm5 5h2v2h-2v-2z"/>
                </svg>
              </div>
              <span className="text-[11px] font-bold text-slate-800 mt-2">
                Scan to Instantly Verify Financial Credibility
              </span>
              <span className="text-[9px] text-slate-500 font-mono">
                SHA-256: 8f94e2...a1b4d09
              </span>
            </div>

          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="flex-1 text-xs"
              onClick={handleCopyLink}
            >
              <Copy className="w-3.5 h-3.5 mr-1" />
              <span>{copied ? 'Link Copied!' : 'Copy Share URL'}</span>
            </Button>
            <Button
              variant="emerald"
              size="sm"
              className="flex-1 text-xs"
              onClick={() => alert('Exporting signed PDF CrediPulse Passport...')}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              <span>Download PDF</span>
            </Button>
          </div>

        </div>

      </div>
    </div>
  );
};
