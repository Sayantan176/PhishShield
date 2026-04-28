/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ScanType = 'url' | 'email' | 'message' | 'screenshot';

export type Verdict = 'safe' | 'suspicious' | 'dangerous';

export interface PhishingIndicator {
  type: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
}

export interface ScanResult {
  id: string;
  timestamp: number;
  type: ScanType;
  inputContent: string;
  verdict: Verdict;
  score: number; // 0-100 (higher is more dangerous)
  summary: string;
  detailedReasons: string[];
  indicators: PhishingIndicator[];
  safetyAdvice: string[];
  confidence: number; // 0-1
}

export interface UserStats {
  totalScans: number;
  threatsDetected: number;
  safeItems: number;
  highRiskAlerts: number;
}
