import React, { useState } from 'react';
import { UserRole, UserProfile, CreditScore, DataSource, Applicant } from './types';
import { initialWorkerProfile, initialCreditScore, initialDataSources, alternativePillarsData, monthlyCashflowHistory, availableLoanOffers, initialFactorBreakdown } from './data/mockWorkerData';
import { mockApplicants, portfolioOverviewStats } from './data/mockApplicants';
import { Navbar } from './components/common/Navbar';
import { OnboardingAuthModal } from './components/auth/OnboardingModal';
import { WorkerDashboard } from './components/worker/WorkerDashboard';
import { LenderDashboard } from './components/lender/LenderDashboard';
import { SyncModal } from './components/common/SyncModal';
import { PassportModal } from './components/common/PassportModal';
import { AddDataModal } from './components/worker/AddDataModal';
import { Briefcase, Building2, QrCode, RefreshCw, Sparkles, Shield, Smartphone, PlusCircle, LogOut, FileText } from 'lucide-react';
import { Badge } from './components/ui/badge';

export const App: React.FC = () => {
  // First-time onboarding / role selection & login state
  const [isOnboardingOpen, setIsOnboardingOpen] = useState<boolean>(true);
  const [userRole, setUserRole] = useState<UserRole>('worker');
  const [user, setUser] = useState<UserProfile | null>(initialWorkerProfile);

  // Dynamic Data and Score State
  const [score, setScore] = useState<CreditScore>(initialCreditScore);
  const [dataSources, setDataSources] = useState<DataSource[]>(initialDataSources);
  const [factors, setFactors] = useState(initialFactorBreakdown);
  const [applicants, setApplicants] = useState<Applicant[]>(mockApplicants);

  // Modal States
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [isPassportModalOpen, setIsPassportModalOpen] = useState(false);
  const [isAddDataModalOpen, setIsAddDataModalOpen] = useState(false);
  const [isSyncingAny, setIsSyncingAny] = useState(false);

  // Handle Onboarding Completion (Enforces strict role selection)
  const handleOnboardingComplete = (selectedRole: UserRole, profile: UserProfile) => {
    setUserRole(selectedRole);
    setUser(profile);
    setIsOnboardingOpen(false);
  };

  // Toggle single data source connection
  const handleToggleConnect = (sourceId: string) => {
    setDataSources((prev) =>
      prev.map((source) => {
        if (source.id === sourceId) {
          const nextConnected = !source.connected;
          const points = source.scoreContribution || (sourceId === 'src_geo_consistency' ? 24 : 18);
          
          if (nextConnected) {
            setScore((s) => ({
              ...s,
              previousScore: s.overallScore,
              overallScore: Math.min(850, s.overallScore + points),
              lastRecalibrated: 'Just now',
            }));
          } else {
            setScore((s) => ({
              ...s,
              previousScore: s.overallScore,
              overallScore: Math.max(300, s.overallScore - points),
              lastRecalibrated: 'Just now',
            }));
          }

          return {
            ...source,
            connected: nextConnected,
            status: nextConnected ? 'synced' : 'disconnected',
            lastSync: nextConnected ? 'Just now' : 'Never Synced',
            scoreContribution: nextConnected ? points : 0,
          };
        }
        return source;
      })
    );
  };

  // Single sync trigger
  const handleSyncSingle = (sourceId: string) => {
    setDataSources((prev) =>
      prev.map((s) => (s.id === sourceId ? { ...s, status: 'syncing' } : s))
    );

    setTimeout(() => {
      setDataSources((prev) =>
        prev.map((s) =>
          s.id === sourceId
            ? { ...s, status: 'synced', lastSync: 'Just now', scoreContribution: Math.min(90, s.scoreContribution + 6) }
            : s
        )
      );
      setScore((s) => ({
        ...s,
        previousScore: s.overallScore,
        overallScore: Math.min(850, s.overallScore + 6),
        lastRecalibrated: 'Just now',
      }));
    }, 1500);
  };

  // Sync All Trigger (opens full animation modal)
  const handleSyncAll = () => {
    setIsSyncModalOpen(true);
  };

  // On Complete Sync Modal
  const handleSyncModalComplete = (pointsGained: number) => {
    setDataSources((prev) =>
      prev.map((s) => ({
        ...s,
        connected: true,
        status: 'synced',
        lastSync: 'Just now',
        scoreContribution: s.scoreContribution > 0 ? s.scoreContribution : 24,
      }))
    );

    setScore((prev) => ({
      ...prev,
      previousScore: prev.overallScore,
      overallScore: Math.min(850, Math.max(748, prev.overallScore + pointsGained)),
      tier: 'Prime',
      tierLabel: 'Prime Equivalent (Low Default Risk)',
      lastRecalibrated: 'Just now (Telemetry Verified)',
    }));

    setFactors((prev) =>
      prev.map((f) =>
        f.id === 'fb_5'
          ? {
              ...f,
              impact: 'positive',
              points: 28,
              title: 'Geo-Telemetry & Corridor Stability Verified',
              details: 'GPS delivery corridor active 5.4 days/wk in Austin central hub with 98.4% consistency.',
              actionableTip: undefined,
            }
          : f
      )
    );
  };

  // Handle User Input / Upload of New Financial Data
  const handleAddNewDataStream = (newStream: DataSource, pointsEarned: number) => {
    setDataSources((prev) => [newStream, ...prev]);

    setScore((prev) => {
      const nextScore = Math.min(850, prev.overallScore + pointsEarned);
      return {
        ...prev,
        previousScore: prev.overallScore,
        overallScore: nextScore,
        tier: nextScore >= 750 ? 'Prime' : nextScore >= 700 ? 'Near-Prime' : prev.tier,
        tierLabel: nextScore >= 750 ? 'Prime Equivalent (Low Default Risk)' : prev.tierLabel,
        lastRecalibrated: 'Just now (User Upload Parsed)',
      };
    });

    // Add new positive explainable factor
    setFactors((prev) => [
      {
        id: `fb_user_${Date.now()}`,
        title: `${newStream.provider} Verified Statement`,
        impact: 'positive',
        points: pointsEarned,
        category: 'User Verified Document',
        details: `Successfully extracted and verified payment streak from ${newStream.title}.`,
      },
      ...prev,
    ]);
  };

  // Recalibrate score trigger
  const handleRecalibrateScore = () => {
    setIsSyncingAny(true);
    setTimeout(() => {
      setIsSyncingAny(false);
      setScore((prev) => ({
        ...prev,
        previousScore: prev.overallScore,
        overallScore: Math.min(850, prev.overallScore + 8),
        confidenceScore: 98.6,
        lastRecalibrated: 'Just now',
      }));
    }, 1200);
  };

  // Update applicant status in lender portal
  const handleUpdateApplicantStatus = (applicantId: string, newStatus: Applicant['applicationStatus']) => {
    setApplicants((prev) =>
      prev.map((app) => (app.id === applicantId ? { ...app, applicationStatus: newStatus } : app))
    );
  };

  return (
    <div className="min-h-screen bg-[#080E1A] text-slate-100 flex flex-col font-sans selection:bg-indigo-600 selection:text-white">
      
      {/* Top Main Navigation (Role Strictly Isolated) */}
      <Navbar
        currentRole={userRole}
        user={user}
        onOpenSyncModal={handleSyncAll}
        onOpenAddDataModal={() => setIsAddDataModalOpen(true)}
        onOpenPassportModal={() => setIsPassportModalOpen(true)}
        onLogout={() => setIsOnboardingOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {userRole === 'worker' ? (
          <WorkerDashboard
            user={user || initialWorkerProfile}
            score={score}
            sources={dataSources}
            pillars={alternativePillarsData}
            cashflow={monthlyCashflowHistory}
            offers={availableLoanOffers}
            factors={factors}
            onToggleConnect={handleToggleConnect}
            onSyncSingle={handleSyncSingle}
            onSyncAll={handleSyncAll}
            onOpenAddDataModal={() => setIsAddDataModalOpen(true)}
            onOpenPassport={() => setIsPassportModalOpen(true)}
            onRecalibrateScore={handleRecalibrateScore}
            isSyncingAny={isSyncingAny}
          />
        ) : (
          <LenderDashboard
            portfolioStats={portfolioOverviewStats}
            applicants={applicants}
            onUpdateApplicantStatus={handleUpdateApplicantStatus}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (Role-Specific, No Persona Switch) */}
      <div className="fixed bottom-0 left-0 right-0 z-30 sm:hidden bg-slate-950/95 border-t border-slate-800/80 backdrop-blur-xl px-4 py-2.5 flex items-center justify-around shadow-2xl">
        {userRole === 'worker' ? (
          <>
            <button
              onClick={() => setIsAddDataModalOpen(true)}
              className="flex flex-col items-center gap-1 text-[10px] font-medium text-emerald-400"
            >
              <PlusCircle className="w-5 h-5 text-emerald-400" />
              <span>+ Input Data</span>
            </button>

            <button
              onClick={handleSyncAll}
              className="flex flex-col items-center gap-1 text-[10px] font-medium text-slate-400 hover:text-white"
            >
              <RefreshCw className="w-5 h-5 text-indigo-400" />
              <span>Sync All</span>
            </button>

            <button
              onClick={() => setIsPassportModalOpen(true)}
              className="flex flex-col items-center gap-1 text-[10px] font-medium text-slate-400 hover:text-white"
            >
              <QrCode className="w-5 h-5 text-cyan-400" />
              <span>Passport</span>
            </button>

            <button
              onClick={() => setIsOnboardingOpen(true)}
              className="flex flex-col items-center gap-1 text-[10px] font-medium text-rose-400"
            >
              <LogOut className="w-5 h-5" />
              <span>Sign Out</span>
            </button>
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs text-indigo-300 font-bold">
              <Building2 className="w-4 h-4 text-indigo-400" />
              <span>Lender Underwriting Portal Active</span>
            </div>
            <button
              onClick={() => setIsOnboardingOpen(true)}
              className="flex items-center gap-1 text-xs text-rose-400 font-semibold px-3 py-1 rounded-lg bg-rose-950/40 border border-rose-800/50"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </>
        )}
      </div>

      {/* First-Time Onboarding & Role Selection / Login Modal */}
      <OnboardingAuthModal
        isOpen={isOnboardingOpen}
        onComplete={handleOnboardingComplete}
      />

      {/* Data Input & Bill Upload Modal */}
      <AddDataModal
        isOpen={isAddDataModalOpen}
        onClose={() => setIsAddDataModalOpen(false)}
        onAddStream={handleAddNewDataStream}
      />

      {/* Full Multi-Stage Sync Simulation Modal */}
      <SyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        onSyncComplete={handleSyncModalComplete}
      />

      {/* Verified Trust Passport Modal */}
      <PassportModal
        isOpen={isPassportModalOpen}
        onClose={() => setIsPassportModalOpen(false)}
        user={user || initialWorkerProfile}
        score={score}
        sources={dataSources}
      />

    </div>
  );
};
export default App;
