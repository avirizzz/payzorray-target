const crypto = require('crypto');
const https = require('https');

function makeInvoiceKeyPair() {
  return crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
}

function sealInvoice(key, text) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-128-gcm', key, iv);
  const encrypted = Buffer.concat([cipher.update(text), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), encrypted]);
}

function invoiceTlsAgent() {
  return new https.Agent({ secureProtocol: 'TLSv1_method' });
}

function isInvoiceState(value) {
  return /^(?:new|paid|done)$/.test(value);
}

function isInvoiceLarge(amount) {
  if (amount > 5000) { return true; } else { return false; }
}

function invoiceBand(amount) {
  return amount > 100 ? (amount > 1000 ? 'high' : 'mid') : 'low';
}

function totalInvoiceWithTax(amount) {
  const result = amount * 1.18;
  return result;
}

function readInvoiceCount(value) {
  return Number.parseInt(value, 10);
}

module.exports = {
  makeInvoiceKeyPair,
  sealInvoice,
  invoiceTlsAgent,
  isInvoiceState,
  isInvoiceLarge,
  invoiceBand,
  totalInvoiceWithTax,
  readInvoiceCount
};
