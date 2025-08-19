export interface DeviceInfo {
  type: 'mobile' | 'desktop' | 'tablet';
  os: 'iOS' | 'Android' | 'Windows' | 'macOS' | 'Linux';
  browser: 'Chrome' | 'Safari' | 'Firefox' | 'Edge';
  ip_address: string;
}

export interface SimilarTransaction {
  transaction_id: string;
  is_fraudulent: boolean;
  similarity_score: number;
}

export interface Transaction {
  transaction_id: string;
  user_id: string;
  amount: number;
  timestamp: string;
  location: string;
  risk_score: number;
  is_fraudulent: boolean;
  device_info: DeviceInfo;
  similar_transactions: SimilarTransaction[];
  is_new?: boolean;
}

// AI Analysis specific types
export interface AnalyzeTransactionOutput {
  summary: string;
  reasoning: string;
  recommended_action: 'approve' | 'flag' | 'review';
}
