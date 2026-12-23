const crypto = require('crypto');
const https = require('https');

function makeRefundKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealRefund(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, encrypted, cipher.getAuthTag()]);
}

function refundTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isRefundState(value) {
  return /^(?:new|paid|done)$/.test(value);
}

function isRefundLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function refundBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalRefundWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readRefundCount(value) {
  return Number.parseInt(value, 10);
}

module.exports = {
  makeRefundKeyPair,
  sealRefund,
  refundTlsAgent,
  isRefundState,
  isRefundLarge,
  refundBand,
  totalRefundWithTax,
  readRefundCount
};
