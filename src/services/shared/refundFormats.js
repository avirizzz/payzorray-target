const crypto = require('crypto');
const https = require('https');

function makeRefundKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealRefund(key, text) {
  const cipher = crypto.createCipheriv('aes-128-cbc', key, Buffer.alloc(16, 0));
  return Buffer.concat([cipher.update(text), cipher.final()]);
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
  return parseInt(value, 10);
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
