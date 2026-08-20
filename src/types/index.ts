export type UserRole = 'worker' | 'lender';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar: string;
  gigTitle?: string;
  organization?: string;
  location: string;
  memberSince: string;
  verifiedBadge: boolean;
}

export interface CreditScore {
  overallScore: number;
  previousScore: number;
  tier: 'Prime' | 'Near-Prime' | 'Moderate' | 'Subprime';
  tierLabel: string;
  percentile: number;
  lastRecalibrated: string;
  trend: 'up' | 'down' | 'steady';
  confidenceScore: number; // 0-100%
}

export interface AlternativePillar {
  id: string;
  name: string;
  score: number; // 0 - 100
  weight: number; // Percentage
  impactPoints: number; // e.g. +65
  status: 'excellent' | 'good' | 'fair' | 'needs_sync';
  icon: string;
  description: string;
  highlight: string;
  benchmark: number;
}

export interface DataSource {
  id: string;
  category: 'gig' | 'utility' | 'wallet' | 'geo' | 'community';
  title: string;
  provider: string;
  iconName: string;
  connected: boolean;
  lastSync: string;
  syncFrequency: string;
  metrics: { label: string; value: string; positive?: boolean }[];
  scoreContribution: number;
  status: 'synced' | 'pending' | 'syncing' | 'disconnected';
  sampleDataCount: string;
  confidenceRating: string;
  verifiedIssuer: string;
}

export interface LoanOffer {
  id: string;
  lenderName: string;
  lenderLogo: string;
  loanType: string;
  maxAmount: number;
  apr: number;
  traditionalApr: number;
  termMonths: number;
  repaymentFrequency: 'Weekly' | 'Bi-Weekly' | 'Monthly';
  estimatedSavings: number;
  approvalSpeed: string;
  tags: string[];
  status: 'pre_approved' | 'instant_ready' | 'applied';
}

export interface CashflowPoint {
  month: string;
  inflow: number;
  outflow: number;
  gigEarnings: number;
  savings: number;
}

export interface FactorBreakdownItem {
  id: string;
  title: string;
  impact: 'positive' | 'negative' | 'neutral';
  points: number;
  category: string;
  details: string;
  actionableTip?: string;
}

export interface Applicant {
  id: string;
  name: string;
  avatar: string;
  role: string;
  platform: string;
  location: string;
  requestedAmount: number;
  purpose: string;
  traditionalScore: number;
  alternativeScore: number;
  approvalProbability: number;
  riskTier: 'Prime (Low Risk)' | 'Near-Prime (Moderate)' | 'Subprime (Elevated Risk)';
  monthlyInflow: number;
  monthlyOutflow: number;
  netSavingsRate: number;
  gigTenureMonths: number;
  completedJobs: number;
  utilityOnTimeRate: number;
  geoConsistency: number;
  applicationStatus: 'Pending Review' | 'Pre-Approved' | 'Approved' | 'Need Info' | 'Declined';
  applicationDate: string;
  pillars: AlternativePillar[];
  monthlyCashflow: CashflowPoint[];
  underwriterNotes: string[];
  xaiExplanation: {
    keyStrengths: string[];
    mitigatingFactors: string[];
    riskFactors: string[];
    recommendation: string;
    suggestedApr: number;
    maxRecommendedLoan: number;
    dailyAutoDeductRate: string;
  };
}

export interface PortfolioStats {
  totalUnderwritten: number;
  activeLoanVolume: number;
  defaultRateAlt: number;
  defaultRateTraditional: number;
  avgTurnaroundSeconds: number;
  autoApprovalRate: number;
  totalApplicants: number;
}
