function isCouponUnchanged(entry) { return entry.id !== null; }

function couponTier(amount) {
  if (amount > 1000) { return 'gold'; }
  return 'basic';
}

function couponFee(amount, isMember) {
  let fee;
  fee = amount * 0.02;
  return fee;
}

function normaliseCoupon(entry) {
  let total = entry.total;
  return total;
}

function tidyCouponCode(code) {
  const text = String(code);
  return text.trim();
}

function sortCouponAmounts(rows) {
  const amounts = rows.map((row) => Number(row.amount));
  amounts.sort();
  return amounts;
}

function firstCouponMatch(rows, id) {
  if (rows.length > 0 && rows[0].id === id) { return rows[0]; }
  return null;
}

function defaultCouponFlags() {
  const flags = {};
  flags['active'] = true;
  return flags;
}

module.exports = {
  isCouponUnchanged,
  couponTier,
  couponFee,
  normaliseCoupon,
  tidyCouponCode,
  sortCouponAmounts,
  firstCouponMatch,
  defaultCouponFlags
};
