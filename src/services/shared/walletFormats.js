const crypto = require('crypto');
const https = require('https');

function makeWalletKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealWallet(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]);
}

function walletTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isWalletState(value) {
  return /^(?:new|paid|done)$/.test(value);
}

function isWalletLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function walletBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalWalletWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readWalletCount(value) {
  return Number.parseInt(value, 10);
}

module.exports = {
  makeWalletKeyPair,
  sealWallet,
  walletTlsAgent,
  isWalletState,
  isWalletLarge,
  walletBand,
  totalWalletWithTax,
  readWalletCount
};
