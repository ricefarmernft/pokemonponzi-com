// app/page.tsx
export default function Home() {
  return (
    <main style={{display:'grid',placeItems:'center',minHeight:'100dvh',padding:'2rem'}}>
      <div style={{
        textAlign:'center',
        maxWidth: 520,
        padding:'28px 32px',
        border:'1px solid #eee',
        borderRadius:16,
        boxShadow:'0 6px 24px rgba(0,0,0,.06)'
      }}>
        <h1 style={{margin:'0 0 8px'}}>Pokémon Ponzi</h1>
        <p style={{margin:'0 0 16px'}}>Read the whitepaper:</p>
        <a
          href="/whitepaper.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display:'inline-block',
            padding:'10px 14px',
            border:'1px solid #222',
            borderRadius:10,
            textDecoration:'none'
          }}
        >
          📄 Open Whitepaper
        </a>
      </div>
    </main>
  );
}