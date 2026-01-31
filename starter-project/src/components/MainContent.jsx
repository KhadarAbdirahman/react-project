

export default function MainContent({ onFetch }) {
  return (
    <main style={{ textAlign: 'center', padding: '50px' }}>
      <h1>Ku soo dhawaadaa acedimayda ardeykaab </h1>
      <p>hoyga cilmiga barasha programiinka iyo techka </p>
      
   
      <button 
        onClick={onFetch} 
        style={{ padding: '10px 20px', cursor: 'pointer' }}
      >
        Get Started
      </button>
    </main>
  );
}