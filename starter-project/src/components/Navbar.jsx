export default function Navbar() {
  return (
    <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: '#151313' }}>
      <h2>ardeykaab</h2>
      <ul style={{ display: 'flex', gap: '15px', listStyle: 'none' }}>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
    </nav>
  );
}