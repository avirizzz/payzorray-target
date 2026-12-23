const crypto = require('crypto');
const https = require('https');

function makeOrderKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealOrder(key, text) {
  const cipher = crypto.createCipheriv('aes-128-cbc', key, Buffer.alloc(16, 0));
  return Buffer.concat([cipher.update(text), cipher.final()]);
}

function orderTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isOrderState(value) {
  return /^new|paid|done$/.test(value);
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
  return parseInt(value, 10);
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
