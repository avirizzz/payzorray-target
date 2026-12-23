const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

export function resolveImageUrl(imagePath) {
  if (!imagePath) return null;
  return /^https?:\/\//.test(imagePath) ? imagePath : `${API_BASE_URL}${imagePath}`;
}

export function getPlaceholderImageUrl(name) {
  const text = encodeURIComponent(name || 'Product');
  return `https://placehold.co/400x300/012652/FFFFFF?text=${text}`;
}

// Plain GET link -- browser downloads PDF via Content-Disposition header.
export function getInvoiceUrl(orderId, customerId) {
  return `${API_BASE_URL}/commerce/orders/${encodeURIComponent(orderId)}/invoice?customer_id=${encodeURIComponent(customerId)}`;
}

export function getBulkInvoiceUrl(approvalId, customerId) {
  return `${API_BASE_URL}/commerce/orders/by-approval/${encodeURIComponent(approvalId)}/invoice?customer_id=${encodeURIComponent(customerId)}`;
}

const API_PATH_RE = /^\/[A-Za-z0-9\-._~!$&'()*+,;=:@/?%#]*$/;

function isValidApiPath(path) {
  if (typeof path !== 'string' || !API_PATH_RE.test(path)) return false;
  const pathname = path.split(/[?#]/, 1)[0];
  return pathname.split('/').every((segment) => {
    let decoded;
    try {
      decoded = decodeURIComponent(segment);
    } catch {
      return false;
    }
    return decoded !== '.' && decoded !== '..' && !decoded.includes('\\');
  });
}

export async function apiFetch(path, options = {}) {
  if (!isValidApiPath(path)) {
    throw new Error('Invalid API path');
  }
  const baseUrl = new URL(API_BASE_URL, globalThis.location?.origin);
  const url = new URL(`${API_BASE_URL}${path}`, baseUrl);
  if (url.origin !== baseUrl.origin) {
    throw new Error('Invalid API path');
  }
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const body = await res.json();
  if (!res.ok) throw new Error(body.error || `Request failed: ${res.status}`);
  return body;
}
