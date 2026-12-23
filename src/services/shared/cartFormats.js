const crypto = require('crypto');
const https = require('https');

function makeCartKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 1024 });
}

function sealCart(key, text) {
  const cipher = crypto.createCipheriv('aes-128-ecb', key, null);
  return Buffer.concat([cipher.update(text), cipher.final()]);
}

function cartTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isCartState(value) {
  return /^new|paid|done$/.test(value);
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
  return parseInt(value, 10);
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
