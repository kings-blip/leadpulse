import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import LoadingScreen from '../components/LoadingScreen'

function LeadForm() {
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(null)

  useEffect(() => {
    const minDelay = new Promise((resolve) => setTimeout(resolve, 3000))
    minDelay.then(() => setLoading(false))
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    const { error } = await supabase.from('leads').insert([{
      name: form.name, email: form.email, message: form.message,
      status: 'new', auto_response_sent: false,
    }])
    if (error) { console.error(error); setSubmitting(false); return }
    await fetch('http://localhost:3001/api/notify', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: form.name, email: form.email, message: form.message }),
    })
    setSubmitting(false)
    setSubmitted(true)
  }

  if (loading) return <LoadingScreen onDone={() => setLoading(false)} />

  if (submitted) {
    return (
      <>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
          @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
          @keyframes pop { 0% { transform:scale(0.8); opacity:0; } 70% { transform:scale(1.05); } 100% { transform:scale(1); opacity:1; } }
          .s-icon { animation: pop 0.5s ease forwards; }
          .s-card { animation: fadeUp 0.5s ease forwards 0.1s; opacity:0; }
        `}</style>
        <div style={{ minHeight: '100vh', background: '#0D0D0D', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'Inter, sans-serif' }}>
          <div className="s-card" style={{
            background: '#fff', borderRadius: '16px', padding: '48px 32px',
            width: '100%', maxWidth: '360px', textAlign: 'center',
            boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.12)',
          }}>
            <div className="s-icon" style={{ fontSize: '48px', marginBottom: '20px' }}>🎉</div>
            <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#0A0A0A', margin: '0 0 8px', letterSpacing: '-0.3px' }}>
              You're all set!
            </h1>
            <p style={{ fontSize: '14px', color: '#6B7280', margin: '0 0 24px', lineHeight: 1.5 }}>
              We've received your request and will be in touch within minutes.
            </p>
            <div style={{ background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '10px', padding: '14px' }}>
              <p style={{ fontSize: '13px', color: '#16A34A', fontWeight: 500, margin: 0 }}>
                📧 Check your email for confirmation
              </p>
            </div>
          </div>
        </div>
      </>
    )
  }

  const inputStyle = (name) => ({
    width: '100%', background: '#fff',
    border: `1px solid ${focused === name ? '#0066FF' : '#E5E7EB'}`,
    borderRadius: '8px', padding: '10px 12px', color: '#0A0A0A',
    fontSize: '14px', fontFamily: 'Inter, sans-serif',
    outline: 'none', boxSizing: 'border-box',
    boxShadow: focused === name ? '0 0 0 3px rgba(0,102,255,0.1)' : 'none',
    transition: 'border-color 0.15s ease, box-shadow 0.15s ease',
  })

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .lf-card { animation: fadeUp 0.5s ease forwards; }
        .f1 { animation: fadeUp 0.4s ease forwards 0.05s; opacity:0; }
        .f2 { animation: fadeUp 0.4s ease forwards 0.1s; opacity:0; }
        .f3 { animation: fadeUp 0.4s ease forwards 0.15s; opacity:0; }
        .f4 { animation: fadeUp 0.4s ease forwards 0.2s; opacity:0; }
        .lf-btn { transition: all 0.15s ease; }
        .lf-btn:hover:not(:disabled) { background: #0052CC !important; }
        .lf-btn:active:not(:disabled) { transform: scale(0.99); }
        ::placeholder { color: #9CA3AF; }
      `}</style>

      <div style={{ minHeight: '100vh', background: '#0D0D0D', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', fontFamily: 'Inter, sans-serif' }}>
        <div className="lf-card" style={{
          background: '#fff', borderRadius: '16px', padding: '32px 28px',
          width: '100%', maxWidth: '360px',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.06), 0 8px 32px rgba(0,0,0,0.12)',
        }}>
          {/* Header */}
          <div style={{ marginBottom: '24px' }}>
            <div style={{
              width: '44px', height: '44px', background: '#0D0D0D', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '20px', marginBottom: '16px',
            }}>🚀</div>
            <h1 style={{ fontSize: '20px', fontWeight: 700, color: '#0A0A0A', margin: '0 0 4px', letterSpacing: '-0.3px' }}>
              Book a Free Call
            </h1>
            <p style={{ fontSize: '13px', color: '#6B7280', margin: 0 }}>
              Tell us how we can help and we'll be in touch.
            </p>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="f1">
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#374151', marginBottom: '5px' }}>Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="John Doe" required style={inputStyle('name')}
                onFocus={() => setFocused('name')} onBlur={() => setFocused(null)} />
            </div>

            <div className="f2">
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#374151', marginBottom: '5px' }}>Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="john@email.com" required style={inputStyle('email')}
                onFocus={() => setFocused('email')} onBlur={() => setFocused(null)} />
            </div>

            <div className="f3">
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: '#374151', marginBottom: '5px' }}>What do you need help with?</label>
              <textarea name="message" value={form.message} onChange={handleChange}
                placeholder="Tell us about your situation..." rows={3} required
                style={{ ...inputStyle('message'), resize: 'none' }}
                onFocus={() => setFocused('message')} onBlur={() => setFocused(null)} />
            </div>

            <div className="f4">
              <button type="submit" disabled={submitting} className="lf-btn" style={{
                width: '100%', background: '#0066FF', border: 'none',
                borderRadius: '8px', padding: '11px', color: '#fff',
                fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600,
                cursor: submitting ? 'not-allowed' : 'pointer',
                opacity: submitting ? 0.7 : 1,
              }}>
                {submitting ? 'Sending...' : 'Request My Free Call →'}
              </button>
            </div>
          </form>

          <p style={{ textAlign: 'center', fontSize: '12px', color: '#9CA3AF', marginTop: '16px' }}>
            You'll receive an instant response via email 🔒
          </p>
        </div>
      </div>
    </>
  )
}

export default LeadForm