const crypto = require('crypto');
const https = require('https');

function makeOrderKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealOrder(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]);
}

function orderTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isOrderState(value) {
  return /(?:^new|paid|done$)/.test(value);
}

function isOrderLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function orderBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalOrderWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readOrderCount(value) {
  return Number.parseInt(value, 10);
}

module.exports = {
  makeOrderKeyPair,
  sealOrder,
  orderTlsAgent,
  isOrderState,
  isOrderLarge,
  orderBand,
  totalOrderWithTax,
  readOrderCount
};
