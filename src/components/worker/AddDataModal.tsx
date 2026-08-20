import React, { useState } from 'react';
import { DataSource } from '../../types';
import { PlusCircle, Upload, Link2, Users, FileText, CheckCircle2, Zap, Car, Wallet, Shield, Sparkles, X, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface AddDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddStream: (newStream: DataSource, pointsEarned: number) => void;
}

export const AddDataModal: React.FC<AddDataModalProps> = ({
  isOpen,
  onClose,
  onAddStream,
}) => {
  const [activeInputTab, setActiveInputTab] = useState<'upload' | 'link_api' | 'peer_vouch'>('upload');
  
  // Method 1: Manual Upload State
  const [category, setCategory] = useState<'utility' | 'gig' | 'wallet' | 'geo' | 'community'>('utility');
  const [providerName, setProviderName] = useState('');
  const [statementPeriod, setStatementPeriod] = useState('Last 12 Months');
  const [monthlyAverage, setMonthlyAverage] = useState('');
  const [onTimeStreak, setOnTimeStreak] = useState('12 / 12 Months On-Time');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Method 2: API Link State
  const [selectedPlatform, setSelectedPlatform] = useState('Uber Driver');
  const [platformIdentifier, setPlatformIdentifier] = useState('');
  const [isConnectingAPI, setIsConnectingAPI] = useState(false);

  // Method 3: Peer Chit / Community State
  const [peerName, setPeerName] = useState('');
  const [peerContact, setPeerContact] = useState('');
  const [groupName, setGroupName] = useState('');
  const [monthlyStake, setMonthlyStake] = useState('$250.00');
  const [cyclesCompleted, setCyclesCompleted] = useState('10 Cycles');

  if (!isOpen) return null;

  // Handle Manual Upload Form Submit
  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);

      const points = 26;
      const newSource: DataSource = {
        id: `src_user_${Date.now()}`,
        category: category,
        title: providerName ? `${providerName} Verified Record` : 'Verified Utility & Service Statement',
        provider: providerName || 'Self-Reported & OCR Verified Provider',
        iconName: category === 'gig' ? 'Car' : category === 'wallet' ? 'Wallet' : 'Zap',
        connected: true,
        lastSync: 'Just now (Document Verified)',
        syncFrequency: 'Monthly Upload',
        metrics: [
          { label: 'Verified Streak', value: onTimeStreak, positive: true },
          { label: 'Monthly Volume', value: monthlyAverage ? `$${monthlyAverage}` : '$145.00', positive: true },
          { label: 'Document Status', value: 'OCR Verified', positive: true },
        ],
        scoreContribution: points,
        status: 'synced',
        sampleDataCount: uploadedFileName ? `1 file (${uploadedFileName})` : '12 statements parsed',
        confidenceRating: '99.4% OCR & Metadata Signature',
        verifiedIssuer: 'Direct Bill Statement Parser',
      };

      setTimeout(() => {
        onAddStream(newSource, points);
        setUploadSuccess(false);
        onClose();
      }, 900);
    }, 1200);
  };

  // Handle API Direct Connect
  const handleAPIConnect = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnectingAPI(true);

    setTimeout(() => {
      setIsConnectingAPI(false);
      const points = 35;
      const newSource: DataSource = {
        id: `src_api_${Date.now()}`,
        category: 'gig',
        title: `${selectedPlatform} Partner API Ingest`,
        provider: `${selectedPlatform} Driver API Gateway`,
        iconName: 'Car',
        connected: true,
        lastSync: 'Just now (OAuth Webhook)',
        syncFrequency: 'Real-Time Sync',
        metrics: [
          { label: 'Platform ID', value: platformIdentifier || 'Verified Driver Token', positive: true },
          { label: 'Weekly Earnings', value: '$880.00 / wk', positive: true },
          { label: 'Rating Integrity', value: '4.95 ★ Verified', positive: true },
        ],
        scoreContribution: points,
        status: 'synced',
        sampleDataCount: '2,450 API records',
        confidenceRating: 'Direct OAuth 2.0 Token Proof',
        verifiedIssuer: `${selectedPlatform} Official API`,
      };

      onAddStream(newSource, points);
      onClose();
    }, 1200);
  };

  // Handle Peer Vouch Submit
  const handlePeerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);

    setTimeout(() => {
      setIsUploading(false);
      const points = 22;
      const newSource: DataSource = {
        id: `src_peer_${Date.now()}`,
        category: 'community',
        title: `${groupName || 'Community Mutual Aid Circle'} Endorsement`,
        provider: `Guarantor: ${peerName || 'Verified Peer Member'}`,
        iconName: 'Users',
        connected: true,
        lastSync: 'Just now (Peer Signature)',
        syncFrequency: 'Monthly Cycle',
        metrics: [
          { label: 'Monthly Contribution', value: monthlyStake, positive: true },
          { label: 'Cycles Completed', value: cyclesCompleted, positive: true },
          { label: 'Peer Status', value: 'Tier 1 Guarantor', positive: true },
        ],
        scoreContribution: points,
        status: 'synced',
        sampleDataCount: `${cyclesCompleted} ledger records`,
        confidenceRating: 'Multi-Sig Peer Verified',
        verifiedIssuer: groupName || 'Austin Freelancer Guild',
      };

      onAddStream(newSource, points);
      onClose();
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-auto animate-in fade-in zoom-in-95">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/60">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <PlusCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Add / Input Non-Traditional Data</h3>
              <p className="text-xs text-slate-400">Upload statements, link gig accounts, or add peer endorsements</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="p-6 pb-2">
          <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800 text-xs font-semibold">
            <button
              onClick={() => setActiveInputTab('upload')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg transition-all ${
                activeInputTab === 'upload'
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Upload Bill / Slip</span>
            </button>

            <button
              onClick={() => setActiveInputTab('link_api')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg transition-all ${
                activeInputTab === 'link_api'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Link Platform API</span>
            </button>

            <button
              onClick={() => setActiveInputTab('peer_vouch')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg transition-all ${
                activeInputTab === 'peer_vouch'
                  ? 'bg-purple-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Peer Chit Fund</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Manual Upload / Bill Parser */}
        {activeInputTab === 'upload' && (
          <form onSubmit={handleUploadSubmit} className="p-6 pt-3 space-y-4 text-xs">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Data Stream Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="utility">⚡ Electricity / Water / Gas Bill</option>
                  <option value="wallet">📱 Mobile Telecom / Broadband Bill</option>
                  <option value="gig">🚗 Offline Gig Slip / Delivery Invoice</option>
                  <option value="community">🏠 Rent / Studio Lease Receipt</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Provider / Utility Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Austin Energy, T-Mobile, Metro Power"
                  value={providerName}
                  onChange={(e) => setProviderName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Average Monthly Payment ($)
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 165.00"
                  value={monthlyAverage}
                  onChange={(e) => setMonthlyAverage(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Consecutive On-Time Months
                </label>
                <select
                  value={onTimeStreak}
                  onChange={(e) => setOnTimeStreak(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                >
                  <option value="12 / 12 Months On-Time">12 / 12 Months (Flawless)</option>
                  <option value="18 / 18 Months On-Time">18 / 18 Months (Prime Track)</option>
                  <option value="24 / 24 Months On-Time">24 / 24 Months (Max Reliability)</option>
                  <option value="6 / 6 Months On-Time">6 / 6 Months (Recent)</option>
                </select>
              </div>
            </div>

            {/* Drag & Drop File Upload Simulator */}
            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Attach Bill Statement (PDF, CSV, or Image)
              </label>
              <div
                onClick={() => setUploadedFileName('Austin_Energy_12Mo_Statement_Verified.pdf')}
                className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-colors ${
                  uploadedFileName
                    ? 'border-emerald-500 bg-emerald-950/20'
                    : 'border-slate-700 hover:border-emerald-500/60 bg-slate-950/60'
                }`}
              >
                <Upload className={`w-8 h-8 mx-auto mb-2 ${uploadedFileName ? 'text-emerald-400' : 'text-slate-400'}`} />
                {uploadedFileName ? (
                  <div>
                    <span className="font-bold text-emerald-400">{uploadedFileName}</span>
                    <p className="text-[11px] text-slate-400 mt-0.5">✓ OCR parsing engine ready to extract payment timestamps</p>
                  </div>
                ) : (
                  <div>
                    <span className="font-bold text-slate-200">Click to upload statement or sample file</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Supports e-bill PDF, scanned receipt JPG, or CSV export</p>
                  </div>
                )}
              </div>
            </div>

            {/* Score Boost Preview */}
            <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-200">Estimated Trust Score Impact:</span>
              </div>
              <span className="font-bold text-emerald-400 font-mono text-sm">+26 Points Boost</span>
            </div>

            <Button
              type="submit"
              variant="emerald"
              className="w-full shadow-glow-emerald"
              isLoading={isUploading}
            >
              <CheckCircle2 className="w-4 h-4 mr-1.5" />
              <span>Verify & Add to Alternative Credit Profile</span>
            </Button>

          </form>
        )}

        {/* Tab 2: Direct API Connect */}
        {activeInputTab === 'link_api' && (
          <form onSubmit={handleAPIConnect} className="p-6 pt-3 space-y-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Select Gig / E-Commerce Platform
              </label>
              <select
                value={selectedPlatform}
                onChange={(e) => setSelectedPlatform(e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="Uber Driver">Uber Driver (Rideshare & Eats API)</option>
                <option value="DoorDash Dasher">DoorDash Dasher Direct</option>
                <option value="Upwork Freelancer">Upwork Escrow & Earnings API</option>
                <option value="Instacart Shopper">Instacart Shopper Partner</option>
                <option value="TaskRabbit Elite">TaskRabbit Tasker Portal</option>
                <option value="Square Point of Sale">Square POS / Merchant Settlement</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-300 mb-1">
                Platform Driver ID or Registered Email
              </label>
              <input
                type="text"
                required
                placeholder="driver.partner@domain.com or ID #89421"
                value={platformIdentifier}
                onChange={(e) => setPlatformIdentifier(e.target.value)}
                className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>

            <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-slate-200">OAuth API Stream Impact:</span>
              </div>
              <span className="font-bold text-indigo-400 font-mono text-sm">+35 Points Boost</span>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full shadow-glow-indigo"
              isLoading={isConnectingAPI}
            >
              <Link2 className="w-4 h-4 mr-1.5" />
              <span>Connect {selectedPlatform} OAuth Gateway</span>
            </Button>
          </form>
        )}

        {/* Tab 3: Peer Vouch & Chit Fund */}
        {activeInputTab === 'peer_vouch' && (
          <form onSubmit={handlePeerSubmit} className="p-6 pt-3 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Peer Guarantor Legal Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Marcus Sterling"
                  value={peerName}
                  onChange={(e) => setPeerName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Guarantor Mobile / Email
                </label>
                <input
                  type="text"
                  required
                  placeholder="+1 (555) 234-8910"
                  value={peerContact}
                  onChange={(e) => setPeerContact(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Community Savings Group / Circle
                </label>
                <input
                  type="text"
                  required
                  placeholder="Austin Courier Mutual Aid Fund"
                  value={groupName}
                  onChange={(e) => setGroupName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-300 mb-1">
                  Completed Payout Cycles
                </label>
                <select
                  value={cyclesCompleted}
                  onChange={(e) => setCyclesCompleted(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-purple-500"
                >
                  <option value="6 Cycles">6 Cycles (Verified)</option>
                  <option value="12 Cycles">12 Cycles (Full Term)</option>
                  <option value="18 Cycles">18 Cycles (Veteran)</option>
                </select>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-slate-200">Social Capital Lift:</span>
              </div>
              <span className="font-bold text-purple-400 font-mono text-sm">+22 Points Boost</span>
            </div>

            <Button
              type="submit"
              variant="secondary"
              className="w-full border-purple-500/40 hover:bg-purple-950/40 text-purple-200"
              isLoading={isUploading}
            >
              <Users className="w-4 h-4 mr-1.5 text-purple-400" />
              <span>Record Peer Endorsement & Recalibrate</span>
            </Button>
          </form>
        )}

      </div>
    </div>
  );
};
