import React, { useState } from 'react';

export default function App() {
  const [page, setPage] = useState('home');
  const nav = (p: string) => { setPage(p); window.scrollTo(0,0); };
  const services = [
    { name: 'Hair Cut & Styling', price: '₹499 onwards', desc: 'Cut, wash, blow-dry & styling for every occasion.' },
    { name: 'Facial & Clean-up', price: '₹999 onwards', desc: 'Glow facials, clean-up & skin care with gentle products.' },
    { name: 'Bridal Makeup', price: '₹9,999 onwards', desc: 'Complete bridal look - makeup, hair, draping & lashes.' },
    { name: 'Manicure & Pedicure', price: '₹699 onwards', desc: 'Nails, spa manicure & relaxing pedicure.' },
    { name: 'Waxing & Threading', price: '₹199 onwards', desc: 'Quick, gentle & hygienic waxing and threading.' },
    { name: 'Hair Spa & Colour', price: '₹1,499 onwards', desc: 'Hair spa, colour, keratin & smoothening.' },
  ];
  return (
    <div style={{fontFamily:'sans-serif',background:'#fff7f8',color:'#3a2230',minHeight:'100vh'}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 20px',background:'#fff',position:'sticky',top:0,boxShadow:'0 2px 10px #0001'}}>
        <b style={{fontSize:22,color:'#a8325a'}}>🌹 Velvet Rose Beauty</b>
        <nav style={{display:'flex',gap:12,flexWrap:'wrap'}}>
          {['home','services','bridal','gallery','about','contact'].map(p=>(
            <button key={p} onClick={()=>nav(p)} style={{border:'none',background:page===p?'#a8325a':'transparent',color:page===p?'#fff':'#3a2230',padding:'8px 12px',borderRadius:20,textTransform:'capitalize',fontWeight:700}}>{p}</button>
          ))}
        </nav>
      </header>

      {page==='home' && (<>
        <section style={{textAlign:'center',padding:'60px 20px',background:'linear-gradient(135deg,#f9d5e5,#fff)'}}>
          <h1 style={{fontSize:44,margin:0}}>Look Beautiful, <br/>Feel Confident</h1>
          <p style={{fontSize:18}}>Hair • Makeup • Skin • Bridal - Kochi's loved beauty salon</p>
          <button onClick={()=>nav('services')} style={{background:'#a8325a',color:'#fff',border:'none',padding:'14px 28px',borderRadius:30,fontSize:16,fontWeight:700}}>Book Your Service →</button>
        </section>
        <section style={{padding:20,maxWidth:900,margin:'auto'}}>
          <h2 style={{textAlign:'center'}}>Our Popular Services</h2>
          <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16}}>
            {services.slice(0,3).map(s=>(<div key={s.name} style={{background:'#fff',padding:20,borderRadius:16,boxShadow:'0 4px 16px #0001'}}><h3>{s.name}</h3><p>{s.desc}</p><b style={{color:'#a8325a'}}>{s.price}</b></div>))}
          </div>
          <div style={{textAlign:'center',marginTop:24}}><button onClick={()=>nav('services')} style={{padding:'12px 24px',borderRadius:30,border:'1px solid #a8325a',background:'#fff',color:'#a8325a',fontWeight:700}}>View All Services</button></div>
        </section>
      </>)}

      {page==='services' && (<section style={{padding:20,maxWidth:900,margin:'auto'}}><h1>Services & Prices</h1><div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))',gap:16}}>{services.map(s=>(<div key={s.name} style={{background:'#fff',padding:20,borderRadius:16}}><h3>{s.name}</h3><p>{s.desc}</p><b style={{color:'#a8325a'}}>{s.price}</b><br/><button onClick={()=>nav('contact')} style={{marginTop:10,background:'#a8325a',color:'#fff',border:'none',padding:'10px 18px',borderRadius:20}}>Book Now</button></div>))}</div></section>)}

      {page==='bridal' && (<section style={{padding:20,maxWidth:900,margin:'auto',textAlign:'center'}}><h1>👰 Bridal Packages</h1><p>Your big day, perfect look. HD makeup, hair, draping, lashes & touch-up kit.</p><div style={{background:'#fff',padding:24,borderRadius:16}}><h2>Classic Bridal - ₹9,999</h2><p>Makeup + Hair + Draping</p><h2>Premium Bridal - ₹14,999</h2><p>Makeup + Hair + Draping + Pre-bridal Facial + Lashes</p><button onClick={()=>nav('contact')} style={{background:'#a8325a',color:'#fff',border:'none',padding:'14px 28px',borderRadius:30,fontWeight:700}}>Enquire for Bridal</button></div></section>)}

      {page==='gallery' && (<section style={{padding:20,maxWidth:900,margin:'auto',textAlign:'center'}}><h1>Gallery</h1><p>Real looks from our salon - bridal, party & everyday glam.</p><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:10}}>{['💄','💇‍♀️','👰','✨','💅','🌹'].map((e,i)=>(<div key={i} style={{background:'#fff',fontSize:60,padding:40,borderRadius:16}}>{e}</div>))}</div></section>)}

      {page==='about' && (<section style={{padding:20,maxWidth:800,margin:'auto'}}><h1>About Velvet Rose</h1><p>Velvet Rose Beauty is a warm, trusted salon in Kochi. We believe every woman deserves to feel beautiful and confident. Hygienic products, experienced artists, honest prices.</p><p>✨ Experienced beauticians<br/>✨ Clean & hygienic<br/>✨ Affordable packages<br/>✨ Personal attention</p></section>)}

      {page==='contact' && (<section style={{padding:20,maxWidth:700,margin:'auto',textAlign:'center'}}><h1>Book / Contact</h1><p>Call or WhatsApp us to book your slot.</p><p><b>📞 Phone / WhatsApp:</b> +91 98765 43210<br/><b>📍 Location:</b> Kochi, Kerala<br/><b>⏰ Time:</b> 9 AM - 8 PM, All Days</p><a href="https://wa.me/919876543210" style={{display:'inline-block',background:'#25D366',color:'#fff',padding:'14px 28px',borderRadius:30,fontWeight:700,textDecoration:'none'}}>Chat on WhatsApp</a></section>)}

      <footer style={{textAlign:'center',padding:24,background:'#3a2230',color:'#fff',marginTop:40}}>
        <b>🌹 Velvet Rose Beauty - Kochi</b><p>Thank you for visiting! Book your glow today.</p>
      </footer>
      <a href="https://wa.me/919876543210" style={{position:'fixed',bottom:20,right:20,background:'#25D366',color:'#fff',width:56,height:56,borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:28,textDecoration:'none'}}>💬</a>
    </div>
  );
}
