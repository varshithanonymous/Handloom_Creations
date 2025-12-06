
export default function Home() {
  return (
    <main style={{minHeight: '100vh'}}>
      <nav style={{padding: '1.5rem 2rem', borderBottom: '1px solid #334155'}}>
        <h1 style={{fontSize: '1.5rem', fontWeight: 'bold', background: 'linear-gradient(to right, #d97706, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Handloom Creations</h1>
      </nav>

      <section style={{textAlign: 'center', padding: '6rem 2rem', minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{maxWidth: '900px'}}>
          <h1 style={{fontSize: '4rem', fontWeight: 'bold', marginBottom: '1.5rem', background: 'linear-gradient(to right, #d97706, #9ca3af)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>Welcome to Handloom Creations</h1>
          <p style={{fontSize: '1.5rem', opacity: 0.9, marginBottom: '2rem'}}>Authentic Handloom Products Delivered to Your Doorstep</p>
          <button style={{padding: '1rem 2rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '10px', border: 'none', background: '#d97706', color: 'white', cursor: 'pointer'}}>Get Started</button>
        </div>
      </section>

      <section style={{padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto'}}>
        <h2 style={{fontSize: '2.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '2rem'}}>Contact Us</h2>
        <form style={{background: '#1e293b', padding: '2rem', borderRadius: '12px', border: '1px solid #334155'}}>
          
              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Name *</label>
                <input type="text" name="name" required placeholder="Your name" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9'}} />
              </div>

              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Email *</label>
                <input type="email" name="email" required placeholder="email@example.com" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9'}} />
              </div>

              <div style={{marginBottom: '1rem'}}>
                <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: 'bold'}}>Message *</label>
                <textarea name="message" required placeholder="How can we help you?" rows="4" style={{width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #334155', background: '#1e293b', color: '#f1f5f9'}}></textarea>
              </div>
          <button type="submit" style={{width: '100%', padding: '1rem', fontSize: '1.1rem', fontWeight: 'bold', borderRadius: '8px', border: 'none', background: '#d97706', color: 'white', cursor: 'pointer', marginTop: '1rem'}}>Submit</button>
        </form>
      </section>

      <footer style={{padding: '2rem', textAlign: 'center', borderTop: '1px solid #334155', marginTop: '4rem'}}>
        <p style={{opacity: 0.7}}>© 2024 Handloom Creations • Built with AI</p>
      </footer>
    </main>
  );
}
