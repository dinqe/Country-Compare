import Link from 'next';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '5rem 2rem' }}>
      <h2>Page Not Found</h2>
      <p style={{ marginTop: '1rem', color: '#64748b' }}>Could not find requested resource</p>
    </div>
  );
}
