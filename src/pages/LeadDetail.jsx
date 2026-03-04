import { useState } from 'react'
import { supabase } from '../supabase'

function LeadDetail({ lead, onClose, onUpdate }) {
  const [status, setStatus] = useState(lead.status)
  const [updating, setUpdating] = useState(false)

  const updateStatus = async (newStatus) => {
    setUpdating(true)
    const { error } = await supabase.from('leads').update({ status: newStatus }).eq('id', lead.id)
    if (!error) { setStatus(newStatus); onUpdate(lead.id, newStatus) }
    setUpdating(false)
  }

  const timeAgo = (dateString) => {
    if (!dateString) return 'just now'
    const past = new Date(dateString)
    const seconds = Math.max(0, Math.floor((Date.now() - past.getTime()) / 1000))
    if (seconds < 60) return `${seconds}s ago`
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  const statusConfig = {
    new: { label: 'New', color: '#0066FF', bg: '#EFF6FF', border: '#BFDBFE' },
    contacted: { label: 'Contacted', color: '#7C3AED', bg: '#F5F3FF', border: '#DDD6FE' },
    booked: { label: 'Booked', color: '#16A34A', bg: '#F0FDF4', border: '#BBF7D0' },
  }
  const s = statusConfig[status] || statusConfig.new

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
        @keyframes slideUp { from { transform:translateY(100%); opacity:0; } to { transform:translateY(0); opacity:1; } }
        .ld-overlay { animation: fadeIn 0.2s ease forwards; }
        .ld-sheet { animation: slideUp 0.3s cubic-bezier(0.32,0.72,0,1) forwards; }
        .ld-btn { transition: all 0.15s ease; cursor: pointer; }
        .ld-btn:hover:not(:disabled) { filter: brightness(0.95); }
        .ld-btn:disabled { opacity: 0.4; cursor: not-allowed; }
      `}</style>

      <div className="ld-overlay" onClick={onClose} style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)', zIndex: 50,
        display: 'flex', alignItems: 'flex-end', justifyContent: 'center', padding: '16px',
        fontFamily: 'Inter, sans-serif',
      }}>
        <div className="ld-sheet" onClick={(e) => e.stopPropagation()} style={{
          background: '#fff', borderRadius: '20px',
          width: '100%', maxWidth: '400px', padding: '24px',
          boxShadow: '0 -4px 24px rgba(0,0,0,0.12)',
        }}>
          {/* Handle */}
          <div style={{ width: '36px', height: '4px', background: '#E5E7EB', borderRadius: '999px', margin: '0 auto 20px' }} />

          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{
              width: '48px', height: '48px', flexShrink: 0,
              background: '#0D0D0D', borderRadius: '12px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: '18px', fontWeight: 700, color: '#fff',
              fontFamily: 'Inter, sans-serif',
            }}>
              {lead.name.charAt(0)}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#0A0A0A', margin: '0 0 2px', letterSpacing: '-0.2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {lead.name}
              </h2>
              <p style={{ fontSize: '13px', color: '#6B7280', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {lead.email}
              </p>
            </div>
            <span style={{
              fontSize: '11px', fontWeight: 600, color: s.color,
              background: s.bg, border: `1px solid ${s.border}`,
              borderRadius: '999px', padding: '3px 10px', whiteSpace: 'nowrap',
            }}>
              {s.label}
            </span>
          </div>

          {/* Time */}
          <p style={{ fontSize: '12px', color: '#9CA3AF', margin: '0 0 14px' }}>
            Submitted {timeAgo(lead.created_at)}
          </p>

          {/* Message */}
          <div style={{ background: '#F9FAFB', border: '1px solid #F3F4F6', borderRadius: '10px', padding: '14px', marginBottom: '20px' }}>
            <p style={{ fontSize: '11px', fontWeight: 600, color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 6px' }}>Message</p>
            <p style={{ fontSize: '14px', color: '#374151', lineHeight: 1.6, margin: 0 }}>{lead.message}</p>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => updateStatus('contacted')} disabled={updating || status === 'contacted'} className="ld-btn" style={{
              width: '100%', padding: '11px',
              background: status === 'contacted' ? '#F5F3FF' : '#7C3AED',
              border: status === 'contacted' ? '1px solid #DDD6FE' : 'none',
              borderRadius: '8px', color: status === 'contacted' ? '#7C3AED' : '#fff',
              fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600,
            }}>
              ✉️ Mark as Contacted
            </button>
            <button onClick={() => updateStatus('booked')} disabled={updating || status === 'booked'} className="ld-btn" style={{
              width: '100%', padding: '11px',
              background: status === 'booked' ? '#F0FDF4' : '#16A34A',
              border: status === 'booked' ? '1px solid #BBF7D0' : 'none',
              borderRadius: '8px', color: status === 'booked' ? '#16A34A' : '#fff',
              fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 600,
            }}>
              📅 Mark as Booked
            </button>
            <button onClick={onClose} className="ld-btn" style={{
              width: '100%', padding: '11px',
              background: '#fff', border: '1px solid #E5E7EB',
              borderRadius: '8px', color: '#6B7280',
              fontFamily: 'Inter, sans-serif', fontSize: '14px', fontWeight: 500,
            }}>
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default LeadDetail