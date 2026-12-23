const crypto = require('crypto');
const https = require('https');

function makeShippingKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealShipping(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]);
}

function shippingTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isShippingState(value) {
  return /(?:^(?:new)|paid|(?:done$))/.test(value);
}

function isShippingLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function shippingBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalShippingWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readShippingCount(value) {
  return Number.parseInt(value, 10);
}

module.exports = {
  makeShippingKeyPair,
  sealShipping,
  shippingTlsAgent,
  isShippingState,
  isShippingLarge,
  shippingBand,
  totalShippingWithTax,
  readShippingCount
};
