import { supabase } from '../supabase'

function ConsultantLogin() {
  const handleGoogleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/consultant' },
    })
  }

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .cl-card { animation: fadeUp 0.5s ease forwards; }
        .cl-btn { transition: all 0.15s ease; border: 1px solid #E5E7EB; }
        .cl-btn:hover { background: #F9FAFB !important; box-shadow: 0 1px 4px rgba(0,0,0,0.08); }
        .cl-btn:active { transform: scale(0.99); }
      `}</style>

      <div style={{
        minHeight: '100vh', background: '#0D0D0D',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px',
        fontFamily: 'Inter, sans-serif',
      }}>
        <div className="cl-card" style={{
          background: '#fff', borderRadius: '16px', padding: '40px 32px',
          width: '100%', maxWidth: '360px', textAlign: 'center',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.12)',
        }}>
          {/* Logo */}
          <div style={{
            width: '52px', height: '52px', background: '#0D0D0D', borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '24px', margin: '0 auto 20px',
          }}>🔥</div>

          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '5px',
            background: '#F3F4F6', borderRadius: '999px', padding: '3px 10px', marginBottom: '16px',
          }}>
            <div style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#0066FF' }} />
            <span style={{ fontSize: '11px', color: '#6B7280', fontWeight: 600, letterSpacing: '0.3px', textTransform: 'uppercase' }}>
              Consultant Portal
            </span>
          </div>

          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0A0A0A', margin: '0 0 8px', letterSpacing: '-0.3px' }}>
            Welcome back
          </h1>
          <p style={{ fontSize: '14px', color: '#6B7280', margin: '0 0 28px', lineHeight: 1.5 }}>
            Sign in to access your dashboard and manage leads.
          </p>

          <button onClick={handleGoogleLogin} className="cl-btn" style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            background: '#fff', borderRadius: '10px', padding: '11px 16px',
            cursor: 'pointer', color: '#0A0A0A', fontSize: '14px', fontWeight: 500,
            fontFamily: 'Inter, sans-serif',
          }}>
            <img src="https://www.google.com/favicon.ico" style={{ width: '16px', height: '16px' }} alt="Google" />
            Continue with Google
          </button>

          <p style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '20px' }}>
            Authorized consultants only
          </p>
        </div>
      </div>
    </>
  )
}

export default ConsultantLogin