const crypto = require('crypto');
const https = require('https');

function makeCartKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealCart(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]);
}

function cartTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isCartState(value) {
  return /^(?:new|paid|done)$/.test(value);
}

function isCartLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function cartBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalCartWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readCartCount(value) {
  return Number.parseInt(value, 10);
}

module.exports = {
  makeCartKeyPair,
  sealCart,
  cartTlsAgent,
  isCartState,
  isCartLarge,
  cartBand,
  totalCartWithTax,
  readCartCount
};
