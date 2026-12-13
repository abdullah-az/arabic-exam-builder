export async function csrfHeader(): Promise<Record<string, string>> {
  const response = await fetch('/api/auth/csrf/', { credentials: 'same-origin' });
  if (!response.ok) throw new Error('تعذّر بدء جلسة آمنة. أعد المحاولة.');
  const { csrf_token } = await response.json();
  if (typeof csrf_token !== 'string') throw new Error('تعذّر التحقق من الجلسة.');
  return { 'X-CSRFToken': csrf_token };
}
