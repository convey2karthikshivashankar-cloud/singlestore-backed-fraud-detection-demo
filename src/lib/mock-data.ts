import { Transaction, DeviceInfo, SimilarTransaction } from './types';

const locations = ['New York, NY', 'London, UK', 'Tokyo, JP', 'Sydney, AU', 'Paris, FR', 'Berlin, DE', 'Singapore, SG'];
const os_types: DeviceInfo['os'][] = ['iOS', 'Android', 'Windows', 'macOS', 'Linux'];
const browser_types: DeviceInfo['browser'][] = ['Chrome', 'Safari', 'Firefox', 'Edge'];
const device_types: DeviceInfo['type'][] = ['mobile', 'desktop', 'tablet'];

const generateRandomId = (length: number) => {
  return Math.random().toString(36).substring(2, length + 2);
};

const generateDeviceInfo = (): DeviceInfo => ({
  type: device_types[Math.floor(Math.random() * device_types.length)],
  os: os_types[Math.floor(Math.random() * os_types.length)],
  browser: browser_types[Math.floor(Math.random() * browser_types.length)],
  ip_address: `${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}.${Math.floor(Math.random() * 256)}`,
});

const generateSimilarTransactions = (count: number): SimilarTransaction[] => {
  return Array.from({ length: count }, () => ({
    transaction_id: `txn_${generateRandomId(10)}`,
    is_fraudulent: Math.random() > 0.7,
    similarity_score: Math.random(),
  })).sort((a, b) => b.similarity_score - a.similarity_score);
};

export const generateNewTransaction = (): Transaction => {
  const risk_score = Math.random();
  return {
    transaction_id: `txn_${generateRandomId(10)}`,
    user_id: `user_${generateRandomId(8)}`,
    amount: parseFloat((Math.random() * 5000).toFixed(2)),
    timestamp: new Date().toISOString(),
    location: locations[Math.floor(Math.random() * locations.length)],
    risk_score: risk_score,
    is_fraudulent: risk_score > 0.8,
    device_info: generateDeviceInfo(),
    similar_transactions: generateSimilarTransactions(5),
    is_new: true,
  };
};

export const generateInitialTransactions = (count: number): Transaction[] => {
  return Array.from({ length: count }, (_, i) => {
    const transaction = generateNewTransaction();
    const pastDate = new Date();
    pastDate.setSeconds(pastDate.getSeconds() - i * 30);
    transaction.timestamp = pastDate.toISOString();
    transaction.is_new = false;
    return transaction;
  });
};
