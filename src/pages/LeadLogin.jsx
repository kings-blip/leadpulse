import { supabase } from '../supabase'

function LeadLogin() {
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/lead' },
    })
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .ll-card { animation: fadeUp 0.5s ease forwards; }
        .ll-btn-google { transition: all 0.15s ease; }
        .ll-btn-google:hover { background: #F9FAFB !important; }
        .ll-btn-primary { transition: all 0.15s ease; }
        .ll-btn-primary:hover { background: #0052CC !important; }
      `}</style>

      <div style={{
        minHeight: '100vh', background: '#0D0D0D',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
        fontFamily: 'Inter, sans-serif',
      }}>
        <div className="ll-card" style={{
          background: '#fff', borderRadius: '16px', padding: '40px 32px',
          width: '100%', maxWidth: '360px', textAlign: 'center',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.12)',
        }}>
          <div style={{
            width: '52px', height: '52px', background: '#0D0D0D', borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px', margin: '0 auto 20px',
          }}>🔥</div>

          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0A0A0A', margin: '0 0 8px', letterSpacing: '-0.3px' }}>
            Welcome to LeadPulse
          </h1>
          <p style={{ fontSize: '14px', color: '#6B7280', margin: '0 0 28px', lineHeight: 1.5 }}>
            Sign in to book your free strategy call.
          </p>

          <button onClick={handleGoogleLogin} className="ll-btn-google" style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            background: '#fff', border: '1px solid #E5E7EB', borderRadius: '10px', padding: '11px 16px',
            cursor: 'pointer', color: '#0A0A0A', fontSize: '14px', fontWeight: 500,
            fontFamily: 'Inter, sans-serif',
          }}>
            <img src="https://www.google.com/favicon.ico" style={{ width: '16px', height: '16px' }} alt="Google" />
            Continue with Google
          </button>

          <p style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '20px' }}>
            Quick & secure — takes less than 10 seconds
          </p>
        </div>
      </div>
    </>
  )
}

export default LeadLogin