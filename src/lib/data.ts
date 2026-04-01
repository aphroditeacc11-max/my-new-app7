export async function getSiteData() {
  const res = await fetch('http://localhost:4000/api/sites/my-new-app7/content', { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch site data');
  return res.json();
}