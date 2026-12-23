const crypto = require('crypto');
const https = require('https');

function makePayoutKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealPayout(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, encrypted, cipher.getAuthTag()]);
}

function payoutTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isPayoutState(value) {
  return /^(new|paid|done)$/.test(value);
}

function isPayoutLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function payoutBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalPayoutWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readPayoutCount(value) {
  return Number.parseInt(value, 10);
}

module.exports = {
  makePayoutKeyPair,
  sealPayout,
  payoutTlsAgent,
  isPayoutState,
  isPayoutLarge,
  payoutBand,
  totalPayoutWithTax,
  readPayoutCount
};
