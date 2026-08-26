import React from 'react';
import { useStore } from '../../context/StoreContext';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function AnnouncementBar() {
  const { banners, navigate } = useStore();

  if (!banners?.announcementText) return null;

  return (
    <div
      style={{
        background: 'var(--accent-dark)',
        color: '#fdfcf9',
        fontSize: '0.78rem',
        fontWeight: 600,
        letterSpacing: '0.04em',
        padding: '8px 16px',
        textAlign: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        position: 'relative',
        zIndex: 101
      }}
    >
      <Sparkles size={13} style={{ color: 'var(--accent-gold)' }} />
      <span>{banners.announcementText}</span>
      <button
        onClick={() => navigate('/offers')}
        style={{
          color: 'var(--accent-gold)',
          textDecoration: 'underline',
          fontSize: '0.75rem',
          marginLeft: '4px',
          fontWeight: 700,
          display: 'inline-flex',
          alignItems: 'center',
          gap: '2px'
        }}
      >
        <span>View Deals</span>
        <ArrowRight size={12} />
      </button>
    </div>
  );
}
