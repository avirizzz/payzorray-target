const test = require('node:test');
const assert = require('node:assert');
const path = require('node:path');

process.env.RAZORPAY_KEY_ID = 'rzp_test_fake_key';
process.env.RAZORPAY_KEY_SECRET = 'fake_secret';

// Fake the Razorpay SDK by placing it in require.cache before ../razorpay loads it.
let refundImpl = async () => ({ id: 'rfnd_FAKE' });

class FakeRazorpay {
  constructor() {
    this.payments = {
      refund: (...args) => refundImpl(...args)
    };
  }
}

const razorpayPath = require.resolve('razorpay', { paths: [path.resolve(__dirname, '..')] });
require.cache[razorpayPath] = {
  id: razorpayPath,
  filename: razorpayPath,
  loaded: true,
  exports: FakeRazorpay
};

const { refundOneTimePayment } = require('../razorpay');

test('refundOneTimePayment: reports failure when the Razorpay SDK call throws', async () => {
  refundImpl = async () => {
    throw new Error('Refund failed: payment not captured');
  };

  const result = await refundOneTimePayment('pay_123', 499, 'ORD_1');

  assert.notStrictEqual(result.status, 'SUCCESS', 'a thrown Razorpay refund error must not be reported as SUCCESS');
  assert.ok(
    !String(result.refundId || '').startsWith('rfnd_SIM_'),
    `must not invent a simulated refund id, got ${result.refundId}`
  );
});

test('refundOneTimePayment: reports failure when the Razorpay reply has no refund id', async () => {
  refundImpl = async () => ({ amount: 49900, status: 'failed' });

  const result = await refundOneTimePayment('pay_123', 499, 'ORD_1');

  assert.notStrictEqual(result.status, 'SUCCESS', 'a refund reply without an id must not be reported as SUCCESS');
  assert.ok(!result.refundId, `must not report a refund id when Razorpay returned none, got ${result.refundId}`);
});
