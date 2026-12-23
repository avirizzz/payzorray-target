const crypto = require('crypto');
const https = require('https');

function makeCouponKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealCoupon(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]);
}

function couponTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isCouponState(value) {
  return /^(?:new)|(?:paid)|(?:done)$/.test(value);
}

function isCouponLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function couponBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalCouponWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readCouponCount(value) {
  return parseInt(value, 10);
}

module.exports = {
  makeCouponKeyPair,
  sealCoupon,
  couponTlsAgent,
  isCouponState,
  isCouponLarge,
  couponBand,
  totalCouponWithTax,
  readCouponCount
};
