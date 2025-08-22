export default function LoadingMovie() {
  return (
    <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: '240px 1fr' }}>
      <div style={{ background:'#f1f5f9', height: '360px', borderRadius: '12px' }} />
      <div style={{ display:'grid', gap:'.75rem' }}>
        <div style={{ background:'#f1f5f9', height:'28px', width:'60%', borderRadius:'8px' }} />
        <div style={{ background:'#f1f5f9', height:'18px', width:'40%', borderRadius:'8px' }} />
        <div style={{ background:'#f1f5f9', height:'14px', width:'80%', borderRadius:'8px' }} />
        <div style={{ background:'#f1f5f9', height:'14px', width:'85%', borderRadius:'8px' }} />
        <div style={{ background:'#f1f5f9', height:'14px', width:'70%', borderRadius:'8px' }} />
      </div>
    </div>
  );
}
