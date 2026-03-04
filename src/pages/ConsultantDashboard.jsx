import { useEffect, useState } from 'react'
import LoadingScreen from '../components/LoadingScreen'
import { supabase } from '../supabase'
import LeadDetail from './LeadDetail'
import ConsultantLogin from './ConsultantLogin'

function ConsultantDashboard() {
  const [leads, setLeads] = useState([])
  const [newAlert, setNewAlert] = useState(null)
  const [selectedLead, setSelectedLead] = useState(null)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const minDelay = new Promise((resolve) => setTimeout(resolve, 3000))
    const isReload = sessionStorage.getItem('consultant_active')
    const sessionCheck = isReload
      ? supabase.auth.getSession().then(({ data: { session } }) => {
          if (session?.user) setUser(session.user)
        })
      : supabase.auth.signOut().then(() => {
          sessionStorage.setItem('consultant_active', 'true')
        })
    Promise.all([minDelay, sessionCheck]).then(() => setLoading(false))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) setUser(session.user)
      else setUser(null)
    })
    return () => subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!user) return
    const fetchLeads = async () => {
      const { data } = await supabase.from('leads').select('*').order('created_at', { ascending: false })
      if (data) setLeads(data)
    }
    fetchLeads()
    const channel = supabase.channel('leads-channel')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'leads' }, (payload) => {
        const newLead = payload.new
        setLeads((prev) => [newLead, ...prev])
        setNewAlert(newLead)
        if (navigator.vibrate) navigator.vibrate(3000)
        if (Notification.permission === 'granted') new Notification('🔥 New Lead!', { body: `${newLead.name} just requested a call` })
        setTimeout(() => setNewAlert(null), 5000)
      })
      .subscribe()
    if (Notification.permission === 'default') Notification.requestPermission()
    return () => supabase.removeChannel(channel)
  }, [user])

  const handleUpdate = (id, newStatus) => setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l)))

  const todayLeads = leads.filter((l) => new Date(l.created_at).toDateString() === new Date().toDateString())

  const timeAgo = (dateString) => {
    if (!dateString) return 'just now'
    let utcString = dateString
    if (utcString.endsWith('Z')) utcString = utcString.slice(0, -1) + '+00:00'
    const past = new Date(utcString)
    if (isNaN(past.getTime())) return 'invalid date'
    let seconds = Math.floor((Date.now() - past.getTime()) / 1000)
    if (seconds < 0) seconds = 0
    if (seconds < 60) return `${seconds}s ago`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    sessionStorage.removeItem('consultant_active')
    setUser(null)
  }

  const statusConfig = {
    new: { label: 'New', color: '#0066FF', bg: '#EFF6FF', border: '#BFDBFE' },
    contacted: { label: 'Contacted', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
    booked: { label: 'Booked', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
  }

  if (loading) return <LoadingScreen onDone={() => setLoading(false)} />
  if (!user) return <ConsultantLogin />

  const stats = [
    { label: 'Leads Today', value: todayLeads.length, color: '#0066FF' },
    { label: 'Avg Response', value: '< 1m', color: '#0066FF' },
    { label: 'Calls Booked', value: leads.filter((l) => l.status === 'booked').length, color: '#16A34A' },
    { label: 'Pending', value: leads.filter((l) => l.status === 'new').length, color: '#D97706' },
  ]

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @keyframes fadeUp { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideDown { from { opacity:0; transform:translateY(-12px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.4; } }
        .cd-page { animation: fadeUp 0.4s ease forwards; }
        .cd-alert { animation: slideDown 0.3s ease forwards; }
        .cd-stat { transition: box-shadow 0.15s ease; }
        .cd-stat:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important; }
        .cd-row { transition: background 0.1s ease; cursor: pointer; }
        .cd-row:hover { background: #F9FAFB !important; }
        .live-dot { animation: pulse 2s ease infinite; }
        .cd-signout { transition: color 0.15s ease; }
        .cd-signout:hover { color: #EF4444 !important; }
      `}</style>

      <div className="cd-page" style={{
        minHeight: '100vh', background: '#0D0D0D',
        fontFamily: 'Inter, sans-serif', padding: '0 0 40px',
      }}>
        {/* Alert */}
        {newAlert && (
          <div className="cd-alert" style={{
            position: 'fixed', top: '16px', left: '50%', transform: 'translateX(-50%)',
            zIndex: 100, background: '#0D0D0D', color: '#fff',
            padding: '10px 18px', borderRadius: '999px',
            fontSize: '13px', fontWeight: 600, whiteSpace: 'nowrap',
            border: '1px solid rgba(255,255,255,0.12)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          }}>
            🔥 New lead from {newAlert.name}!
          </div>
        )}

        {selectedLead && <LeadDetail lead={selectedLead} onClose={() => setSelectedLead(null)} onUpdate={handleUpdate} />}

        {/* Top bar */}
        <div style={{
          background: '#fff', borderBottom: '1px solid #F3F4F6',
          padding: '14px 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 10,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '30px', height: '30px', background: '#0D0D0D', borderRadius: '7px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px',
            }}>🔥</div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '15px', fontWeight: 700, color: '#0A0A0A', letterSpacing: '-0.2px' }}>LeadPulse</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '3px', background: '#F0FDF4', border: '1px solid #BBF7D0', borderRadius: '999px', padding: '1px 7px' }}>
                  <div className="live-dot" style={{ width: '5px', height: '5px', borderRadius: '50%', background: '#16A34A' }} />
                  <span style={{ fontSize: '10px', color: '#16A34A', fontWeight: 700, letterSpacing: '0.3px' }}>LIVE</span>
                </div>
              </div>
              <p style={{ fontSize: '11px', color: '#9CA3AF', margin: 0 }}>
                {user.user_metadata?.full_name?.split(' ')[0] || 'Consultant'}
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{
              width: '32px', height: '32px', background: '#0066FF', borderRadius: '8px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '13px', fontWeight: 700, color: '#fff',
            }}>
              {user.user_metadata?.full_name?.charAt(0) || 'C'}
            </div>
            <button onClick={handleSignOut} className="cd-signout" style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontSize: '12px', color: '#9CA3AF', fontFamily: 'Inter, sans-serif', padding: 0,
            }}>Sign out</button>
          </div>
        </div>

        <div style={{ padding: '20px' }}>
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '16px' }}>
            {stats.map((stat, i) => (
              <div key={stat.label} className="cd-stat" style={{
                background: '#fff', border: '1px solid #F3F4F6', borderRadius: '12px', padding: '16px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
                animation: `fadeUp 0.4s ease forwards ${0.05 * i}s`, opacity: 0,
              }}>
                <p style={{ fontSize: '11px', fontWeight: 600, color: '#9CA3AF', margin: '0 0 8px', textTransform: 'uppercase', letterSpacing: '0.4px' }}>
                  {stat.label}
                </p>
                <p style={{ fontSize: '26px', fontWeight: 700, color: stat.color, margin: 0, letterSpacing: '-0.5px' }}>
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* Leads */}
          <div style={{ background: '#fff', border: '1px solid #F3F4F6', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div style={{ padding: '14px 16px', borderBottom: '1px solid #F9FAFB', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 style={{ fontSize: '13px', fontWeight: 600, color: '#374151', margin: 0 }}>Recent Leads</h2>
              <span style={{ fontSize: '11px', color: '#9CA3AF', background: '#F9FAFB', borderRadius: '999px', padding: '2px 8px', border: '1px solid #F3F4F6' }}>
                {leads.length} total
              </span>
            </div>

            {leads.length === 0 ? (
              <div style={{ padding: '40px 20px', textAlign: 'center' }}>
                <div style={{ fontSize: '32px', marginBottom: '10px' }}>📭</div>
                <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 4px', fontWeight: 500 }}>No leads yet</p>
                <p style={{ color: '#9CA3AF', fontSize: '12px', margin: 0 }}>They'll appear here instantly when someone submits the form</p>
              </div>
            ) : (
              leads.map((lead, i) => {
                const s = statusConfig[lead.status] || statusConfig.new
                return (
                  <div key={lead.id} onClick={() => setSelectedLead(lead)} className="cd-row" style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '12px 16px', background: '#fff',
                    borderBottom: i < leads.length - 1 ? '1px solid #F9FAFB' : 'none',
                    animation: `fadeUp 0.3s ease forwards ${0.03 * i}s`, opacity: 0,
                  }}>
                    <div style={{
                      width: '36px', height: '36px', flexShrink: 0, background: '#F9FAFB',
                      border: '1px solid #F3F4F6', borderRadius: '8px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '13px', fontWeight: 700, color: '#374151',
                    }}>
                      {lead.name.charAt(0)}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: '13px', fontWeight: 600, color: '#0A0A0A', margin: '0 0 1px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {lead.name}
                      </p>
                      <p style={{ fontSize: '11px', color: '#9CA3AF', margin: 0 }}>
                        {timeAgo(lead.created_at)}
                      </p>
                    </div>
                    <span style={{
                      fontSize: '11px', fontWeight: 600, color: s.color,
                      background: s.bg, border: `1px solid ${s.border}`,
                      borderRadius: '999px', padding: '2px 8px', whiteSpace: 'nowrap',
                    }}>
                      {s.label}
                    </span>
                  </div>
                )
              })
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default ConsultantDashboard